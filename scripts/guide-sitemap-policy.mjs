/**
 * Build a truthful, private guide/Sitemap decision artifact.
 *
 * Sitemap membership describes a submitted discovery list. It does not report
 * whether Google or Bing has crawled or indexed any URL.
 */
function uniqueStrings(values, label) {
  if (!Array.isArray(values) || values.some(value => typeof value !== 'string' || !value.trim())) {
    throw new TypeError('[guide-sitemap-policy] ' + label + ' must be an array of non-empty strings');
  }
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) {
      throw new Error('[guide-sitemap-policy] ' + label + ' contains a duplicate URL: ' + value);
    }
    seen.add(value);
  }
  return [...values];
}

function assertRecord(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError('[guide-sitemap-policy] ' + label + ' must be an object');
  }
  return value;
}

export function createGuideSitemapPolicy({
  generatedAt,
  rule,
  minNovelRatio,
  ratios,
  generatedGuideUrls,
  includedInSitemapUrls,
  excludedFromSitemap,
  crossLinkScan,
  entryLinks,
  reachability,
}) {
  if (typeof generatedAt !== 'string' || !Number.isFinite(Date.parse(generatedAt))) {
    throw new TypeError('[guide-sitemap-policy] generatedAt must be a valid date string');
  }
  if (typeof rule !== 'string' || !rule.trim()) {
    throw new TypeError('[guide-sitemap-policy] rule must be a non-empty string');
  }
  if (!Number.isFinite(minNovelRatio) || minNovelRatio < 0 || minNovelRatio > 1) {
    throw new RangeError('[guide-sitemap-policy] minNovelRatio must be between 0 and 1');
  }

  const generated = uniqueStrings(generatedGuideUrls, 'generatedGuideUrls');
  const included = uniqueStrings(includedInSitemapUrls, 'includedInSitemapUrls');
  if (!Array.isArray(excludedFromSitemap)) {
    throw new TypeError('[guide-sitemap-policy] excludedFromSitemap must be an array');
  }
  const excluded = excludedFromSitemap.map((item, index) => {
    assertRecord(item, 'excludedFromSitemap[' + index + ']');
    if (typeof item.path !== 'string' || !item.path.trim()) {
      throw new TypeError('[guide-sitemap-policy] excludedFromSitemap[' + index + '].path must be a non-empty URL');
    }
    return { ...item };
  });
  const excludedUrls = uniqueStrings(excluded.map(item => item.path), 'excludedFromSitemap paths');
  const generatedSet = new Set(generated);
  const includedSet = new Set(included);
  const excludedSet = new Set(excludedUrls);

  const unexpected = [...included, ...excludedUrls].filter(url => !generatedSet.has(url));
  if (unexpected.length) {
    throw new Error('[guide-sitemap-policy] Sitemap decision contains a URL outside the generated guide registry: ' + unexpected.join(', '));
  }
  const overlap = included.filter(url => excludedSet.has(url));
  if (overlap.length) {
    throw new Error('[guide-sitemap-policy] a guide cannot be both included and excluded from the Sitemap: ' + overlap.join(', '));
  }
  const unclassified = generated.filter(url => !includedSet.has(url) && !excludedSet.has(url));
  if (unclassified.length) {
    throw new Error('[guide-sitemap-policy] generated guides need an explicit Sitemap disposition: ' + unclassified.join(', '));
  }

  if (!Array.isArray(ratios) || ratios.length !== generated.length
    || ratios.some(value => !Number.isFinite(value) || value < 0 || value > 1)) {
    throw new RangeError('[guide-sitemap-policy] ratios must contain one value from 0 to 1 per generated guide');
  }
  const sortedRatios = [...ratios].sort((a, b) => a - b);
  const median = sortedRatios.length ? sortedRatios[sortedRatios.length >> 1] : 0;
  const excludedByReason = {};
  for (const item of excluded) {
    const reason = typeof item.reason === 'string' && item.reason.trim() ? item.reason : 'unspecified';
    excludedByReason[reason] = (excludedByReason[reason] || 0) + 1;
  }

  return {
    schemaVersion: 1,
    generatedAt,
    selection: {
      rule,
      minNovelRatio,
      measuredNovelRatio: {
        min: sortedRatios[0] ?? 0,
        median,
        max: sortedRatios[sortedRatios.length - 1] ?? 0,
      },
    },
    guides: {
      generated: generated.length,
      generatedUrls: generated,
      includedInSitemap: included,
      excludedFromSitemap: excluded,
      excludedFromSitemapTally: excludedByReason,
    },
    searchEngineIndexation: {
      status: 'not_measured',
      note: 'This build artifact records Sitemap membership only; it does not observe Google or Bing indexation.',
    },
    crossLinkScan: assertRecord(crossLinkScan, 'crossLinkScan'),
    entryLinks: assertRecord(entryLinks, 'entryLinks'),
    reachability: assertRecord(reachability, 'reachability'),
  };
}
