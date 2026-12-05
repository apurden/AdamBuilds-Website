import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { canonicalPath, SITE_ORIGIN } from '../utils/site';

export default function PageviewTracker() {
  const { pathname } = useLocation();
  const path = canonicalPath(pathname);
  const lastPath = useRef<string>();

  useEffect(() => {
    if (import.meta.env.VITE_ANALYTICS_ENABLED !== 'true' || window.location.origin !== SITE_ORIGIN || lastPath.current === path) return;
    lastPath.current = path;

    const body = JSON.stringify({ path, id: crypto.randomUUID() });
    const send = () => fetch('/api/analytics/pageview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      keepalive: true,
      body,
    });
    void send().then(response => {
      if (response.status >= 500) return send();
    }, send).catch(() => {});
  }, [path]);

  return null;
}
