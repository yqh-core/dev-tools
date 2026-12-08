function readAttribute(tag, name) {
  const match = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*([\"'])(.*?)\\1", "i"));
  return match?.[2] ?? null;
}

function isCanonicalPath(pathname) {
  if (!pathname.startsWith('/') || (pathname !== '/' && !pathname.endsWith('/'))) return false;
  if (pathname.includes('//')) return false;

  for (const segment of pathname.split('/')) {
    let decoded;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return false;
    }
    if (decoded === '.' || decoded === '..' || decoded.includes('/') || decoded.includes('\\')) {
      return false;
    }
  }

  return true;
}

function robotsHasNoindex(html) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
  for (const tag of tags) {
    const name = readAttribute(tag, 'name')?.toLowerCase();
    if (!['robots', 'googlebot', 'bingbot'].includes(name)) continue;

    const content = readAttribute(tag, 'content') ?? '';
    const directives = new Set(content.toLowerCase().split(',').map(value => value.trim()));
    if (directives.has('noindex') || directives.has('none')) return true;
  }
  return false;
}

/**
 * Verify that every sitemap URL maps to one real, indexable HTML document
 * with exactly one self-referencing canonical URL.
 *
 * @param {string[]} sitemapUrls
 * @param {string} origin
 * @param {(pathname: string) => string | null} readHtml
 */
export function inspectSitemapOutputParity(sitemapUrls, origin, readHtml) {
  const failures = [];
  let canonicalOrigin;

  try {
    canonicalOrigin = new URL(origin).origin;
  } catch {
    return { checked: 0, failures: ['SITE_ORIGIN is not a valid absolute URL'] };
  }

  if (!Array.isArray(sitemapUrls) || sitemapUrls.length === 0) {
    return { checked: 0, failures: ['sitemap.xml contains no URL entries'] };
  }

  if (typeof readHtml !== 'function') {
    return { checked: 0, failures: ['HTML lookup callback is unavailable'] };
  }

  const seenPaths = new Set();

  for (const [index, rawUrl] of sitemapUrls.entries()) {
    const label = 'sitemap entry #' + (index + 1);
    if (typeof rawUrl !== 'string' || rawUrl.trim() !== rawUrl || rawUrl.length === 0) {
      failures.push(label + ' is empty or contains surrounding whitespace');
      continue;
    }

    let url;
    try {
      url = new URL(rawUrl);
    } catch {
      failures.push(label + ' is not a valid absolute URL: ' + rawUrl);
      continue;
    }

    if (url.origin !== canonicalOrigin || url.username || url.password) {
      failures.push(label + ' is outside SITE_ORIGIN or contains URL credentials: ' + rawUrl);
    }
    if (url.search || url.hash) {
      failures.push(label + ' must not contain a query string or fragment: ' + rawUrl);
    }
    if (url.href !== rawUrl) {
      failures.push(label + ' is not serialized as its canonical absolute URL: ' + rawUrl);
    }
    if (!isCanonicalPath(url.pathname)) {
      failures.push(label + ' does not use a safe canonical route path: ' + url.pathname);
    }

    if (seenPaths.has(url.pathname)) {
      failures.push(label + ' duplicates a sitemap route path: ' + url.pathname);
    } else {
      seenPaths.add(url.pathname);
    }

    const html = readHtml(url.pathname);
    if (typeof html !== 'string' || html.length === 0) {
      failures.push(label + ' has no generated HTML output for ' + url.pathname);
      continue;
    }

    const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
      .map(match => match[0])
      .filter(tag => (readAttribute(tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('canonical'));

    if (canonicalTags.length !== 1) {
      failures.push(label + ' HTML must contain exactly one canonical link (found ' + canonicalTags.length + ')');
    } else {
      const canonicalHref = readAttribute(canonicalTags[0], 'href');
      if (canonicalHref !== rawUrl) {
        failures.push(label + ' HTML canonical does not match the sitemap URL: ' + String(canonicalHref));
      }
    }

    if (robotsHasNoindex(html)) {
      failures.push(label + ' HTML declares noindex/none but is listed in the sitemap');
    }
  }

  return { checked: sitemapUrls.length, failures };
}
