import { describe, expect, it } from 'vitest';
import { inspectSitemapOutputParity } from './sitemap-output-parity.mjs';

const origin = 'https://www.example.com';
const page = (canonical, extra = '') => (
  '<html><head><link rel="canonical" href="' + canonical + '">' + extra + '</head><body></body></html>'
);

function inspect(sitemapUrls, htmlByPath) {
  return inspectSitemapOutputParity(
    sitemapUrls,
    origin,
    pathname => htmlByPath.get(pathname) ?? null,
  );
}

describe('inspectSitemapOutputParity', () => {
  it('accepts canonical sitemap entries with generated self-canonical HTML', () => {
    const result = inspect(
      [origin + '/', origin + '/tools/'],
      new Map([
        ['/', page(origin + '/')],
        ['/tools/', page(origin + '/tools/')],
      ]),
    );

    expect(result).toEqual({ checked: 2, failures: [] });
  });

  it('rejects non-canonical host, query, fragment and missing trailing slash URLs', () => {
    const result = inspect(
      [
        'https://example.com/tools/',
        origin + '/tools/?mode=1',
        origin + '/tools/#intro',
        origin + '/tools',
      ],
      new Map([
        ['/tools/', page(origin + '/tools/')],
      ]),
    );

    expect(result.failures.join('\n')).toContain('outside SITE_ORIGIN');
    expect(result.failures.join('\n')).toContain('query string or fragment');
    expect(result.failures.join('\n')).toContain('safe canonical route path');
  });

  it('rejects URLs whose absolute serialization normalizes a default port', () => {
    const result = inspect(
      ['https://www.example.com:443/tools/'],
      new Map([['/tools/', page(origin + '/tools/')]]),
    );

    expect(result.failures).toContain(
      'sitemap entry #1 is not serialized as its canonical absolute URL: https://www.example.com:443/tools/',
    );
  });

  it('rejects duplicate route paths even when the sitemap repeats the same URL', () => {
    const result = inspect(
      [origin + '/tools/', origin + '/tools/'],
      new Map([['/tools/', page(origin + '/tools/')]]),
    );

    expect(result.failures.join('\n')).toContain('duplicates a sitemap route path');
  });

  it('rejects a sitemap URL without a generated HTML output', () => {
    const result = inspect([origin + '/missing/'], new Map());

    expect(result.failures).toEqual([
      'sitemap entry #1 has no generated HTML output for /missing/',
    ]);
  });

  it('requires exactly one self-referencing canonical link', () => {
    const result = inspect(
      [origin + '/tools/'],
      new Map([
        ['/tools/', page(origin + '/other/')],
      ]),
    );
    const duplicate = inspect(
      [origin + '/tools/'],
      new Map([
        ['/tools/', page(origin + '/tools/') + '<link rel="canonical" href="' + origin + '/tools/">'],
      ]),
    );

    expect(result.failures.join('\n')).toContain('canonical does not match the sitemap URL');
    expect(duplicate.failures.join('\n')).toContain('exactly one canonical link');
  });

  it('ignores canonical and robots examples inside HTML comments', () => {
    const html = page(
      origin + '/tools/',
      '<!-- <link rel="canonical" href="' + origin + '/wrong/">'
        + '<meta name="robots" content="noindex"> -->',
    );
    const result = inspect(
      [origin + '/tools/'],
      new Map([['/tools/', html]]),
    );

    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('rejects noindex and none robots directives on sitemap-listed pages', () => {
    const noindex = inspect(
      [origin + '/private/'],
      new Map([
        ['/private/', page(origin + '/private/', '<meta name="robots" content="noindex,follow">')],
      ]),
    );
    const none = inspect(
      [origin + '/hidden/'],
      new Map([
        ['/hidden/', page(origin + '/hidden/', '<meta name="googlebot" content="none">')],
      ]),
    );

    expect(noindex.failures.join('\n')).toContain('declares noindex/none');
    expect(none.failures.join('\n')).toContain('declares noindex/none');
  });

  it('fails closed for an empty sitemap', () => {
    expect(inspect([], new Map()).failures).toEqual(['sitemap.xml contains no URL entries']);
  });
});
