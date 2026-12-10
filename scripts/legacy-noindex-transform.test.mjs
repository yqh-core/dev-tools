import { describe, expect, it } from 'vitest';
import { extractHtmlStartTagRecords, readHtmlAttribute } from './html-href-attributes.mjs';
import { applyLegacyNoindexMeta } from './legacy-noindex-transform.mjs';

describe('applyLegacyNoindexMeta', () => {
  it('inserts one noindex,follow meta into the real head when none exists', () => {
    const html = '<html><head><title>Legacy</title></head><body>Visible</body></html>';
    const result = applyLegacyNoindexMeta(html);
    expect(result).toContain('<meta name="robots" content="noindex, follow">');
    expect(result.indexOf('<meta name="robots"')).toBeLessThan(result.indexOf('</head>'));
    expect((result.match(/<meta name="robots"/g) ?? []).length).toBe(1);
  });

  it('normalizes real metadata regardless of attribute order, case or quoting', () => {
    const html = '<html><head><meta content="index,follow" NAME="ROBOTS"><title>Old</title></head></html>';
    const result = applyLegacyNoindexMeta(html);
    const records = result.match(/<meta name="robots" content="noindex, follow">/g) ?? [];
    expect(records).toHaveLength(1);
    expect(result).not.toContain('content="index,follow"');
  });

  it('retains fake metadata examples in comments, raw text and templates unchanged', () => {
    const examples = '<!-- <meta name="robots" content="index,follow"> -->'
      + '<script>const example = \'<meta name="robots" content="index,follow">\';</script>'
      + '<style>.sample::after { content: \'<meta name="robots" content="index,follow">\'; }</style>'
      + '<textarea><meta name="robots" content="index,follow"></textarea>'
      + '<title>Example: <meta name="robots" content="index,follow"></title>'
      + '<noscript><meta name="robots" content="index,follow"></noscript>'
      + '<template><meta name="robots" content="index,follow"></template>'
      + '<meta data-name="robots" name="description" content="index,follow">';
    const html = '<html><head><title>Legacy</title>' + examples + '</head><body></body></html>';
    const result = applyLegacyNoindexMeta(html);
    expect(result).toContain(examples);
    expect(result).toContain('<meta name="robots" content="noindex, follow">');
    expect(applyLegacyNoindexMeta(result)).toBe(result);
  });

  it('replaces only actual duplicate robots meta elements and preserves fake examples', () => {
    const fake = '<!-- <meta name="robots" content="noindex,follow"> -->'
      + '<script>const r = \'<meta name="robots" content="noindex,follow">\';</script>';
    const html = '<html><head><meta name="robots" content="index,follow">'
      + '<meta content="noindex" name="robots">' + fake + '</head></html>';
    const result = applyLegacyNoindexMeta(html);
    expect(result).toContain(fake);
    const activeRobots = extractHtmlStartTagRecords(result, 'meta')
      .filter(record => readHtmlAttribute(record.tag, 'name')?.toLowerCase() === 'robots');
    expect(activeRobots).toHaveLength(1);
    expect(result).toContain('<meta name="robots" content="noindex, follow">');
  });

  it('fails closed when the document has no unique complete head element', () => {
    expect(() => applyLegacyNoindexMeta('<html><body>no head</body></html>')).toThrow(/complete <head>/);
    expect(() => applyLegacyNoindexMeta('<html><head></head><head></head></html>')).toThrow(/ambiguous complete <head>/);
  });
});
