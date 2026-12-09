function canonicalPath(value, label) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')
    || value.includes('?') || value.includes('#') || value.includes('\\')
    || value.includes('//')) {
    throw new Error('[seo-build-inventory] ' + label + ' has an invalid route path: ' + String(value));
  }
  if (value === '/') return '/';
  const withoutTrailingSlash = value.replace(/\/+$/, '');
  const segments = withoutTrailingSlash.slice(1).split('/');
  const hasUnsafeSegment = segments.some(segment => {
    if (!segment) return true;
    let decoded;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return true;
    }
    return decoded === '.' || decoded === '..' || decoded.includes('/') || decoded.includes('\\');
  });
  if (!withoutTrailingSlash || hasUnsafeSegment) {
    throw new Error('[seo-build-inventory] ' + label + ' has an ambiguous route path: ' + value);
  }
  return withoutTrailingSlash + '/';
}

function normalizeRouteList(values, label) {
  if (!Array.isArray(values)) {
    throw new Error('[seo-build-inventory] ' + label + ' must be an array');
  }
  const paths = values.map(value => canonicalPath(value, label));
  const seen = new Set();
  const duplicates = [];
  for (const path of paths) {
    if (seen.has(path)) duplicates.push(path);
    seen.add(path);
  }
  if (duplicates.length > 0) {
    throw new Error('[seo-build-inventory] ' + label + ' contains duplicate canonical paths: ' + duplicates.join(', '));
  }
  return paths;
}

function absoluteSitemapPath(value, origin, index) {
  if (typeof value !== 'string' || !value.trim() || value.trim() !== value) {
    throw new Error('[seo-build-inventory] sitemap URL #' + (index + 1) + ' is empty or malformed');
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('[seo-build-inventory] sitemap URL #' + (index + 1) + ' is not absolute: ' + value);
  }
  const pathname = canonicalPath(url.pathname, 'sitemap URL #' + (index + 1));
  if (url.origin !== origin || url.username || url.password || url.search || url.hash
    || url.pathname !== pathname || url.href !== origin + pathname) {
    throw new Error('[seo-build-inventory] sitemap URL is not a canonical same-origin URL: ' + value);
  }
  return pathname;
}

/**
 * Create a source-derived route/output summary and prove that sitemap membership
 * exactly matches the static, tool and content-qualified guide registries.
 *
 * Counts describe generated HTML and sitemap entries only. They are not Google
 * crawl, indexation, ranking, traffic or user counts.
 */
export function createSeoBuildInventory({
  siteOrigin,
  staticRoutes,
  toolRoutes,
  guideRoutes,
  sitemapGuideRoutes,
  appRoutes,
  sitemapUrls,
  generatedAt = new Date().toISOString(),
}) {
  let origin;
  try {
    const parsedOrigin = new URL(siteOrigin);
    if (parsedOrigin.origin !== siteOrigin || parsedOrigin.pathname !== '/'
      || parsedOrigin.search || parsedOrigin.hash || parsedOrigin.username || parsedOrigin.password) {
      throw new Error('not an origin-only URL');
    }
    origin = parsedOrigin.origin;
  } catch {
    throw new Error('[seo-build-inventory] siteOrigin must be an origin-only absolute URL');
  }
  if (typeof generatedAt !== 'string' || !Number.isFinite(Date.parse(generatedAt))) {
    throw new Error('[seo-build-inventory] generatedAt must be a valid ISO date string');
  }

  const groups = {
    static: normalizeRouteList(staticRoutes, 'static routes'),
    tool: normalizeRouteList(toolRoutes, 'tool routes'),
    guide: normalizeRouteList(guideRoutes, 'guide routes'),
    app: normalizeRouteList(appRoutes, 'app-shell routes'),
  };
  const owners = new Map();
  for (const [kind, paths] of Object.entries(groups)) {
    for (const path of paths) {
      const previous = owners.get(path);
      if (previous) {
        throw new Error('[seo-build-inventory] route is registered in both ' + previous + ' and ' + kind + ': ' + path);
      }
      owners.set(path, kind);
    }
  }

  const sitemapGuides = normalizeRouteList(sitemapGuideRoutes, 'sitemap guide routes');
  const allGuides = new Set(groups.guide);
  const unknownGuides = sitemapGuides.filter(path => !allGuides.has(path));
  if (unknownGuides.length > 0) {
    throw new Error('[seo-build-inventory] sitemap guide list contains routes outside the guide registry: ' + unknownGuides.join(', '));
  }

  const expectedPaths = [...groups.static, ...groups.tool, ...sitemapGuides];
  if (!Array.isArray(sitemapUrls)) {
    throw new Error('[seo-build-inventory] sitemapUrls must be an array');
  }
  const actualPaths = sitemapUrls.map((url, index) => absoluteSitemapPath(url, origin, index));
  if (new Set(actualPaths).size !== actualPaths.length) {
    throw new Error('[seo-build-inventory] sitemap contains duplicate canonical paths');
  }

  const expectedSet = new Set(expectedPaths);
  const actualSet = new Set(actualPaths);
  const missing = expectedPaths.filter(path => !actualSet.has(path));
  const unexpected = actualPaths.filter(path => !expectedSet.has(path));
  if (missing.length > 0 || unexpected.length > 0) {
    throw new Error(
      '[seo-build-inventory] sitemap membership differs from its source registries: '
      + 'missing=' + (missing.join(', ') || 'none')
      + '; unexpected=' + (unexpected.join(', ') || 'none'),
    );
  }

  const prerenderedPages = groups.static.length + groups.tool.length + groups.guide.length;
  const sitemapGuideCount = sitemapGuides.length;
  return {
    schemaVersion: 1,
    generatedAt,
    siteOrigin: origin,
    scope: 'Registered static, tool, guide and app-shell routes only; excludes the standalone 404 fallback and legacy archive.',
    routeHtml: {
      prerendered: {
        staticPages: groups.static.length,
        toolPages: groups.tool.length,
        guidePages: groups.guide.length,
        totalPages: prerenderedPages,
      },
      appShell: {
        pages: groups.app.length,
        robotsPolicy: 'noindex,follow',
        sitemapUrls: 0,
      },
      totalRegisteredRouteHtml: prerenderedPages + groups.app.length,
    },
    guides: {
      generated: groups.guide.length,
      includedInSitemap: sitemapGuideCount,
      excludedFromSitemap: groups.guide.length - sitemapGuideCount,
    },
    sitemap: {
      staticPages: groups.static.length,
      toolPages: groups.tool.length,
      guidePages: sitemapGuideCount,
      totalUrls: actualPaths.length,
    },
  };
}
