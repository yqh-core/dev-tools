import {
  extractHtmlEndTagRecords,
  extractHtmlStartTagRecords,
  readHtmlAttribute,
} from './html-href-attributes.mjs';

const ROBOTS_MARK = '<meta name="robots" content="noindex, follow">';

function applyHtmlEdits(source, edits) {
  const ordered = [...edits].sort((a, b) => b.start - a.start || b.end - a.end);
  let output = source;
  let lastStart = source.length + 1;
  for (const edit of ordered) {
    if (!Number.isInteger(edit.start) || !Number.isInteger(edit.end)
      || edit.start < 0 || edit.end < edit.start || edit.end > source.length
      || edit.end > lastStart) {
      throw new Error('[legacy noindex] overlapping or invalid HTML source edit');
    }
    output = output.slice(0, edit.start) + edit.replacement + output.slice(edit.end);
    lastStart = edit.start;
  }
  return output;
}

function getCompleteHead(source, label) {
  const opening = extractHtmlStartTagRecords(source, 'head');
  const closing = extractHtmlEndTagRecords(source, 'head');
  if (opening.length !== 1 || closing.length !== 1 || opening[0].end > closing[0].start) {
    throw new Error('[legacy noindex] ' + label + ': missing or ambiguous complete <head> element');
  }
  if (/\/\s*>$/.test(opening[0].tag)) {
    throw new Error('[legacy noindex] ' + label + ': <head> cannot be self-closing');
  }
  return { opening: opening[0], closing: closing[0] };
}

function hasExpectedDirective(tag) {
  return (readHtmlAttribute(tag, 'content') ?? '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .join(', ') === 'noindex, follow';
}

/**
 * Normalize legacy source HTML to exactly one real robots noindex,follow meta.
 * Markup-looking strings in comments, raw-text elements and inert templates are
 * retained byte-for-byte and never count as live metadata.
 */
export function applyLegacyNoindexMeta(html, fileLabel = 'legacy HTML') {
  const source = String(html ?? '');
  const head = getCompleteHead(source, fileLabel);
  const robots = extractHtmlStartTagRecords(source, 'meta')
    .filter(record => readHtmlAttribute(record.tag, 'name')?.trim().toLowerCase() === 'robots');
  const robotsInHead = robots.filter(record => record.start >= head.opening.end && record.end <= head.closing.start);

  if (robots.length === 1 && robotsInHead.length === 1
    && hasExpectedDirective(robots[0].tag)
    && (readHtmlAttribute(robots[0].tag, 'content') ?? '').trim() === 'noindex, follow') {
    return source;
  }

  let output = applyHtmlEdits(source, robots.map(record => ({
    start: record.start,
    end: record.end,
    replacement: '',
  })));

  const nextHead = getCompleteHead(output, fileLabel);
  let insertAt = nextHead.closing.start;
  while (insertAt > nextHead.opening.end && /[\t \r\n]/.test(output[insertAt - 1])) {
    insertAt -= 1;
  }

  return output.slice(0, insertAt)
    + '\n  ' + ROBOTS_MARK + '\n'
    + output.slice(nextHead.closing.start);
}
