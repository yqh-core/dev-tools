import { describe, expect, it } from 'vitest';
import {
  extractHtmlHrefAttributes,
  extractHtmlScriptBlocks,
  extractHtmlStartTags,
  hasExactlyOneRobotsNoindexFollow,
  hasHtmlNoindexDirective,
  readHtmlAttribute,
} from './html-href-attributes.mjs';

describe('extractHtmlScriptBlocks', () => {
  it('returns only real script elements with their exact content and closing state', () => {
    const html = '<!-- <script type="application/ld+json">{fake}</script> -->'
      + '<template><script type="application/ld+json">{inert}</script></template>'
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

describe('hasExactlyOneRobotsNoindexFollow', () => {
  it('requires exactly one real robots meta with both noindex and follow', () => {
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="robots" content="noindex,follow">')).toBe(true);
    expect(hasExactlyOneRobotsNoindexFollow('<meta content="follow, noindex" name="robots">')).toBe(true);
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="robots" content="noindex">')).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="robots" content="follow">')).toBe(false);
  });

  it('rejects duplicate, missing and lookalike robots elements', () => {
    expect(hasExactlyOneRobotsNoindexFollow(
      '<meta name="robots" content="noindex,follow"><meta name="robots" content="index,follow">',
    )).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow('<meta data-name="robots" name="description" content="noindex,follow">')).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="googlebot" content="noindex,follow">')).toBe(false);
  });

  it('ignores commented, scripted and inert-template robots examples', () => {
    const html = '<!-- <meta name="robots" content="noindex,follow"> -->'
      + '<script><meta name="robots" content="noindex,follow"></script>'
      + '<template><meta name="robots" content="noindex,follow"></template>';
    expect(hasExactlyOneRobotsNoindexFollow(html)).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow(
      html + '<meta name="robots" content="noindex,follow">',
    )).toBe(true);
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
