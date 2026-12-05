import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { canonicalPath, isIndexablePath, SITE_ORIGIN } from './utils/site';

export default defineConfig(() => {
  const renderedPaths = new Set<string>();
  const articles = new Map<string, { title: string; published: string }>();

  return {
    plugins: [react()],
    base: '/',
    resolve: {
      dedupe: ['react', 'react-dom', 'react-router', 'react-router-dom'],
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      copyPublicDir: true,
    },
    ssgOptions: {
      script: 'defer',
      formatting: 'none',
      onPageRendered(route, html) {
        const path = canonicalPath(route);
        renderedPaths.add(path);
        if (/^\/news\/\d{4}\/\d{2}\//.test(path)) {
          const json = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)?.[1];
          if (json) {
            const article = JSON.parse(json);
            articles.set(path, { title: article.headline, published: article.datePublished });
          }
        }
        return html;
      },
      async onFinished(dir) {
        const paths = [...renderedPaths].sort();
        const urls = paths.filter(isIndexablePath).map(path => {
          const url = new URL(path, SITE_ORIGIN).href.replaceAll('&', '&amp;');
          return '  <url><loc>' + url + '</loc></url>';
        });
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          '</urlset>',
          '',
        ];

        const redirectsPath = join(dir, '_redirects');
        const existingRules = await readFile(redirectsPath, 'utf8');
        const articleRedirects = paths.flatMap(path => {
          const article = path.match(/^\/news\/\d{4}\/\d{2}\/([^/]+)$/);
          return article ? ['/news/' + article[1] + '  ' + path + '  301'] : [];
        });
        const htmlRedirects = paths.filter(path => path !== '/404').map(path => {
          const file = path === '/' ? '/index.html' : path + '.html';
          return file + '  ' + path + '  301!';
        });

        await Promise.all([
          writeFile(join(dir, 'analytics-routes.json'), JSON.stringify(
            Object.fromEntries(paths.filter(path => path !== '/404').map(path => [path, articles.get(path) ?? null]))
          )),
          writeFile(join(dir, 'sitemap.xml'), sitemap.join('\n')),
          writeFile(redirectsPath, [...htmlRedirects, ...articleRedirects, '', existingRules].join('\n')),
        ]);
      },
    },
  };
});
