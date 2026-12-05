# AdamBuilds analytics

## Production setup

1. Check current Netlify function usage and the Neon and Resend free quotas. Use a free Neon project and apply `schema.sql` with the Neon SQL Editor. Use a dedicated database for analytics.
2. Add `ANALYTICS_DATABASE_URL` and `ANALYTICS_OWNER_PASSWORD` as production-only Netlify Functions variables. Use a unique random password of at least 24 characters. The dashboard username is `adam`.
3. Set `ANALYTICS_ENABLED=true` in the same scope, add `VITE_ANALYTICS_ENABLED=true` as a production-only Build variable, and redeploy. Open a public article and navigate to a second one. Verify the current Pacific date in `analytics_daily` using the SQL Editor. The dashboard defaults to completed days, so these views enter its default report the following day.
4. Verify a sending subdomain in Resend and send a test to `adam@adambuilds.io` from it. Set production-only `ANALYTICS_RESEND_KEY` (sending permission) and `ANALYTICS_EMAIL_FROM` (verified sender). Set `ANALYTICS_RECAP_ENABLED=true` after confirming receipt. Redeploy and check the first eligible Friday function log and inbox. The function skips weeks before there is any collected data.
5. Set `ANALYTICS_RECAP_ENABLED=false` to pause email. To pause collection, set both collection flags to `false` and redeploy. Pausing collection also pauses the recap. The dashboard remains readable with its credentials. Never reuse production secrets in a preview.

## Historical figures

Use the provider reports to recover aggregate search clicks, Kit broadcast clicks and form signups, or retained Netlify request counts. Insert only figures with confirmed date coverage into `analytics_history` using the SQL Editor. Use a canonical path, Kit form name, or report title for `label`. The date endpoints are inclusive. Use the composite primary key to update previously imported totals. Leave absent figures out, including any unmeasured period, and keep request counts labeled as requests.

## Operations

- Daily totals use Pacific calendar dates. The first partial collection day is shown in totals and excluded from full-week comparisons and first-seven-day article measurements.
- The recap uses the publish date and following six Pacific dates. The previous Friday through Thursday is the reporting period. Resend acceptance is logged by week, and the stored provider ID can be checked for delivery in Resend. Automatic retries stop after the Friday window.
- The Friday job prunes deduplication IDs older than seven days, including when email is paused. Monitor Netlify function usage and Neon compute/storage as traffic grows.
