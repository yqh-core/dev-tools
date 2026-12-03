import { readBuildSha } from './build-marker.mjs';

function getAttribute(tag, name) {
  const match = tag.match(new RegExp("\\b" + name + "\\s*=\\s*(\"([^\"]*)\"|'([^']*)')", "i"));
  return match?.[2] ?? match?.[3] ?? '';
}

function stripMarkup(value) {
  return String(value ?? '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function inspectHttpStatusCheckerProductionPage({
  status,
  finalUrl,
  body,
  origin,
  expectedBuildSha,
}) {
  const failures = [];
  const expectedUrl = new URL('/http-status-checker/', origin).toString();
  const html = String(body ?? '');
  const tags = html.match(/<[^>]+>/g) || [];
  const findMeta = name => tags.find(tag =>
    /^<meta\b/i.test(tag) && getAttribute(tag, 'name').toLowerCase() === name
  );

  if (status !== 200) failures.push('HTTP status must be 200; received ' + status);
  if (finalUrl !== expectedUrl) failures.push('final URL must be ' + expectedUrl + '; received ' + finalUrl);

  const buildSha = readBuildSha(html);
  if (!/^[a-f0-9]{40}$/i.test(buildSha)) {
    failures.push('route is missing its immutable production build marker');
  }
  if (expectedBuildSha && buildSha !== expectedBuildSha) {
    failures.push('route build SHA ' + (buildSha || 'missing') + ' differs from homepage build SHA ' + expectedBuildSha);
  }

  const canonicalTag = tags.find(tag =>
    /^<link\b/i.test(tag) && getAttribute(tag, 'rel').toLowerCase() === 'canonical'
  );
  const canonical = canonicalTag ? getAttribute(canonicalTag, 'href') : '';
  if (canonical !== expectedUrl) failures.push('canonical must be ' + expectedUrl + '; received ' + (canonical || 'missing'));

  const title = stripMarkup(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  if (!/HTTP status checker/i.test(title)) failures.push('title must identify the HTTP Status Checker');

  const heading = stripMarkup(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
  if (!/HTTP status checker/i.test(heading)) failures.push('visible heading must identify the HTTP Status Checker');

  const pageText = stripMarkup(html);
  if (!/redirect trace/i.test(pageText)) failures.push('Production HTML must explain the redirect trace');
  if (!/Edge check time/i.test(pageText)) failures.push('Production HTML must define Edge check time');
  if (!/response body is not downloaded/i.test(pageText)) failures.push('Production HTML must state that the response body is not downloaded');
  if (!/not browser page-load time/i.test(pageText)) failures.push('Production HTML must distinguish Edge check time from browser page-load time');

  const description = getAttribute(findMeta('description') || '', 'content');
  if (!/redirect statuses and hop timing/i.test(description)) {
    failures.push('meta description must describe redirect statuses and hop timing');
  }

  const robotsTag = findMeta('robots');
  if (robotsTag && /noindex/i.test(robotsTag)) failures.push('Production route must remain indexable');

  return { ok: failures.length === 0, failures, buildSha };
}
