import { extractHtmlStartTags, readHtmlAttribute } from './html-href-attributes.mjs';

function hasCanonicalRelation(tag) {
  return (readHtmlAttribute(tag, 'rel') ?? '')
    .toLowerCase()
    .split(/\\s+/)
    .includes('canonical');
}

function hasMetaName(tag, expected) {
  return readHtmlAttribute(tag, 'name')?.trim().toLowerCase() === expected;
}

/** Inspect the SEO landmarks emitted in prerendered page HTML. */
export function inspectPrerenderedSeoElements(html) {
  const titleCount = extractHtmlStartTags(html, 'title').length;
  const linkTags = extractHtmlStartTags(html, 'link');
  const canonicalTags = linkTags.filter(hasCanonicalRelation);
  const metaTags = extractHtmlStartTags(html, 'meta');

  return {
    titleCount,
    canonicalCount: canonicalTags.length,
    canonicalHrefs: canonicalTags.map(tag => readHtmlAttribute(tag, 'href')),
    hasDescription: metaTags.some(tag => hasMetaName(tag, 'description')),
    mainLandmarkCount: extractHtmlStartTags(html, 'main').length,
  };
}

/** Validate the metadata contract for an empty client-rendered app shell. */
export function inspectAppShellSeoElements(html, expectedRobots) {
  const titleCount = extractHtmlStartTags(html, 'title').length;
  const linkTags = extractHtmlStartTags(html, 'link');
  const metaTags = extractHtmlStartTags(html, 'meta');
  const robotsTags = metaTags.filter(tag => hasMetaName(tag, 'robots'));

  return {
    titleCount,
    robotsCount: robotsTags.length,
    robotsMatchesExpected: robotsTags.length === 1
      && readHtmlAttribute(robotsTags[0], 'content') === expectedRobots,
    hasCanonical: linkTags.some(hasCanonicalRelation),
    hasHreflang: linkTags.some(tag => readHtmlAttribute(tag, 'hreflang') !== null),
    hasDescription: metaTags.some(tag => hasMetaName(tag, 'description')),
  };
}
