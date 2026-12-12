import { inspectUnitConverterProductionPage } from './lib/unit-converter-production-smoke.mjs';

const origin = (process.env.SITE_ORIGIN || 'https://www.digdevbox.com').replace(/\/+$/, '');
const url = new URL('/unit-converter/', origin);
const response = await fetch(url, {
  redirect: 'follow',
  headers: {
    'user-agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)',
    'cache-control': 'no-cache',
  },
  signal: AbortSignal.timeout(15000),
});
const body = await response.text();
const result = inspectUnitConverterProductionPage({
  status: response.status,
  finalUrl: response.url,
  body,
  origin,
});

if (!result.ok) {
  throw new Error('Unit Converter Production content gate failed for ' + url + ': ' + result.failures.join('; '));
}

console.log('PASS: Unit Converter Production route is current, self-canonical and has 14-category copy with separate SI decimal / IEC binary notation.');
