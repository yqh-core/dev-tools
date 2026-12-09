import fs from 'node:fs';
import path from 'node:path';
import { extractHtmlHrefAttributes } from './html-href-attributes.mjs';
import { analyzeInternalLinkGraph } from './internal-link-graph.mjs';
import { inspectSitemapOutputParity } from './sitemap-output-parity.mjs';
import { inspectStructuredDataOutput } from './structured-data-output.mjs';

const root = path.resolve('dist');
const siteSource = fs.readFileSync(path.resolve('src/seo/site.ts'), 'utf8');
const originMatch = siteSource.match(/export const SITE_ORIGIN = ['"]([^'"]+)['"]/);
if (!originMatch) throw new Error('Unable to read SITE_ORIGIN from src/seo/site.ts');
const origin = new URL(originMatch[1]).origin;
const failures = [];
const graphPages = [];
let checked = 0;

/**
 * The legacy archive remains available to visitors, but every retained HTML
 * page is outside the current English-first US/EU indexation scope. _headers
 * provides a response-header defense; each built HTML file must also carry an
 * explicit noindex,follow meta directive because Pages Functions can bypass
 * _headers response processing. The build guards both mechanisms and sitemap exclusion.
 */
function assertLegacyNoindexPolicy() {
  const headersPath = path.join(root, '_headers');
  const sitemapPath = path.join(root, 'sitemap.xml');
  if (!fs.existsSync(headersPath)) {
    throw new Error('[legacy noindex] dist/_headers is missing; cannot verify the archive policy');
  }
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('[legacy noindex] dist/sitemap.xml is missing; cannot verify sitemap exclusion');
  }

  const headers = fs.readFileSync(headersPath, 'utf8');
  const requiredRules = [
    { route: '/legacy', pattern: /(?:^|\r?\n)\/legacy\s*\r?\n[ \t]+X-Robots-Tag:\s*noindex\s*,\s*follow\s*(?=\r?\n|$)/i },
    { route: '/legacy/*', pattern: /(?:^|\r?\n)\/legacy\/\*\s*\r?\n[ \t]+X-Robots-Tag:\s*noindex\s*,\s*follow\s*(?=\r?\n|$)/i },
  ];
  for (const rule of requiredRules) {
    if (!rule.pattern.test(headers)) {
      throw new Error('[legacy noindex] _headers must apply "X-Robots-Tag: noindex, follow" to ' + rule.route);
    }
  }

  const legacyRoot = path.join(root, 'legacy');
  if (!fs.existsSync(legacyRoot)) {
    throw new Error('[legacy noindex] dist/legacy is missing');
  }
  const legacyHtmlFiles = [];
  function walkLegacy(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkLegacy(full);
      else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) legacyHtmlFiles.push(full);
    }
  }
  walkLegacy(legacyRoot);
  if (legacyHtmlFiles.length === 0) {
    throw new Error('[legacy noindex] no built legacy HTML files found; refusing an empty pass');
  }
  const legacyMetaFailures = [];
  for (const file of legacyHtmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const robotsTags = [...html.matchAll(/<meta\b[^>]*\bname\s*=\s*(['"])robots\1[^>]*>/gi)];
    const robotsContent = robotsTags[0]?.[0]?.match(/\bcontent\s*=\s*(['"])(.*?)\1/i)?.[2] ?? '';
    const directives = new Set(robotsContent.toLowerCase().split(',').map(value => value.trim()));
    if (robotsTags.length !== 1 || !directives.has('noindex') || !directives.has('follow')) {
      legacyMetaFailures.push(path.relative(root, file).split(path.sep).join('/'));
    }
  }
  if (legacyMetaFailures.length > 0) {
    throw new Error('[legacy noindex] built HTML pages missing exactly one noindex,follow directive: '
      + legacyMetaFailures.slice(0, 40).join(', ')
      + (legacyMetaFailures.length > 40 ? ' … +' + (legacyMetaFailures.length - 40) + ' more' : ''));
  }
  console.log('[legacy noindex] PASS: ' + legacyHtmlFiles.length + ' HTML files contain exactly one noindex,follow meta directive');

  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const legacyEntries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)]
    .map(match => match[1])
    .filter(url => {
      try {
        const pathname = new URL(url).pathname;
        return pathname === '/legacy' || pathname.startsWith('/legacy/');
      } catch {
        return false;
      }
    });
  if (legacyEntries.length > 0) {
    throw new Error('[legacy noindex] legacy archive URLs must not appear in sitemap.xml: ' + legacyEntries.join(', '));
  }
  console.log('[legacy noindex] PASS: /legacy and /legacy/* send noindex,follow and no legacy URL is in sitemap.xml');
}

assertLegacyNoindexPolicy();


function parseExactRedirectRules(text) {
  const rules = new Map();
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [source, target, status] = trimmed.split(/\s+/);
    if (!source || !target || !/^(301|302|307|308)$/.test(status ?? '')) continue;
    // Exact path rules are deterministic. Wildcard/query rules need separate pattern semantics.
    if (/[?*:]/.test(source)) continue;
    try {
      const pathname = new URL(source, origin + '/').pathname;
      rules.set(pathname, { target, status, line: index + 1 });
    } catch {
      // Ignore malformed redirect rules; Cloudflare's own deploy validation remains authoritative.
    }
  }
  return rules;
}

const redirectsPath = path.join(root, '_redirects');
if (!fs.existsSync(redirectsPath)) {
  throw new Error('[internal redirect links] dist/_redirects is missing; cannot verify direct internal destinations');
}
const exactRedirectRules = parseExactRedirectRules(fs.readFileSync(redirectsPath, 'utf8'));
const redirectRuleFixture = parseExactRedirectRules(
  '/legacy/old-page/ /current-page/ 301\n/wildcard/* /new/:splat 301',
);
if (redirectRuleFixture.get('/legacy/old-page/')?.target !== '/current-page/' || redirectRuleFixture.has('/wildcard/*')) {
  throw new Error('[internal redirect links] exact redirect parser self-test failed');
}
const redirectLinkFailures = [];
let internalLinksScannedForRedirects = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const relativeFile = path.relative(root, full).split(path.sep).join('/');
      // The archived legacy section is deliberately noindex,follow and excluded from the current
      // indexed route graph. Preserve its historical compatibility links; enforce direct targets
      // on current product pages, where a redirect hop is actionable and under active maintenance.
      if (relativeFile.startsWith('legacy/')) continue;
      const html = fs.readFileSync(full, 'utf8');
      const servedPath = relativeFile === 'index.html'
        ? '/'
        : relativeFile.endsWith('/index.html')
          ? '/' + relativeFile.slice(0, -'index.html'.length)
          : '/' + relativeFile;
      // A redirect-source HTML file is never served; its _redirects rule takes precedence.
      if (exactRedirectRules.has(servedPath)) continue;
      // Check every served page, including noindex legacy pages: their links can still send crawlers
      // through a redirect before they reach a current canonical destination.
      for (const href of extractHtmlHrefAttributes(html)) {
        const raw = href.trim();
        if (!raw || raw.startsWith('#') || raw.startsWith('?')) continue;
        let url;
        try {
          url = new URL(raw, origin + '/');
        } catch {
          continue;
        }
        if (url.origin !== origin) continue;
        internalLinksScannedForRedirects += 1;
        const redirect = exactRedirectRules.get(url.pathname);
        if (redirect) {
          redirectLinkFailures.push(
            relativeFile + ': ' + raw + ' -> ' + redirect.target
            + ' (' + redirect.status + ', _redirects line ' + redirect.line + ')',
          );
        }
      }

      graphPages.push({ file: relativeFile, html });
      for (const href of extractHtmlHrefAttributes(html)) {
        const raw = href.trim();
        if (!raw || raw.startsWith('#') || raw.startsWith('?')) continue;
        let url;
        try {
          url = new URL(raw, origin + '/');
        } catch {
          continue;
        }
        if (url.origin !== origin) continue;
        const pathname = url.pathname;
        if (pathname === '/' || pathname.startsWith('/api/')) continue;
        // Static files are not route URLs and must not be forced to end with a slash.
        if (/(?:^|\/)[^/]*\.[^/]+$/i.test(pathname)) continue;
        checked += 1;
        if (!pathname.endsWith('/')) {
          failures.push(path.relative(root, full) + ': ' + raw + ' -> ' + pathname + '/');
        }
      }
    }
  }
}
if (!fs.existsSync(root)) throw new Error('dist/ is missing; run the production build first');
walk(root);

if (redirectLinkFailures.length) {
  console.error('[internal redirect links] FAIL: ' + redirectLinkFailures.length + ' same-origin links target exact redirect sources');
  for (const failure of redirectLinkFailures.slice(0, 100)) console.error(' - ' + failure);
  if (redirectLinkFailures.length > 100) console.error(' ... and ' + (redirectLinkFailures.length - 100) + ' more');
  process.exit(1);
}
console.log(
  '[internal redirect links] PASS: ' + internalLinksScannedForRedirects
  + ' same-origin links avoid ' + exactRedirectRules.size + ' exact redirect source(s)',
);

if (failures.length) {
  console.error('[internal canonical links] FAIL: ' + failures.length + ' internal page links omit the canonical trailing slash');
  for (const failure of failures.slice(0, 100)) console.error(' - ' + failure);
  if (failures.length > 100) console.error(' ... and ' + (failures.length - 100) + ' more');
  process.exit(1);
}

console.log('[internal canonical links] PASS: ' + checked + ' internal route links point directly to canonical trailing-slash URLs');

const sitemapText = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(match => match[1]);
const sitemapParity = inspectSitemapOutputParity(sitemapUrls, origin, pathname => {
  const relativeFile = pathname === '/' ? 'index.html' : pathname.slice(1) + 'index.html';
  const file = path.resolve(root, relativeFile);
  if (file !== root && !file.startsWith(root + path.sep)) return null;
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
});
if (sitemapParity.failures.length > 0) {
  console.error('[sitemap output parity] FAIL: ' + sitemapParity.failures.length + ' issue(s)');
  for (const failure of sitemapParity.failures.slice(0, 100)) console.error(' - ' + failure);
  if (sitemapParity.failures.length > 100) console.error(' ... and ' + (sitemapParity.failures.length - 100) + ' more');
  process.exit(1);
}
console.log('[sitemap output parity] PASS: ' + sitemapParity.checked + ' entries map to generated, self-canonical, indexable HTML');
const structuredData = inspectStructuredDataOutput(graphPages, sitemapUrls, origin);
if (structuredData.failures.length > 0) {
  console.error('[structured data output] FAIL: ' + structuredData.failures.length + ' issue(s)');
  for (const failure of structuredData.failures.slice(0, 100)) console.error(' - ' + failure);
  if (structuredData.failures.length > 100) console.error(' ... and ' + (structuredData.failures.length - 100) + ' more');
  process.exit(1);
}
console.log('[structured data output] PASS: parsed and checked ' + structuredData.checked + ' generated HTML pages');
const linkGraph = analyzeInternalLinkGraph(graphPages, sitemapUrls, origin);
const bands = linkGraph.distribution;

console.log(
  '[internal link graph] ' + linkGraph.counts.length + ' sitemap routes: '
  + bands.zero + ' orphan, ' + bands.oneToTwo + ' with 1–2 inlinks, '
  + bands.threeToSix + ' with 3–6, ' + bands.sevenPlus + ' with 7+.',
);
console.log('[internal link graph] 7+ is a diagnostic heuristic from the SEO course, not a ranking-factor guarantee.');

if (linkGraph.belowSeven.length) {
  console.log('[internal link graph] Review candidates below 7 inbound links (first 40):');
  for (const item of linkGraph.belowSeven.slice(0, 40)) {
    console.log(' - ' + item.route + ': ' + item.inlinks);
  }
}

if (linkGraph.orphans.length) {
  console.error('[internal link graph] FAIL: sitemap routes have no crawlable inbound anchor links:');
  for (const route of linkGraph.orphans.slice(0, 100)) console.error(' - ' + route);
  if (linkGraph.orphans.length > 100) console.error(' ... and ' + (linkGraph.orphans.length - 100) + ' more');
  process.exit(1);
}
