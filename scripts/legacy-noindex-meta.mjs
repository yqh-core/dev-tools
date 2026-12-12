import { extractHtmlStartTags, readHtmlAttribute } from './html-href-attributes.mjs';

/**
 * The retained legacy archive must carry exactly one real robots meta element
 * with both noindex and follow directives. The scanner ignores comments, raw
 * text and inert templates, so examples cannot satisfy or duplicate the policy.
 */
export function hasExactlyOneRobotsNoindexFollow(html) {
  const robotsTags = extractHtmlStartTags(html, 'meta').filter(tag =>
    readHtmlAttribute(tag, 'name')?.trim().toLowerCase() === 'robots',
  );
  if (robotsTags.length !== 1) return false;

  const content = readHtmlAttribute(robotsTags[0], 'content') ?? '';
  const directives = new Set(content.toLowerCase().split(',').map(value => value.trim()));
  return directives.has('noindex') && directives.has('follow');
}
