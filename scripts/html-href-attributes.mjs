/**
 * Read exact HTML attributes and extract values from actual HTML start tags.
 *
 * Avoid word-boundary patterns such as /\bhref=/, which also match data-href
 * and xlink:href. The scanner respects quoted delimiters and ignores markup in
 * comments, raw-text elements and inert template contents.
 */

function findTagEnd(source, start) {
  let quote = null;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (character === quote) quote = null;
    } else if (character === '"' || character === "'") {
      quote = character;
    } else if (character === '>') {
      return index;
    }
  }
  return -1;
}

/** Return the authored string for one exact attribute name. */
export function readHtmlAttribute(tag, name) {
  const source = String(tag ?? '');
  const target = String(name ?? '').toLowerCase();
  if (!target) return null;

  const tagName = /^<\s*[^\s/>]+/.exec(source);
  if (!tagName) return null;

  let index = tagName[0].length;
  while (index < source.length) {
    while (/\s/.test(source[index] ?? '')) index += 1;
    if (index >= source.length || source[index] === '>' || source[index] === '/') break;

    const nameStart = index;
    while (index < source.length && !/[\s=/>]/.test(source[index])) index += 1;
    if (index === nameStart) {
      index += 1;
      continue;
    }

    const attributeName = source.slice(nameStart, index).toLowerCase();
    while (/\s/.test(source[index] ?? '')) index += 1;

    let value = null;
    if (source[index] === '=') {
      index += 1;
      while (/\s/.test(source[index] ?? '')) index += 1;

      const quote = source[index];
      if (quote === '"' || quote === "'") {
        index += 1;
        const valueStart = index;
        while (index < source.length && source[index] !== quote) index += 1;
        value = source.slice(valueStart, index);
        if (source[index] === quote) index += 1;
      } else {
        const valueStart = index;
        while (index < source.length && !/[\s>]/.test(source[index])) index += 1;
        value = source.slice(valueStart, index);
      }
    }

    if (attributeName === target) return value;
  }

  return null;
}

function findRawTextElementEnd(source, contentStart, tagName) {
  const closingTag = new RegExp('</\\s*' + tagName + '\\s*>', 'ig');
  closingTag.lastIndex = contentStart;
  const match = closingTag.exec(source);
  if (!match) return { contentEnd: source.length, nextIndex: source.length, closed: false };
  return { contentEnd: match.index, nextIndex: closingTag.lastIndex, closed: true };
}

function scanHtmlStartTagRecords(html, tagNameFilter = null, captureScriptContent = false) {
  const source = String(html ?? '');
  const records = [];
  const requestedTagName = tagNameFilter == null ? null : String(tagNameFilter).toLowerCase();
  const rawTextElements = new Set([
    'script', 'style', 'textarea', 'title', 'xmp',
    'iframe', 'noembed', 'noframes', 'plaintext',
  ]);
  let templateDepth = 0;
  let index = 0;

  while (index < source.length) {
    const opening = source.indexOf('<', index);
    if (opening === -1) break;

    if (source.startsWith('<!--', opening)) {
      const commentEnd = source.indexOf('-->', opening + 4);
      if (commentEnd === -1) break;
      index = commentEnd + 3;
      continue;
    }

    const end = findTagEnd(source, opening);
    if (end === -1) break;
    const tag = source.slice(opening, end + 1);
    index = end + 1;

    // Track template nesting so inert descendants never become live metadata/links.
    const closingMatch = /^<\s*\/\s*([a-z][a-z0-9:-]*)\s*>/i.exec(tag);
    if (closingMatch) {
      if (closingMatch[1].toLowerCase() === 'template' && templateDepth > 0) templateDepth -= 1;
      continue;
    }

    // Ignore declarations and processing instructions.
    if (/^<\s*[!?]/.test(tag)) continue;

    const nameMatch = /^<\s*([a-z][a-z0-9:-]*)\b/i.exec(tag);
    if (!nameMatch) continue;
    const tagName = nameMatch[1].toLowerCase();
    const shouldCapture = templateDepth === 0 && (requestedTagName === null || requestedTagName === tagName);

    if (tagName === 'template') {
      if (shouldCapture) records.push({ tag, tagName, start: opening, end: end + 1, content: null });
      templateDepth += 1;
      continue;
    }

    if (rawTextElements.has(tagName)) {
      const bounds = findRawTextElementEnd(source, index, tagName);
      if (shouldCapture) {
        records.push({
          tag,
          tagName,
          start: opening,
          end: end + 1,
          content: captureScriptContent && tagName === 'script'
            ? source.slice(index, bounds.contentEnd)
            : null,
          closed: bounds.closed,
        });
      }
      index = tagName === 'plaintext' ? source.length : bounds.nextIndex;
      continue;
    }

    if (shouldCapture) records.push({ tag, tagName, start: opening, end: end + 1, content: null });
  }

  return records;
}

/** Extract actual start tags, optionally restricted to one tag name. */
export function extractHtmlStartTags(html, tagNameFilter = null) {
  return scanHtmlStartTagRecords(html, tagNameFilter).map(record => record.tag);
}

/** Extract actual script elements with their raw text contents and source offsets. */
export function extractHtmlScriptBlocks(html) {
  return scanHtmlStartTagRecords(html, 'script', true)
    .map(({ tag, content, start, end, closed }) => ({ tag, content, start, end, closed }));
}

/** Extract exact href attribute values from actual HTML start tags. */
export function extractHtmlHrefAttributes(html) {
  return extractHtmlStartTags(html)
    .map(tag => readHtmlAttribute(tag, 'href'))
    .filter(href => href !== null);
}

/** Return true when a real robots meta element excludes the document from indexing. */
export function hasHtmlNoindexDirective(html, agents = ['robots', 'googlebot', 'bingbot']) {
  const allowedAgents = new Set(agents.map(agent => String(agent).toLowerCase()));
  return extractHtmlStartTags(html, 'meta').some(tag => {
    const agent = readHtmlAttribute(tag, 'name')?.trim().toLowerCase();
    if (!allowedAgents.has(agent)) return false;
    const directives = new Set(
      (readHtmlAttribute(tag, 'content') ?? '')
        .toLowerCase()
        .split(',')
        .map(value => value.trim()),
    );
    return directives.has('noindex') || directives.has('none');
  });
}


/** Require exactly one real generic robots meta with both noindex and follow. */
export function hasExactlyOneHtmlNoindexFollowDirective(html) {
  const robotsTags = extractHtmlStartTags(html, 'meta')
    .filter(tag => readHtmlAttribute(tag, 'name')?.trim().toLowerCase() === 'robots');
  if (robotsTags.length !== 1) return false;

  const directives = new Set(
    (readHtmlAttribute(robotsTags[0], 'content') ?? '')
      .toLowerCase()
      .split(',')
      .map(value => value.trim()),
  );
  return directives.has('noindex') && directives.has('follow');
}
