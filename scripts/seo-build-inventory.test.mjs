import { describe, expect, it } from 'vitest';
import { createSeoBuildInventory } from './seo-build-inventory.mjs';

const origin = 'https://www.example.com';
const sitemap = paths => paths.map(path => origin + (path === '/' ? '/' : path.replace(/\/+$/, '') + '/'));

const base = {
  siteOrigin: origin,
  staticRoutes: ['/', '/about'],
  toolRoutes: ['/json-workspace', '/text-statistics'],
  guideRoutes: ['/guides/json-workspace', '/guides/text-statistics'],
  sitemapGuideRoutes: ['/guides/json-workspace'],
  appRoutes: ['/api-studio'],
  sitemapUrls: sitemap([
    '/', '/about', '/json-workspace', '/text-statistics', '/guides/json-workspace',
  ]),
  generatedAt: '2026-12-09T00:00:00.000Z',
};

describe('createSeoBuildInventory', () => {
  it('reports distinct generated-route and sitemap counts without calling them indexed pages', () => {
    const result = createSeoBuildInventory(base);
    expect(result).toEqual({
      schemaVersion: 1,
      generatedAt: '2026-12-09T00:00:00.000Z',
      siteOrigin: origin,
      scope: 'Registered static, tool, guide and app-shell routes only; excludes the standalone 404 fallback and legacy archive.',
      routeHtml: {
        prerendered: { staticPages: 2, toolPages: 2, guidePages: 2, totalPages: 6 },
        appShell: { pages: 1, robotsPolicy: 'noindex,follow', sitemapUrls: 0 },
        totalRegisteredRouteHtml: 7,
      },
      guides: { generated: 2, includedInSitemap: 1, excludedFromSitemap: 1 },
      sitemap: { staticPages: 2, toolPages: 2, guidePages: 1, totalUrls: 5 },
    });
  });

  it('rejects a sitemap that omits an eligible static, tool or guide route', () => {
    const input = { ...base, sitemapUrls: sitemap(['/', '/about', '/json-workspace', '/guides/json-workspace']) };
    expect(() => createSeoBuildInventory(input)).toThrow(/missing=.*text-statistics/);
  });

  it('rejects app-shell and content-unqualified guide routes in the sitemap', () => {
    const input = {
      ...base,
      sitemapUrls: sitemap([
        '/', '/about', '/json-workspace', '/text-statistics',
        '/guides/json-workspace', '/guides/text-statistics', '/api-studio',
      ]),
    };
    expect(() => createSeoBuildInventory(input)).toThrow('unexpected=/guides/text-statistics/, /api-studio/');
  });

  it('rejects duplicate sitemap URLs', () => {
    const input = { ...base, sitemapUrls: [...base.sitemapUrls, base.sitemapUrls[0]] };
    expect(() => createSeoBuildInventory(input)).toThrow(/duplicate canonical paths/);
  });

  it('rejects duplicate route ownership after canonical slash normalization', () => {
    const input = { ...base, toolRoutes: ['/about/'] };
    expect(() => createSeoBuildInventory(input)).toThrow(/registered in both static and tool/);
  });

  it('rejects a sitemap guide path that is not in the generated guide registry', () => {
    const input = { ...base, sitemapGuideRoutes: ['/guides/missing'] };
    expect(() => createSeoBuildInventory(input)).toThrow(/outside the guide registry/);
  });

  it('rejects noncanonical or cross-origin sitemap URLs', () => {
    const input = { ...base, sitemapUrls: [...base.sitemapUrls.slice(0, -1), 'https://other.example/guides/json-workspace/'] };
    expect(() => createSeoBuildInventory(input)).toThrow(/not a canonical same-origin URL/);
  });

  it('rejects encoded dot segments, encoded separators, backslashes and malformed escapes', () => {
    for (const path of [
      '/safe/%2e/',
      '/safe/%2e%2e/admin',
      '/safe/%2Fadmin',
      '/safe/%5cadmin',
      '/safe\\admin',
      '/safe/%',
    ]) {
      expect(() => createSeoBuildInventory({ ...base, staticRoutes: [path] }))
        .toThrow(/ambiguous route path|invalid route path/);
    }
  });

  it('rejects malformed source route paths and invalid site origins', () => {
    expect(() => createSeoBuildInventory({ ...base, staticRoutes: ['/about?draft=1'] })).toThrow(/invalid route path/);
    expect(() => createSeoBuildInventory({ ...base, siteOrigin: origin + '/path' })).toThrow(/origin-only/);
  });
});
