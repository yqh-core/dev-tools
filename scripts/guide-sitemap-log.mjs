/**
 * Format only public-safe aggregate guide/Sitemap diagnostics.
 *
 * Per-route novelty ratios, canonical paths and exclusion reasons stay in the
 * local .build/guides-sitemap-policy.json artifact. Never interpolate an
 * excluded detail object into a console message: repository Actions logs are
 * readable by everyone who can read this public repository.
 */
export function formatGuideSitemapLog({
  generated,
  included,
  minNovelRatio,
  excludedDetails,
}) {
  if (!Number.isSafeInteger(generated) || generated < 0) {
    throw new RangeError('[guide-sitemap-log] generated must be a non-negative integer');
  }
  if (!Number.isSafeInteger(included) || included < 0 || included > generated) {
    throw new RangeError('[guide-sitemap-log] included must be an integer within generated');
  }
  if (!Number.isFinite(minNovelRatio) || minNovelRatio < 0 || minNovelRatio > 1) {
    throw new RangeError('[guide-sitemap-log] minNovelRatio must be between 0 and 1');
  }
  if (!Array.isArray(excludedDetails)) {
    throw new TypeError('[guide-sitemap-log] excludedDetails must be an array');
  }
  if (included + excludedDetails.length !== generated) {
    throw new Error('[guide-sitemap-log] included + excluded must equal generated');
  }

  const reasons = {
    shapeOnly: 0,
    noveltyOnly: 0,
    shapeAndNovelty: 0,
  };

  for (const detail of excludedDetails) {
    if (!detail || typeof detail !== 'object') {
      throw new TypeError('[guide-sitemap-log] each exclusion must be an object');
    }
    switch (detail.reason) {
      case 'shape':
        reasons.shapeOnly += 1;
        break;
      case 'novelty':
        reasons.noveltyOnly += 1;
        break;
      case 'shape+novelty':
        reasons.shapeAndNovelty += 1;
        break;
      default:
        throw new Error('[guide-sitemap-log] unknown exclusion reason');
    }
  }

  const excluded = excludedDetails.length;
  const threshold = (minNovelRatio * 100).toFixed(1).replace(/\.0$/, '');
  return '[guides] Sitemap selection: '
    + included + '/' + generated + ' included; '
    + excluded + ' excluded '
    + '(shape-only ' + reasons.shapeOnly
    + ', novelty-only ' + reasons.noveltyOnly
    + ', both ' + reasons.shapeAndNovelty + '); '
    + 'novelty threshold ' + threshold + '% plus the guide-shape rule.';
}
