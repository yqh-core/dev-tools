import { describe, expect, it } from 'vitest';
import {
  inspectLegacyToolNotice,
  normalizeLegacyCanonicalMetadata,
  rewriteLegacyAbsoluteHrefs,
} from './legacy-canonical-transform.mjs';
import { extractHtmlStartTagRecords, readHtmlAttribute } from './html-href-attributes.mjs';

const target = 'https://www.digdevbox.com/encryption/';

describe('normalizeLegacyCanonicalMetadata', () => {
  it('updates the real canonical and og:url tags regardless of attribute order', () => {
    const html = '<html><head><link href="https://digdevbox.com/old/" rel="canonical">'
      + '<meta content="https://digdevbox.com/old/" property="og:url">'
      + '<title>Legacy</title></head></html>';
    const result = normalizeLegacyCanonicalMetadata(html, target);
    expect(result.html).toContain('<link rel="canonical" href="' + target + '" />');
    expect(result.html).toContain('<meta property="og:url" content="' + target + '" />');
    expect(normalizeLegacyCanonicalMetadata(result.html, target).html).toBe(result.html);
  });

  it('inserts missing canonical and og:url before the real head close only', () => {
    const html = '<html><head><!-- <link rel="canonical" href="https://fake.example/"> -->'
      + '<script>const fake = \'<meta property="og:url" content="https://fake.example/">\';</script>'
      + '</head><body></body></html>';
    const result = normalizeLegacyCanonicalMetadata(html, target).html;
    expect(result).toContain('<link rel="canonical" href="' + target + '" />');
    expect(result).toContain('<meta property="og:url" content="' + target + '" />');
    expect(result).toContain('<!-- <link rel="canonical" href="https://fake.example/"> -->');
    expect(result).toContain('const fake = \'<meta property="og:url" content="https://fake.example/">\';');
  });

  it('collapses duplicate real metadata but leaves inert examples untouched', () => {
    const fake = '<!-- <link rel="canonical" href="https://fake.example/"> -->'
      + '<template><meta property="og:url" content="https://fake.example/"></template>';
    const html = '<html><head><link rel="canonical" href="https://old.example/">'
      + '<link href="https://older.example/" rel="canonical">'
      + '<meta property="og:url" content="https://old.example/">'
      + '<meta content="https://older.example/" property="og:url">'
      + fake + '</head></html>';
    const result = normalizeLegacyCanonicalMetadata(html, target).html;
    const links = extractHtmlStartTagRecords(result, 'link')
      .filter(record => (readHtmlAttribute(record.tag, 'rel') ?? '').split(/\s+/).includes('canonical'));
    const metas = extractHtmlStartTagRecords(result, 'meta')
      .filter(record => (readHtmlAttribute(record.tag, 'property') ?? '').toLowerCase() === 'og:url');
    expect(links).toHaveLength(1);
    expect(metas).toHaveLength(1);
    expect(result).toContain(fake);
  });

  it('rejects a missing or ambiguous head and unsafe canonical targets', () => {
    expect(() => normalizeLegacyCanonicalMetadata('<html><body>none</body></html>', target)).toThrow(/complete <head>/);
    expect(() => normalizeLegacyCanonicalMetadata('<html><head></head><head></head></html>', target)).toThrow(/complete <head>/);
    expect(() => normalizeLegacyCanonicalMetadata('<html><head></head></html>', 'http://www.digdevbox.com/x/')).toThrow(/HTTPS www/);
  });
});

describe('rewriteLegacyAbsoluteHrefs', () => {
  it('rewrites only real href attributes and preserves script/comment examples and lookalikes', () => {
    const html = '<!-- <a href="https://digdevbox.com/fake/"> -->'
      + '<script>const sample = \'https://digdevbox.com/in-code/\';</script>'
      + '<noscript><a href="https://digdevbox.com/noscript/">Not active with scripting enabled</a></noscript>'
      + '<a data-href="https://digdevbox.com/data/" href="https://digdevbox.com/real/">Real</a>'
      + '<a href="https://digdevbox.com:443/secure/">Secure</a>';
    const result = rewriteLegacyAbsoluteHrefs(html);
    expect(result.rewritten).toBe(2);
    expect(result.html).toContain('href="https://www.digdevbox.com/real/"');
    expect(result.html).toContain('href="https://www.digdevbox.com:443/secure/"');
    expect(result.html).toContain('data-href="https://digdevbox.com/data/"');
    expect(result.html).toContain('https://digdevbox.com/in-code/');
    expect(result.html).toContain('<!-- <a href="https://digdevbox.com/fake/"> -->');
    expect(result.html).toContain('<noscript><a href="https://digdevbox.com/noscript/">Not active with scripting enabled</a></noscript>');
  });
});


  it('rewrites href values without changing href-like text inside other attributes', () => {
    const html = '<a title="example href=https://digdevbox.com/fake/" '
      + 'href="https://digdevbox.com/real/">Real</a>';
    const result = rewriteLegacyAbsoluteHrefs(html);
    expect(result.rewritten).toBe(1);
    expect(result.html).toBe(
      '<a title="example href=https://digdevbox.com/fake/" '
      + 'href="https://www.digdevbox.com/real/">Real</a>',
    );
  });
\ndescribe('inspectLegacyToolNotice', () => {
  it('finds a real notice anchor even with attribute order variation', () => {
    const html = '<!-- <div class="dd-toolnotice"><a href="/fake/"> -->'
      + '<style>.dd-toolnotice { content: "href=/style/"; }</style>'
      + '<div role="note" class="notice dd-toolnotice"><b>Notice</b>'
      + '<a href="/encryption" class="dd-tn-a">Go</a></div>';
    expect(inspectLegacyToolNotice(html)).toEqual({ found: true, href: '/encryption' });
  });

  it('ignores fake notice markup and returns no link when the real notice is missing an anchor', () => {
    const fake = '<!-- <div class="dd-toolnotice"><a href="/fake/"> -->'
      + '<script>const sample = \'<div class="dd-toolnotice"><a href="/script/">\';</script>'
      + '<template><div class="dd-toolnotice"><a href="/template/"></a></div></template>';
    expect(inspectLegacyToolNotice(fake)).toEqual({ found: false, href: null });
    expect(inspectLegacyToolNotice(fake + '<div class="dd-toolnotice">No link</div>'))
      .toEqual({ found: true, href: null });
  });

  it('uses the first real anchor within a notice when the preferred class is absent', () => {
    const html = '<div class="dd-toolnotice"><a href="/fallback/">Open</a></div>';
    expect(inspectLegacyToolNotice(html)).toEqual({ found: true, href: '/fallback/' });
  });
});
