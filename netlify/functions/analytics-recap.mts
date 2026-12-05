import { database, escape, origin, pacificTime, rank, readReport, routes, shift, sum } from '../analytics/core.mts';

export default async () => {
  if (process.env.ANALYTICS_ENABLED !== 'true') return;
  const { day: end, hour, weekday } = pacificTime();
  if (weekday !== 'Fri' || hour < 4 || hour > 8) return;

  const start = shift(end, -7);
  const prior = shift(end, -14);
  const key = 'adambuilds-analytics-' + start;
  try {
    const sql = database();
    if (hour === 4) await sql`DELETE FROM analytics_events WHERE received_at < now() - interval '7 days'`;
    if (process.env.ANALYTICS_RECAP_ENABLED !== 'true') return;

    const apiKey = process.env.ANALYTICS_RESEND_KEY;
    const sender = process.env.ANALYTICS_EMAIL_FROM;
    if (!apiKey || !sender) throw new Error('Missing email configuration');
    const [previousSend] = await sql`SELECT payload, provider_id FROM analytics_delivery WHERE week_start = ${start}::date`;
    if (previousSend?.provider_id) return;
    let payload = previousSend?.payload;

    if (!payload) {
      const [report, manifest] = await Promise.all([readReport(sql, prior, end), routes()]);
      if (!report.startedAt) return;

      const firstFullDay = shift(pacificTime(report.startedAt).day, 1);
      const current = report.rows.filter(row => row.day >= start);
      const news = current.filter(row => /^\/news\/\d{4}\/\d{2}\//.test(row.path));
      const currentTotal = sum(current);
      const priorTotal = sum(report.rows.filter(row => row.day < start));
      const signed = new Intl.NumberFormat('en-US', { signDisplay: 'exceptZero' });
      const summary = [
        'Reporting period: ' + start + ' through ' + shift(end, -1) + ' (Pacific).',
        'Site pageviews: ' + currentTotal,
        'News article pageviews: ' + sum(news),
      ];
      if (start < firstFullDay) summary.push('Partial week. Collection began on ' + pacificTime(report.startedAt).day + '.');
      if (prior >= firstFullDay) summary.push('Change vs. previous week: ' + signed.format(currentTotal - priorTotal) + ' pageviews.');
      const top = rank(news).slice(0, 5).map(([path, count]) => ({
        url: origin + path, label: (manifest[path]?.title ?? path) + ' (' + count + ' views)',
      }));
      const launched = Object.entries(manifest).flatMap(([path, article]) => {
        const published = article?.published.slice(0, 10);
        if (!published || published < firstFullDay) return [];
        const windowEnd = shift(published, 7);
        if (windowEnd <= start || windowEnd > end) return [];
        const count = sum(report.rows.filter(row => row.path === path && row.day >= published && row.day < windowEnd));
        return [{ url: origin + path, label: article.title + ' (' + count + ' views)' }];
      });

      const sections = [
        { title: 'Most-viewed news articles', links: top, empty: 'No article views recorded.' },
        { title: 'Articles completing their first seven days', links: launched, empty: 'No new articles completed this window.' },
      ];
      const dashboard = origin + '/admin/analytics';
      const text = [...summary, ...sections.flatMap(section => [
        '', section.title, ...(section.links.length ? section.links.map(link => link.label + ' — ' + link.url) : [section.empty]),
      ]), '', 'Dashboard: ' + dashboard].join('\n');
      const html = '<h1>AdamBuilds weekly analytics</h1>' + summary.map(line => '<p>' + escape(line) + '</p>').join('') +
        sections.map(section => '<h2>' + escape(section.title) + '</h2>' + (section.links.length
          ? '<ul>' + section.links.map(link => '<li><a href="' + escape(link.url) + '">' + escape(link.label) + '</a></li>').join('') + '</ul>'
          : '<p>' + escape(section.empty) + '</p>')).join('') +
        '<p><a href="' + dashboard + '">Open the private dashboard</a></p>';
      const draft = { from: sender, to: ['adam@adambuilds.io'], subject: 'AdamBuilds analytics · week of ' + start, text, html };
      const [stored] = await sql`INSERT INTO analytics_delivery (week_start, payload)
        VALUES (${start}::date, ${JSON.stringify(draft)}::jsonb)
        ON CONFLICT (week_start) DO UPDATE SET week_start = EXCLUDED.week_start
        RETURNING payload, provider_id`;
      if (stored.provider_id) return;
      payload = stored.payload;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json', 'Idempotency-Key': key },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('Resend returned HTTP ' + response.status);
    const result = await response.json();
    if (typeof result.id !== 'string') throw new Error('Missing delivery ID');
    await sql`UPDATE analytics_delivery SET provider_id = ${result.id} WHERE week_start = ${start}::date`;
    console.info('Analytics recap accepted for week of ' + start);
  } catch {
    console.error('Analytics recap failed for week of ' + start);
    throw new Error('Analytics recap failed');
  }
};
