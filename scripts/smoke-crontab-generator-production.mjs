import { inspectCrontabGeneratorProductionPage } from './lib/crontab-generator-production-smoke.mjs';

const origin = (process.env.SITE_ORIGIN || 'https://www.digdevbox.com').replace(/\\/+$/, '');
const url = new URL('/crontab-generator/', origin);
const response = await fetch(url, {
  redirect: 'follow',
  headers: {
    'user-agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)',
    'cache-control': 'no-cache',
  },
  signal: AbortSignal.timeout(15000),
});
const body = await response.text();
const result = inspectCrontabGeneratorProductionPage({
  status: response.status,
  finalUrl: response.url,
  body,
  origin,
});

if (!result.ok) {
  throw new Error('Crontab Generator Production route gate failed for ' + url + ': ' + result.failures.join('; '));
}

console.log('PASS: Crontab Generator Production route is HTTP 200, self-canonical, indexable and accurately scoped to five-field Unix cron.');
