import { createHash, timingSafeEqual } from 'node:crypto';
import { database, escape, origin, pacificTime, privateHeaders, rank, readReport, routes, shift, sum } from '../analytics/core.mts';

const headers = {
  ...privateHeaders,
  'Content-Type': 'text/html; charset=utf-8',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
};
const digest = (input: string) => createHash('sha256').update(input).digest();

export default async (request: Request) => {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers });
  const password = process.env.ANALYTICS_OWNER_PASSWORD;
  if (new URL(request.url).origin !== origin || !password || password.length < 24) {
    return new Response('Analytics dashboard unavailable', { status: 503, headers });
  }
  const expected = 'Basic ' + Buffer.from('adam:' + password).toString('base64');
  if (!timingSafeEqual(digest(request.headers.get('authorization') ?? ''), digest(expected))) {
    return new Response('Sign in to AdamBuilds Analytics', {
      status: 401, headers: { ...headers, 'WWW-Authenticate': 'Basic realm="AdamBuilds Analytics", charset="UTF-8"' },
    });
  }

  try {
    const url = new URL(request.url);
    const days = [7, 30, 90].includes(Number(url.searchParams.get('days'))) ? Number(url.searchParams.get('days')) : 7;
    const news = url.searchParams.get('scope') === 'news';
    const selected = url.searchParams.get('page');
    const end = pacificTime().day;
    const start = shift(end, -days);
    const sql = database();
    const [report, manifest, history] = await Promise.all([
      readReport(sql, start, end),
      routes(),
      sql`SELECT source, metric, label, start_day::text, end_day::text, value
          FROM analytics_history ORDER BY end_day DESC, source, label LIMIT 200`,
    ]);
    const isArticle = (path: string) => /^\/news\/\d{4}\/\d{2}\//.test(path);
    const scoped = report.rows.filter(row => !news || isArticle(row.path));
    const chartRows = selected ? scoped.filter(row => row.path === selected) : scoped;
    const countsByDay = new Map<string, number>();
    for (const row of chartRows) countsByDay.set(row.day, (countsByDay.get(row.day) ?? 0) + row.views);
    const max = Math.max(1, ...countsByDay.values());
    const format = (number: number) => number.toLocaleString('en-US');
    const chart = '<ol class="chart">' + Array.from({ length: days }, (_, index) => {
      const day = shift(start, index);
      const views = countsByDay.get(day) ?? 0;
      return '<li><time>' + day + '</time><span class="bar" style="width:' + (views / max * 100) + '%"></span><span>' + format(views) + '</span></li>';
    }).join('') + '</ol>';
    const link = (period: number, onlyNews: boolean, path?: string) => {
      const query = new URLSearchParams({ days: String(period), scope: onlyNews ? 'news' : 'all' });
      if (path) query.set('page', path);
      return '?' + escape(query.toString());
    };
    const pageTable = rank(scoped).map(([path, views]) => '<tr><td><a href="' + link(days, news, path) + '">' +
      escape(manifest[path]?.title ?? path) + '</a><small>' + escape(path) + '</small></td><td>' + format(views) + '</td></tr>').join('');
    const historyTable = history.map(row => '<tr>' +
      [row.source, row.metric, row.label, row.start_day + ' to ' + row.end_day, format(Number(row.value))]
        .map(value => '<td>' + escape(value) + '</td>').join('') + '</tr>').join('');
    const choices = [7, 30, 90].map(period => '<a href="' + link(period, news, selected ?? undefined) + '"' +
      (period === days ? ' aria-current="true"' : '') + '>' + period + ' days</a>').join(' ');
    const coverage = report.startedAt ? 'Collection began ' + pacificTime(report.startedAt).day + ' Pacific.' : 'Waiting for the first pageview.';
    const heading = selected ? (manifest[selected]?.title ?? selected) : (news ? 'News article trend' : 'All pages trend');
    return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AdamBuilds Analytics</title>
<style>body{margin:0;background:#100f18;color:#f4f1fa;font:16px system-ui,sans-serif}main{max-width:850px;margin:auto;padding:2rem 1rem}section{margin:1.5rem 0;padding:1rem;background:#211d32;border-radius:.75rem}h1,h2{margin-top:0}a{color:#77ebd5}nav a{display:inline-block;margin:.2rem;padding:.45rem}a[aria-current]{background:#3c3555;border-radius:.35rem}small{display:block;color:#c1b8d4}table{width:100%;text-align:left;border-collapse:collapse}th,td{padding:.45rem;border-bottom:1px solid #433a56;overflow-wrap:anywhere}td:last-child{text-align:right}.chart{list-style:none;padding:0}.chart li{display:grid;grid-template-columns:7rem 1fr 3rem;align-items:center;gap:.4rem;margin:.25rem 0}.bar{background:#64dac4;border-radius:.2rem;height:.65rem}.table{overflow:auto}</style></head>
<body><main><h1>AdamBuilds Analytics</h1><p>${start} through ${shift(end, -1)} Pacific. ${coverage}</p><nav aria-label="Date range">${choices}</nav>
<section><h2>Pageviews</h2><p><strong>${format(sum(report.rows))}</strong> site-wide · <strong>${format(sum(report.rows.filter(row => isArticle(row.path))))}</strong> news articles</p>
<nav aria-label="Page filter"><a href="${link(days, false)}"${news ? '' : ' aria-current="true"'}>All pages</a> <a href="${link(days, true)}"${news ? ' aria-current="true"' : ''}>News articles</a></nav></section>
<section><h2>${escape(heading)}</h2>${chart}</section>
<section><h2>Top pages</h2>${pageTable ? '<table><thead><tr><th>Page</th><th>Views</th></tr></thead><tbody>' + pageTable + '</tbody></table>' : '<p>No recorded views for this period.</p>'}</section>
<section><h2>Historical data</h2>${historyTable ? '<div class="table"><table><thead><tr><th>Source</th><th>Metric</th><th>Page or report</th><th>Coverage</th><th>Total</th></tr></thead><tbody>' + historyTable + '</tbody></table></div>' : '<p>Historical figures are unavailable.</p>'}</section></main></body></html>`, { headers });
  } catch {
    console.error('Analytics dashboard read failed');
    return new Response('Analytics data is temporarily unavailable', { status: 503, headers });
  }
};

export const config = { path: '/admin/analytics' };
