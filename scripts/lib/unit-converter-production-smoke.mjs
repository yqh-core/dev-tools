const EXPECTED_CANONICAL = '/unit-converter/';

const REQUIRED_COPY = [
  'Convert values across fourteen measurement categories',
  'Convert 14 categories of measurement',
  '1 kB = 1,000 B',
  '1 MB = 1,000,000 B',
  '1 KiB = 1,024 B',
  '1 MiB = 1,048,576 B',
  'Mass and force are different physical quantities',
];

const FORBIDDEN_COPY = [
  '11 categories',
  'KB = 1024 bytes',
];

function decodeEntities(value) {
  return String(value ?? '')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

export function normalizeUnitConverterHtml(html) {
  return decodeEntities(String(html ?? '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[\s\u00a0\u200b]+/g, ' ')
    .trim();
}

export function inspectUnitConverterProductionPage({
  status,
  finalUrl,
  body,
  origin = 'https://www.digdevbox.com',
}) {
  const expectedUrl = new URL(EXPECTED_CANONICAL, origin).toString();
  const html = String(body ?? '');
  const text = normalizeUnitConverterHtml(html);
  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)?.[1] ?? '';
  const failures = [];

  if (status !== 200) failures.push('HTTP status must be 200 (received ' + status + ')');
  if (finalUrl !== expectedUrl) failures.push('final URL must be ' + expectedUrl + ' (received ' + (finalUrl || 'missing') + ')');
  if (canonical !== expectedUrl) failures.push('canonical must be ' + expectedUrl + ' (received ' + (canonical || 'missing') + ')');

  for (const phrase of REQUIRED_COPY) {
    if (!text.includes(phrase)) failures.push('required copy missing: ' + phrase);
  }
  for (const phrase of FORBIDDEN_COPY) {
    if (text.includes(phrase)) failures.push('obsolete or contradictory copy present: ' + phrase);
  }

  return {
    ok: failures.length === 0,
    expectedUrl,
    requiredChecks: REQUIRED_COPY.length,
    failures,
  };
}

export { REQUIRED_COPY, FORBIDDEN_COPY };
