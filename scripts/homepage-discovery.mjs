import { extractHtmlStartTags, readHtmlAttribute } from './html-href-attributes.mjs';

const REQUIRED_HOME_HREFS = ['/json-workspace/', '/jwt-parser/', '/percentage-calculator/', '/http-status-checker/', '/tools/'];
const MIN_FEATURED_TASK_CARDS = 5;
const MIN_CATEGORY_TOOL_LINKS = 20;

function hasClass(tag, className) {
  return (readHtmlAttribute(tag, 'class') ?? '').split(/\s+/).includes(className);
}

export function assertHomepageDiscovery(html) {
  const sections = extractHtmlStartTags(html, 'section');
  const ids = sections.map(tag => readHtmlAttribute(tag, 'id'));
  const anchors = extractHtmlStartTags(html, 'a');
  const hrefs = new Set(anchors.map(tag => readHtmlAttribute(tag, 'href')).filter(Boolean));
  const featuredTaskCards = extractHtmlStartTags(html, 'article').filter(tag => hasClass(tag, 'featured-task-card')).length;
  const categoryToolLinks = anchors.filter(tag => hasClass(tag, 'task-chip')).length;
  const problems = [];

  for (const id of ['home-featured', 'home-tasks']) {
    if (ids.filter(value => value === id).length !== 1) problems.push('expected exactly one #' + id + ' section');
  }
  if (featuredTaskCards < MIN_FEATURED_TASK_CARDS) problems.push('expected at least ' + MIN_FEATURED_TASK_CARDS + ' featured task cards, found ' + featuredTaskCards);
  if (categoryToolLinks < MIN_CATEGORY_TOOL_LINKS) problems.push('expected at least ' + MIN_CATEGORY_TOOL_LINKS + ' category tool links, found ' + categoryToolLinks);
  const missing = REQUIRED_HOME_HREFS.filter(href => !hrefs.has(href));
  if (missing.length) problems.push('missing initial-HTML entry links: ' + missing.join(', '));
  if (problems.length) throw new Error('[homepage-discovery] ' + problems.join('; '));

  return { featuredTaskCards, categoryToolLinks, requiredLinks: [...REQUIRED_HOME_HREFS] };
}
