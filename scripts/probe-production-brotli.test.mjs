import { describe, expect, it } from 'vitest';
import { extractHashedAssetPaths, parseHeaderDump } from './probe-production-brotli.mjs';

describe('production Brotli response-header parsing', () => {
  it('uses the final response headers after redirects and preserves encoding/cache metadata', () => {
    const raw = [
      'HTTP/2 301',
      'location: https://www.digdevbox.com/',
      '',
      'HTTP/2 200',
      'content-encoding: br',
      'vary: Accept-Encoding',
      'transfer-encoding: chunked',
      'content-type: text/html; charset=utf-8',
      'cache-control: public, max-age=0, must-revalidate',
      'etag: "homepage"',
      '',
      '',
      '__STATUS__=200',
    ].join('\r\n');

    expect(parseHeaderDump(raw)).toEqual({
      statusCode: '200',
      headers: {
        'content-encoding': 'br',
        vary: 'Accept-Encoding',
        'transfer-encoding': 'chunked',
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=0, must-revalidate',
        etag: '"homepage"',
      },
    });
  });

  it('does not invent a content-encoding when reqwest-style metadata is absent', () => {
    const raw = [
      'HTTP/2 200',
      'vary: Accept-Encoding',
      'content-length: 1234',
      '',
      '',
      '__STATUS__=200',
    ].join('\r\n');
    const parsed = parseHeaderDump(raw);
    expect(parsed.statusCode).toBe('200');
    expect(parsed.headers['content-encoding']).toBeUndefined();
    expect(parsed.headers['content-length']).toBe('1234');
  });

  it('extracts one or more real hashed asset paths and ignores non-assets and query suffixes', () => {
    const html = [
      '<script type="module" src="/assets/index-a1b2c3.js"></script>',
      '<link rel="stylesheet" href="/assets/index-d4e5f6.css">',
      '<link rel="icon" href="/favicon.ico">',
      '<script src="/assets/vendor-123.js?v=1"></script>',
      '<a href="/assets/not-a-script.txt">asset</a>',
    ].join('');

    expect(extractHashedAssetPaths(html)).toEqual([
      '/assets/index-a1b2c3.js',
      '/assets/index-d4e5f6.css',
      '/assets/vendor-123.js',
    ]);
  });
});
