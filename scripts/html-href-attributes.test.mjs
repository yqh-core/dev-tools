import { describe, expect, it } from 'vitest';
import {
  extractHtmlEndTagRecords,
  extractHtmlHrefAttributes,
  extractHtmlStartTagRecords,
  extractHtmlScriptBlocks,
  extractHtmlStartTags,
  hasHtmlNoindexDirective,
  readHtmlAttribute,
} from './html-href-attributes.mjs';

describe('extractHtmlScriptBlocks', () => {
  it('returns only real script elements with their exact content and closing state', () => {
    const html = '<!-- <script type="application/ld+json">{fake}</script> -->'
      + '<template><script type="application/ld+json">{inert}</script></template>'
      + '<noscript><script type="application/ld+json">{inactive}</script></noscript>'
      + '<script type="application/ld+json">{"@type":"WebSite"}</script>'
      + '<script type="text/plain">sample</script>';
    expect(extractHtmlScriptBlocks(html)).toEqual([
      expect.objectContaining({
        tag: '<script type="application/ld+json">',
        content: '{"@type":"WebSite"}',
        closed: true,
      }),
      expect.objectContaining({
        tag: '<script type="text/plain">',
        content: 'sample',
        closed: true,
      }),
    ]);
  });

  it('marks an actual script without a closing tag as unterminated', () => {
    expect(extractHtmlScriptBlocks('<script type="application/ld+json">{"@type":"WebSite"}'))
      .toEqual([
        expect.objectContaining({
          content: '{"@type":"WebSite"}',
          closed: false,
        }),
      ]);
  });
});

describe('hasHtmlNoindexDirective', () => {
  it('detects real robots directives but ignores comments and data-name lookalikes', () => {
    const commented = '<!-- <meta name="robots" content="noindex"> -->'
      + '<noscript><meta name="robots" content="noindex"></noscript>'
      + '<meta data-name="robots" name="description" content="noindex mention">';
    expect(hasHtmlNoindexDirective(commented)).toBe(false);
    expect(hasHtmlNoindexDirective(commented + '<meta name="googlebot" content="none">')).toBe(true);
    expect(hasHtmlNoindexDirective('<meta name="robots" content="index,follow">')).toBe(false);
  });

  it('supports an explicit subset of crawler meta names', () => {
    const html = '<meta name="googlebot" content="noindex">'
      + '<meta name="robots" content="noindex">';
    expect(hasHtmlNoindexDirective(html, ['robots'])).toBe(true);
    expect(hasHtmlNoindexDirective(html, [])).toBe(false);
  });
});

describe('readHtmlAttribute', () => {
  it('matches the exact attribute name without data- or namespace-prefixed false positives', () => {
    const tag = '<a data-href="/data/" xlink:href="/svg/" HREF="/real/" data-rel="nofollow">';
    expect(readHtmlAttribute(tag, 'href')).toBe('/real/');
    expect(readHtmlAttribute(tag, 'rel')).toBe(null);
    expect(readHtmlAttribute(tag, 'data-href')).toBe('/data/');
    expect(readHtmlAttribute(tag, 'xlink:href')).toBe('/svg/');
  });

  it('supports single-quoted, double-quoted, unquoted and delimiter-containing values', () => {
    expect(readHtmlAttribute('<a href="/double/">', 'href')).toBe('/double/');
    expect(readHtmlAttribute("<a href='/single/'>", 'href')).toBe('/single/');
    expect(readHtmlAttribute('<a href=/unquoted/>', 'href')).toBe('/unquoted/');
    expect(readHtmlAttribute('<a title="a > b" href="/after-title/">', 'href')).toBe('/after-title/');
    expect(readHtmlAttribute('<a title="href=/fake/" href="/real/">', 'href')).toBe('/real/');
    expect(readHtmlAttribute('<a href x="1" href="/duplicate/">', 'href')).toBe(null);
  });
});

describe('extractHtmlHrefAttributes', () => {
  it('collects exact href attributes from actual HTML start tags only', () => {
    const html = [
      '<!doctype html>',
      '<html><head><link rel="canonical" href="https://www.example.com/">',
      '<!-- <a href="/comment/">comment markup is not a link -->',
      '<script>const sample = \'<a href="/script/">\';</script>',
      '<style>.demo::after { content: \'<a href="/style/">\'; }</style>',
      '<template><template><a href="/nested-template/">nested inert</a></template><a href="/template/">inert template</a></template>',
      '<noscript><a href="/noscript/">fallback markup is text when scripting is enabled</a></noscript>',
      '</head><body>',
      '<a data-href="/data/">data attr only</a>',
      '<svg><use xlink:href="/svg-symbol/"></use></svg>',
      '<a href="/real-a/">A</a>',
      '<area alt="map" href=/real-area/>',
      '<a href="/quoted-gt/" title="1 > 0">quoted delimiter</a>',
      '</body></html>',
    ].join('');

    expect(extractHtmlHrefAttributes(html)).toEqual([
      'https://www.example.com/',
      '/real-a/',
      '/real-area/',
      '/quoted-gt/',
    ]);
  });

  it('returns real anchor start tags without treating embedded markup as navigation', () => {
    const html = [
      '<!-- <a href="/comment/">comment -->',
      '<script>const sample = \'<a href="/script/">\';</script>',
      '<style>.x { content: \'<a href="/style/">\'; }</style>',
      '<template><a href="/template/">inert</a></template>',
      '<noscript><a href="/noscript/">not an active link in scripting-enabled parsing</a></noscript>',
      '<a data-href="/data/">not a real href</a>',
      '<a href="/one/">one</a>',
      '<A HREF="/two/">two</A>',
    ].join('');

    expect(extractHtmlStartTags(html, 'a')).toEqual([
      '<a data-href="/data/">',
      '<a href="/one/">',
      '<A HREF="/two/">',
    ]);
  });

  it('returns an empty list for empty or non-markup input', () => {
    expect(extractHtmlHrefAttributes('')).toEqual([]);
    expect(extractHtmlHrefAttributes('hello href="/not-a-tag/"')).toEqual([]);
  });
});


describe('source-offset element records', () => {
  it('returns active start and end tags with exact source ranges only', () => {
    const html = '<!-- <head><meta name="robots"> -->'
      + '<html><head><script>const fake = "</head>";</script>'
      + '<template><meta name="robots" content="index"></template>'
      + '<noscript><meta name="robots" content="index"><!-- </head> --></noscript>'
      + '<meta name="robots" content="noindex, follow"></head></html>';
    const starts = extractHtmlStartTagRecords(html, 'meta');
    const ends = extractHtmlEndTagRecords(html, 'head');
    expect(starts).toHaveLength(1);
    expect(html.slice(starts[0].start, starts[0].end)).toBe(starts[0].tag);
    expect(ends).toHaveLength(1);
    expect(html.slice(ends[0].start, ends[0].end)).toBe('</head>');
  });

  it('captures real raw-text closing tags without scanning their contents', () => {
    const html = '<style>/* fake </head> markup */</style><head></head>';
    const ends = extractHtmlEndTagRecords(html, 'style');
    expect(ends).toHaveLength(1);
    expect(ends[0].tag).toBe('</style>');
    expect(html.slice(ends[0].start, ends[0].end)).toBe('</style>');
  });
});
