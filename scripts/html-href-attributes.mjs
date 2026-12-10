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

/**
 * Find the exact value range for an attribute in a start tag.
 * The returned offsets are relative to the supplied tag string.
 */
export function findHtmlAttributeValueSpan(tag, name) {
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
    if (source[index] !== '=') {
      if (attributeName === target) return null;
      continue;
    }
    index += 1;
    while (/\s/.test(source[index] ?? '')) index += 1;

    const quote = source[index];
    let valueStart;
    let valueEnd;
    if (quote === '"' || quote === "'") {
      index += 1;
      valueStart = index;
      while (index < source.length && source[index] !== quote) index += 1;
      valueEnd = index;
      if (source[index] === quote) index += 1;
    }
    else {
      valueStart = index;
      while (index < source.length && !/[\s>]/.test(source[index])) index += 1;
      valueEnd = index;
    }

    if (attributeName === target) {
      return {
        name: attributeName,
        value: source.slice(valueStart, valueEnd),
        start: valueStart,
        end: valueEnd,
      };
    }
  }

  return null;
}

/** Return the authored string for one exact attribute name. */
export function readHtmlAttribute(tag, name) {
  return findHtmlAttributeValueSpan(tag, name)?.value ?? null;
}

function findRawTextElementEnd(source, contentStart, tagName) {
  const closingTag = new RegExp('</\\s*' + tagName + '\\s*>', 'ig');
  closingTag.lastIndex = contentStart;
  const match = closingTag.exec(source);
  if (!match) {
    return { contentEnd: source.length, nextIndex: source.length, closed: false, closeStart: null, closeEnd: null };
  }
  return {
    contentEnd: match.index,
    nextIndex: closingTag.lastIndex,
    closed: true,
    closeStart: match.index,
    closeEnd: closingTag.lastIndex,
  };
}

function scanHtmlStartTagRecords(html, tagNameFilter = null, captureScriptContent = false, captureEndTags = false) {
  const source = String(html ?? '');
  const records = [];
  const requestedTagName = tagNameFilter == null ? null : String(tagNameFilter).toLowerCase();
  // Model a normal text/html document with scripting enabled. In that parsing
  // mode, noscript content is raw text, so fallback markup-looking strings are
  // not active links, metadata or JSON-LD. The HTML Standard defines a different
  // parse mode when scripting is disabled:
  // https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inbody
  const rawTextElements = new Set([
    'script', 'style', 'textarea', 'title', 'xmp',
    'iframe', 'noembed', 'noframes', 'noscript', 'plaintext',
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
      const closingTagName = closingMatch[1].toLowerCase();
      const wasInTemplate = templateDepth > 0;
      if (closingTagName === 'template' && templateDepth > 0) templateDepth -= 1;
      if (captureEndTags && !wasInTemplate
        && (requestedTagName === null || requestedTagName === closingTagName)) {
        records.push({ tag, tagName: closingTagName, start: opening, end: end + 1, content: null, closing: true });
      }
      continue;
    }

    // Ignore declarations and processing instructions.
    if (/^<\s*[!?]/.test(tag)) continue;

    const nameMatch = /^<\s*([a-z][a-z0-9:-]*)\b/i.exec(tag);
    if (!nameMatch) continue;
    const tagName = nameMatch[1].toLowerCase();
    const shouldCapture = templateDepth === 0 && (requestedTagName === null || requestedTagName === tagName);

    if (tagName === 'template') {
      if (shouldCapture) records.push({ tag, tagName, start: opening, end: end + 1, content: null, closing: false });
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
          closing: false,
        });
      }
      if (captureEndTags && bounds.closed && shouldCapture) {
        records.push({
          tag: source.slice(bounds.closeStart, bounds.closeEnd),
          tagName,
          start: bounds.closeStart,
          end: bounds.closeEnd,
          content: null,
          closing: true,
        });
      }
      index = tagName === 'plaintext' ? source.length : bounds.nextIndex;
      continue;
    }

    if (shouldCapture) records.push({ tag, tagName, start: opening, end: end + 1, content: null });
  }

  return records;
}

/**
 * Extract actual start-tag records with exact source offsets for safe HTML
 * transformations. Comments, raw-text contents and inert template descendants
 * are excluded. Offsets refer to the original UTF-16 JavaScript string.
 */
export function extractHtmlStartTagRecords(html, tagNameFilter = null) {
  return scanHtmlStartTagRecords(html, tagNameFilter)
    .filter(record => record.closing !== true);
}

/**
 * Extract actual closing-tag records with source offsets. Closing tags inside
 * raw-text elements and inert templates are never interpreted as document tags.
 */
export function extractHtmlEndTagRecords(html, tagNameFilter = null) {
  return scanHtmlStartTagRecords(html, tagNameFilter, false, true)
    .filter(record => record.closing === true);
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
