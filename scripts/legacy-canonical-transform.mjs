import {
  extractHtmlEndTagRecords,
  extractHtmlStartTagRecords,
  readHtmlAttribute,
} from './html-href-attributes.mjs';

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

function applyHtmlEdits(source, edits) {
  const ordered = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  let output = source;
  let lastStart = source.length + 1;
  for (const edit of ordered) {
    if (!Number.isInteger(edit.start) || !Number.isInteger(edit.end)
      || edit.start < 0 || edit.end < edit.start || edit.end > source.length
      || edit.end > lastStart) {
      throw new Error('[legacy canonical] overlapping or invalid HTML source edit');
    }
    output = output.slice(0, edit.start) + edit.replacement + output.slice(edit.end);
    lastStart = edit.start;
  }
  return output;
}

function getCompleteHead(source) {
  const opening = extractHtmlStartTagRecords(source, 'head');
  const closing = extractHtmlEndTagRecords(source, 'head');
  if (opening.length !== 1 || closing.length !== 1 || opening[0].end > closing[0].start
    || /\/\s*>$/.test(opening[0].tag)) {
    throw new Error('[legacy canonical] missing or ambiguous complete <head> element');
  }
  return { opening: opening[0], closing: closing[0] };
}

function containsClass(tag, className) {
  return (readHtmlAttribute(tag, 'class') ?? '').split(/\s+/).includes(className);
}

/**
 * Find a real link inside a real legacy notice div. Inert examples in style,
 * script, comments and template content are ignored by the shared scanner.
 */
export function inspectLegacyToolNotice(html) {
  const source = String(html ?? '');
  const starts = extractHtmlStartTagRecords(source);
  const ends = extractHtmlEndTagRecords(source);
  const events = [
    ...starts.map(record => ({ ...record, eventType: 'start' })),
    ...ends.map(record => ({ ...record, eventType: 'end' })),
  ].sort((a, b) => a.start - b.start || (a.eventType === 'end' ? -1 : 1));
  const stack = [];
  let fallbackHref = null;
  let preferredHref = null;
  let found = false;

  for (const event of events) {
    if (event.eventType === 'end') {
      for (let index = stack.length - 1; index >= 0; index -= 1) {
        if (stack[index].tagName === event.tagName) {
          stack.splice(index);
          break;
        }
      }
      continue;
    }

    if (event.tagName === 'template') continue;
    const inNotice = stack.some(item => item.isNotice);
    const href = event.tagName === 'a' ? readHtmlAttribute(event.tag, 'href') : null;

    if (event.tagName === 'div' && containsClass(event.tag, 'dd-toolnotice')) {
      found = true;
    }

    if (inNotice && href) {
      if (containsClass(event.tag, 'dd-tn-a') && preferredHref === null) {
        preferredHref = href;
      } else if (fallbackHref === null) {
        fallbackHref = href;
      }
    }

    const selfClosing = /\/\s*>$/.test(event.tag);
    if (!VOID_TAGS.has(event.tagName) && !selfClosing) {
      stack.push({
        tagName: event.tagName,
        isNotice: event.tagName === 'div' && containsClass(event.tag, 'dd-toolnotice'),
      });
    }
  }

  return { found, href: preferredHref ?? fallbackHref };
}

function rewriteHrefStartTag(tag) {
  const replaceValue = (value) => value.replace(
    /^https:\/\/digdevbox\.com(?=$|[:/?#])/i,
    'https://www.digdevbox.com',
  );
  const quoted = /(\s+href\s*=\s*)(["'])([\s\S]*?)\2/i.exec(tag);
  if (quoted) {
    const next = replaceValue(quoted[3]);
    if (next === quoted[3]) return tag;
    return tag.slice(0, quoted.index)
      + quoted[1] + quoted[2] + next + quoted[2]
      + tag.slice(quoted.index + quoted[0].length);
  }

  const unquoted = /(\s+href\s*=\s*)([^\s>]+)/i.exec(tag);
  if (!unquoted) return tag;
  const next = replaceValue(unquoted[2]);
  if (next === unquoted[2]) return tag;
  return tag.slice(0, unquoted.index)
    + unquoted[1] + next
    + tag.slice(unquoted.index + unquoted[0].length);
}

/** Normalize only real href attribute values, never URL examples in page text. */
export function rewriteLegacyAbsoluteHrefs(html) {
  const source = String(html ?? '');
  const edits = [];
  for (const record of extractHtmlStartTagRecords(source)) {
    if (readHtmlAttribute(record.tag, 'href') === null) continue;
    const nextTag = rewriteHrefStartTag(record.tag);
    if (nextTag !== record.tag) {
      edits.push({ start: record.start, end: record.end, replacement: nextTag });
    }
  }
  return {
    html: applyHtmlEdits(source, edits),
    rewritten: edits.length,
  };
}

/**
 * Ensure exactly one real canonical and og:url element on a legacy HTML page.
 * Existing values are updated in place; duplicates are collapsed. Fake markup
 * inside comments, raw-text elements or template contents is preserved unchanged.
 */
export function normalizeLegacyCanonicalMetadata(html, target) {
  const source = String(html ?? '');
  let parsed;
  try {
    parsed = new URL(target);
  } catch {
    throw new Error('[legacy canonical] target must be an absolute URL');
  }
  if (parsed.protocol !== 'https:' || parsed.origin !== 'https://www.digdevbox.com'
    || parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error('[legacy canonical] target must be an HTTPS www.digdevbox.com URL without query or fragment');
  }

  const head = getCompleteHead(source);
  const canonicalTags = extractHtmlStartTagRecords(source, 'link').filter(record =>
    (readHtmlAttribute(record.tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('canonical'),
  );
  const ogTags = extractHtmlStartTagRecords(source, 'meta').filter(record =>
    (readHtmlAttribute(record.tag, 'property') ?? '').trim().toLowerCase() === 'og:url',
  );
  const canonicalMarkup = '<link rel="canonical" href="' + target + '" />';
  const ogMarkup = '<meta property="og:url" content="' + target + '" />';

  const edits = [];
  const needsCanonical = canonicalTags.length !== 1
    || readHtmlAttribute(canonicalTags[0]?.tag, 'href') !== target
    || canonicalTags[0]?.start < head.opening.end
    || canonicalTags[0]?.end > head.closing.start;
  const needsOg = ogTags.length !== 1
    || readHtmlAttribute(ogTags[0]?.tag, 'content') !== target
    || ogTags[0]?.start < head.opening.end
    || ogTags[0]?.end > head.closing.start;

  if (!needsCanonical && !needsOg) {
    return { html: source, canonicalChanged: false, ogUrlChanged: false };
  }

  if (needsCanonical) {
    for (const record of canonicalTags) {
      edits.push({ start: record.start, end: record.end, replacement: '' });
    }
  }
  if (needsOg) {
    for (const record of ogTags) {
      edits.push({ start: record.start, end: record.end, replacement: '' });
    }
  }

  let output = applyHtmlEdits(source, edits);
  if (needsCanonical || needsOg) {
    const nextHead = getCompleteHead(output);
    const additions = [
      ...(needsCanonical ? [canonicalMarkup] : []),
      ...(needsOg ? [ogMarkup] : []),
    ];
    let insertAt = nextHead.closing.start;
    while (insertAt > nextHead.opening.end && /[\t \r\n]/.test(output[insertAt - 1])) {
      insertAt -= 1;
    }
    output = output.slice(0, insertAt)
      + '\n  ' + additions.join('\n  ') + '\n'
      + output.slice(nextHead.closing.start);
  }

  return { html: output, canonicalChanged: needsCanonical, ogUrlChanged: needsOg };
}
