import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <SEO title="Page Not Found" description="The page you requested could not be found." noindex />
      <h1 className="mb-4 text-4xl font-bold">Page not found</h1>
      <p className="mb-8 text-slate-400">Check the address or head back to the homepage.</p>
      <Link to="/" className="font-semibold text-brand-cta hover:underline">Back to home</Link>
    </div>
  );
}
