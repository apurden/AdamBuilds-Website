import { database, origin, privateHeaders, routes } from '../analytics/core.mts';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const respond = (status: number) => new Response(null, { status, headers: privateHeaders });

export default async (request: Request) => {
  if (request.method !== 'POST') return respond(405);
  if (process.env.ANALYTICS_ENABLED !== 'true') return respond(204);
  if (new URL(request.url).origin !== origin || request.headers.get('origin') !== origin) return respond(403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) return respond(415);
  if (!request.headers.get('user-agent') || /bot\b|crawler|spider|preview|headless|slurp/i.test(request.headers.get('user-agent') ?? '')) return respond(204);
  if (Number(request.headers.get('content-length')) > 512) return respond(413);

  let payload: { path?: unknown; id?: unknown };
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond(400);
    const decoder = new TextDecoder();
    let bytes = 0;
    let body = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 512) {
        void reader.cancel().catch(() => {});
        return respond(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(body + decoder.decode());
  } catch {
    return respond(400);
  }
  if (!payload || typeof payload.path !== 'string' || typeof payload.id !== 'string' || !uuid.test(payload.id)) return respond(400);

  try {
    if (!Object.hasOwn(await routes(), payload.path)) return respond(404);
    const sql = database();
    await sql`WITH accepted AS (
      INSERT INTO analytics_events (id) VALUES (${payload.id}::uuid)
      ON CONFLICT DO NOTHING RETURNING received_at
    ), started AS (
      INSERT INTO analytics_settings (started_at)
      SELECT received_at FROM accepted ON CONFLICT DO NOTHING
    )
    INSERT INTO analytics_daily (day, path, views)
    SELECT (received_at AT TIME ZONE 'America/Los_Angeles')::date, ${payload.path}, 1 FROM accepted
    ON CONFLICT (day, path) DO UPDATE SET views = analytics_daily.views + 1`;
    return respond(204);
  } catch {
    console.error('Analytics pageview write failed');
    return respond(503);
  }
};

export const config = { path: '/api/analytics/pageview' };
