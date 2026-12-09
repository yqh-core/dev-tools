/**
 * SEO route registry integrity checks.
 *
 * The build writes one HTML file per registered route. Sitemap uniqueness alone is
 * insufficient: a duplicate route across static/tool/guide/app registries can still
 * overwrite a previously rendered file before the sitemap is written.
 */

export interface SeoRouteOwner {
  path: string
  robots?: string
}

export interface SeoRouteGroup {
  kind: string
  routes: readonly SeoRouteOwner[]
}

export interface SeoRouteCollision {
  path: string
  owners: { kind: string; path: string }[]
}

export interface SeoRouteInventoryResult {
  total: number
  invalid: { kind: string; path: unknown; reason: string }[]
  collisions: SeoRouteCollision[]
}

function hasUnsafePathSegment(path: string): boolean {
  return path.split('/').some((segment) => {
    let decoded: string;
    try {
      decoded = decodeURIComponent(segment);
    }
    catch {
      return true;
    }
    return decoded === '.' || decoded === '..' || decoded.includes('/') || decoded.includes('\\');
  });
}

function canonicalPath(path: string): string {
  if (path === '/') {
    return '/';
  }

  return `/${path.replace(/^\/+|\/+$/g, '')}/`;
}

/**
 * Check all output registries together, including noindex app shells.
 * A route may be present in only one output registry after canonical normalization.
 */
function hasAppNoindexPolicy(robots?: string): boolean {
  const directives = new Set(
    (robots ?? '').toLowerCase().split(',').map(directive => directive.trim()),
  );
  return directives.has('noindex') && directives.has('follow');
}

export function inspectSeoRouteInventory(groups: readonly SeoRouteGroup[]): SeoRouteInventoryResult {
  const owners = new Map<string, { kind: string; path: string }[]>();
  const invalid: SeoRouteInventoryResult['invalid'] = [];
  let total = 0;

  for (const group of groups) {
    for (const route of group.routes) {
      const rawPath: unknown = route?.path;
      if (
        typeof rawPath !== 'string'
        || rawPath.length === 0
        || rawPath.trim() !== rawPath
        || !rawPath.startsWith('/')
        || rawPath.includes('?')
        || rawPath.includes('#')
        || rawPath.includes('//')
        || hasUnsafePathSegment(rawPath)
      ) {
        invalid.push({
          kind: group.kind,
          path: rawPath,
          reason: 'expected an absolute route path without query, fragment, duplicate slashes, malformed escapes, encoded separators or dot segments',
        });
        continue;
      }

      total += 1;
      if (group.kind === 'app' && !hasAppNoindexPolicy(route.robots)) {
        invalid.push({
          kind: group.kind,
          path: rawPath,
          reason: 'app routes must declare both noindex and follow robots directives',
        });
      }
      const key = canonicalPath(rawPath);
      const list = owners.get(key) ?? [];
      list.push({ kind: group.kind, path: rawPath });
      owners.set(key, list);
    }
  }

  const collisions = [...owners.entries()]
    .filter(([, list]) => list.length > 1)
    .map(([path, list]) => ({ path, owners: list }));

  return { total, invalid, collisions };
}
