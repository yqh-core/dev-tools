import { describe, expect, it } from 'vitest';
import { createGuideSitemapPolicy } from './guide-sitemap-policy.mjs';

const base = {
  generatedAt: '2026-12-09T00:00:00.000Z',
  rule: 'shape and novelty thresholds',
  minNovelRatio: 0.3,
  ratios: [0.2, 0.4, 0.6],
  generatedGuideUrls: [
    'https://www.example.com/guides/a/',
    'https://www.example.com/guides/b/',
    'https://www.example.com/guides/c/',
  ],
  includedInSitemapUrls: ['https://www.example.com/guides/a/'],
  excludedFromSitemap: [
    { route: '/guides/b', path: 'https://www.example.com/guides/b/', reason: 'novelty' },
    { route: '/guides/c', path: 'https://www.example.com/guides/c/', reason: 'shape' },
  ],
  crossLinkScan: { checked: 4, dangling: [] },
  entryLinks: { expected: 3, linked: 3, missing: [], dangling: [] },
  reachability: { nodes: 3, seeds: 12, reachable: 3, orphans: [] },
};

describe('createGuideSitemapPolicy', () => {
  it('distinguishes generated routes, Sitemap membership and unmeasured search indexation', () => {
    const result = createGuideSitemapPolicy(base);

    expect(result.guides).toEqual({
      generated: 3,
      generatedUrls: base.generatedGuideUrls,
      includedInSitemap: base.includedInSitemapUrls,
      excludedFromSitemap: base.excludedFromSitemap,
      excludedFromSitemapTally: { novelty: 1, shape: 1 },
    });
    expect(result.selection).toEqual({
      rule: 'shape and novelty thresholds',
      minNovelRatio: 0.3,
      measuredNovelRatio: { min: 0.2, median: 0.4, max: 0.6 },
    });
    expect(result.searchEngineIndexation.status).toBe('not_measured');
    expect(JSON.stringify(result)).not.toContain('"indexed"');
    expect(JSON.stringify(result)).not.toContain('"excludedTally"');
  });

  it('requires every generated guide to have exactly one Sitemap disposition', () => {
    expect(() => createGuideSitemapPolicy({
      ...base,
      includedInSitemapUrls: [],
      excludedFromSitemap: base.excludedFromSitemap.slice(0, 1),
    })).toThrow(/explicit Sitemap disposition/);
  });

  it('rejects URLs outside the generated guide registry', () => {
    expect(() => createGuideSitemapPolicy({
      ...base,
      includedInSitemapUrls: ['https://www.example.com/guides/unknown/'],
    })).toThrow(/outside the generated guide registry/);
  });

  it('rejects a guide listed as both included and excluded', () => {
    expect(() => createGuideSitemapPolicy({
      ...base,
      excludedFromSitemap: [
        ...base.excludedFromSitemap,
        { route: '/guides/a', path: 'https://www.example.com/guides/a/', reason: 'shape' },
      ],
    })).toThrow(/both included and excluded/);
  });

  it('rejects duplicate routes and invalid novelty ratios', () => {
    expect(() => createGuideSitemapPolicy({
      ...base,
      generatedGuideUrls: [...base.generatedGuideUrls, base.generatedGuideUrls[0]],
    })).toThrow(/duplicate URL/);
    expect(() => createGuideSitemapPolicy({ ...base, minNovelRatio: 1.2 })).toThrow(/minNovelRatio/);
    expect(() => createGuideSitemapPolicy({ ...base, ratios: [0.2, 1.1, 0.6] })).toThrow(/ratios/);
  });
});
