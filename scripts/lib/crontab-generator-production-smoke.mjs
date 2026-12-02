export function inspectCrontabGeneratorProductionPage({ status, finalUrl, body, origin }) {
  const failures = [];
  const expectedUrl = new URL('/crontab-generator/', origin).toString();

  if (status !== 200) {
    failures.push('HTTP status must be 200; received ' + status);
  }
  if (finalUrl !== expectedUrl) {
    failures.push('final URL must be ' + expectedUrl + '; received ' + finalUrl);
  }

  const tags = body.match(/<[^>]+>/g) || [];
  const canonicalTag = tags.find(tag => /^<link\b/i.test(tag) && /\brel=["']canonical["']/i.test(tag));
  const canonical = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (canonical !== expectedUrl) {
    failures.push('canonical must be ' + expectedUrl + '; received ' + (canonical || 'missing'));
  }

  const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  if (!/Crontab Generator/i.test(title)) {
    failures.push('title must identify the Crontab Generator');
  }

  const heading = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
  if (!/Crontab Generator/i.test(heading)) {
    failures.push('page heading must identify the Crontab Generator');
  }
  if (!/five[- ]field|five fields/i.test(body)) {
    failures.push('page content must explain the five-field grammar');
  }
  if (!/next five|upcoming runs|coming run times/i.test(body)) {
    failures.push('page content must explain the upcoming-run preview');
  }

  const descriptionTag = tags.find(tag => /^<meta\b/i.test(tag) && /\bname=["']description["']/i.test(tag));
  const description = descriptionTag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] || '';
  if (!/five-field Unix cron/i.test(description)) {
    failures.push('meta description must state the five-field Unix cron scope');
  }

  const robotsTag = tags.find(tag => /^<meta\b/i.test(tag) && /\bname=["']robots["']/i.test(tag));
  if (robotsTag && /noindex/i.test(robotsTag)) {
    failures.push('production route must not be marked noindex');
  }

  return { ok: failures.length === 0, failures, requiredChecks: 9 };
}
