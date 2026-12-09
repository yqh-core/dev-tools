/**
 * Read exact HTML attributes and extract href values from actual start tags.
 *
 * This avoids word-boundary regexes such as /\bhref=/, which also match
 * data-href and xlink:href. Comments and raw-text/template contents are not
 * navigable document links and are excluded from the href scan.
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

function skipRawTextElement(source, contentStart, tagName) {
  const closingTag = new RegExp('</\\s*' + tagName + '\\s*>', 'ig');
  closingTag.lastIndex = contentStart;
  const match = closingTag.exec(source);
  return match ? closingTag.lastIndex : source.length;
}

/**
 * Extract href attributes from real HTML start tags.
 *
 * The scanner respects quoted '>' characters, skips comments, declarations,
 * closing tags and script/style/template contents, and returns only exact
 * href attributes (never data-href or xlink:href).
 */
export function extractHtmlStartTags(html, tagNameFilter = null) {
  const source = String(html ?? '');
  const tags = [];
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

    // Track template nesting so anchors in inert nested templates stay excluded.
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

    if (tagName === 'template') {
      templateDepth += 1;
      continue;
    }

    if (rawTextElements.has(tagName)) {
      index = tagName === 'plaintext' ? source.length : skipRawTextElement(source, index, tagName);
      continue;
    }

    if (templateDepth === 0 && (requestedTagName === null || requestedTagName === tagName)) tags.push(tag);
  }

  return tags;
}

/** Extract exact href attribute values from actual HTML start tags. */
export function extractHtmlHrefAttributes(html) {
  return extractHtmlStartTags(html)
    .map(tag => readHtmlAttribute(tag, 'href'))
    .filter(href => href !== null);
}
