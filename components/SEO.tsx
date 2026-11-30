import { Head } from 'vite-react-ssg';
import { useLocation } from 'react-router-dom';
import { canonicalPath, isIndexablePath, SITE_NAME, SITE_ORIGIN, SITE_TITLE } from '../utils/site';

interface SEOProps {
  title?: string;
  description: string;
  image?: string;
  article?: boolean;
  noindex?: boolean;
  schema?: Record<string, unknown>;
}

export default function SEO({ title, description, image, article, noindex, schema }: SEOProps) {
  const { pathname } = useLocation();
  const pageTitle = title ? title + ' | ' + SITE_NAME : SITE_TITLE;
  const path = canonicalPath(pathname);
  const url = new URL(path, SITE_ORIGIN).href;
  const imageUrl = new URL(image || '/logo.png', SITE_ORIGIN).href;
  const indexable = !noindex && isIndexablePath(path);

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {indexable ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema).replace(/</g, '\\u003c')}
        </script>
      )}
    </Head>
  );
}
