import { neon } from '@neondatabase/serverless';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const origin = 'https://adambuilds.io';
export const zone = 'America/Los_Angeles';
export type Article = { title: string; published: string };
export type Routes = Record<string, Article | null>;
export type Daily = { day: string; path: string; views: number };

let manifest: Promise<Routes> | undefined;
export function routes(): Promise<Routes> {
  return manifest ??= readFile(join(process.cwd(), 'dist/analytics-routes.json'), 'utf8').then(JSON.parse);
}

export function database() {
  const url = process.env.ANALYTICS_DATABASE_URL;
  if (!url) throw new Error('Analytics database configuration missing');
  return neon(url, { fetchOptions: { signal: AbortSignal.timeout(8000) } });
}

export function pacificTime(now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', hourCycle: 'h23', weekday: 'short',
  }).formatToParts(now).map(part => [part.type, part.value]));
  return { day: [parts.year, parts.month, parts.day].join('-'), hour: Number(parts.hour), weekday: parts.weekday };
}

export function shift(day: string, offset: number) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export async function readReport(sql: ReturnType<typeof database>, start: string, end: string) {
  const [daily, settings] = await sql.transaction([
    sql`SELECT day::text, path, views FROM analytics_daily WHERE day >= ${start}::date AND day < ${end}::date`,
    sql`SELECT started_at::text FROM analytics_settings WHERE singleton`,
  ]);
  const startedAt = settings[0]?.started_at;
  const rows: Daily[] = daily.map(row => ({ day: row.day, path: row.path, views: Number(row.views) }));
  return { rows, startedAt: startedAt ? new Date(startedAt) : undefined };
}

export function rank(rows: Daily[]) {
  const totals = new Map<string, number>();
  for (const { path, views } of rows) totals.set(path, (totals.get(path) ?? 0) + views);
  return [...totals].sort(([left, a], [right, b]) => b - a || left.localeCompare(right));
}

export const sum = (rows: Daily[]) => rows.reduce((total, row) => total + row.views, 0);

export function escape(value: unknown) {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

export const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};
