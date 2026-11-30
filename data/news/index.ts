/// <reference types="vite/client" />
import type { NewsItem } from '../../types';

const articleModules = import.meta.glob<NewsItem>('./*/*/*/index.ts', {
  eager: true,
  import: 'article',
});

export const newsData = Object.entries(articleModules)
  .map(([file, article]) => {
    const [, year, month] = file.split('/');
    return { ...article, path: ['/news', year, month, article.slug].join('/') };
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
