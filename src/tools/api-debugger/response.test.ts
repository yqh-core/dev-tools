import { describe, expect, it } from 'vitest';
import {
  formatBytes,
  formatResponseBody,
  normalizeResponseMediaType,
  searchBody,
  searchResponseHeaders,
  utf8Bytes,
} from './response';

describe('utf8Bytes (byte size ≠ string length)', () => {
  it('counts ASCII as 1 byte per char', () => {
    expect(utf8Bytes('abc')).toBe(3);
    expect(utf8Bytes('')).toBe(0);
  });

  it('counts multibyte chars by real UTF-8 bytes (negative control against String.length)', () => {
    const s = '中文€';
    expect(s.length).toBe(3);
    expect(utf8Bytes(s)).toBe(9); // 中=3 文=3 €=3
  });

  it('handles emoji surrogate pairs as 4 bytes', () => {
    expect(utf8Bytes('😀')).toBe(4);
  });
});

describe('formatBytes', () => {
  it('formats B / KB / MB bands', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1023)).toBe('1023 B');
    expect(formatBytes(1024)).toBe('1.0 KB');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(1048576)).toBe('1.00 MB');
  });
});

describe('searchBody (case-insensitive line filter)', () => {
  const body = 'Authorization: Bearer abc\ncontent-type: application/json\nX-Empty:\nauthorization: basic xyz';

  it('empty / whitespace query returns all lines unfiltered', () => {
    const r = searchBody(body, '   ');
    expect(r.lines).toHaveLength(4);
    expect(r.matchedLines).toBe(4);
    expect(r.occurrences).toBe(0);
  });

  it('matches case-insensitively across lines', () => {
    const r = searchBody(body, 'AUTHORIZATION');
    expect(r.matchedLines).toBe(2);
    expect(r.occurrences).toBe(2);
    expect(r.totalLines).toBe(4);
  });

  it('counts multiple occurrences within one line', () => {
    const r = searchBody('aa aa aa\nbb', 'aa');
    expect(r.matchedLines).toBe(1);
    expect(r.occurrences).toBe(3);
  });

  it('no match returns empty lines but keeps totalLines (negative control)', () => {
    const r = searchBody(body, 'zzz-not-present');
    expect(r.lines).toEqual([]);
    expect(r.matchedLines).toBe(0);
    expect(r.totalLines).toBe(4);
  });

  it('preserves original line content (no lowercasing of output)', () => {
    const r = searchBody(body, 'bearer');
    expect(r.lines[0]).toBe('Authorization: Bearer abc');
  });
});

describe('response media type and header inspection', () => {
  it('normalizes Content-Type media types and ignores parameters', () => {
    expect(normalizeResponseMediaType('Application/Problem+JSON; charset=UTF-8')).toBe('application/problem+json');
    expect(normalizeResponseMediaType(' text/plain ; charset=utf-8 ')).toBe('text/plain');
    expect(normalizeResponseMediaType(undefined)).toBe('');
  });

  it('pretty-prints application/json and application structured +json media types', () => {
    const formatted = JSON.stringify({ ok: true }, null, 2);
    expect(formatResponseBody('{"ok":true}', 'application/json; charset=utf-8')).toBe(formatted);
    expect(formatResponseBody('{"ok":true}', 'application/problem+json')).toBe(formatted);
    expect(formatResponseBody('{"ok":true}', 'application/vnd.api+json; charset=utf-8')).toBe(formatted);
    expect(formatResponseBody('{"ok":true}', 'application/json-patch+json')).toBe(formatted);
  });

  it('keeps text +json, legacy text/json, missing types and malformed JSON as raw text', () => {
    expect(formatResponseBody('{"looks":"like JSON"}', 'text/plain')).toBe('{"looks":"like JSON"}');
    expect(formatResponseBody('{"looks":"like JSON"}', 'text/json')).toBe('{"looks":"like JSON"}');
    expect(formatResponseBody('{"looks":"like JSON"}', 'text/problem+json')).toBe('{"looks":"like JSON"}');
    expect(formatResponseBody('{"looks":"like JSON"}', 'application/+json')).toBe('{"looks":"like JSON"}');
    expect(formatResponseBody('{"looks":"like JSON"}', '')).toBe('{"looks":"like JSON"}');
    expect(formatResponseBody('{"broken":', 'application/json')).toBe('{"broken":');
    expect(formatResponseBody('<script>not executed</script>', 'text/html')).toBe('<script>not executed</script>');
    expect(formatResponseBody('', 'application/json')).toBe('');
  });

  it('searches header names and values case-insensitively while preserving original entries', () => {
    const headers = {
      'X-Request-ID': 'Trace-AbC',
      'content-TYPE': 'application/json',
      'cache-control': 'no-store',
    };
    const found = searchResponseHeaders(headers, 'trace-abc');
    expect(found.total).toBe(3);
    expect(found.items).toEqual([{ name: 'X-Request-ID', value: 'Trace-AbC' }]);
    expect(searchResponseHeaders(headers, 'CONTENT-type').items[0]).toEqual({
      name: 'content-TYPE',
      value: 'application/json',
    });
    expect(searchResponseHeaders(headers, 'missing').items).toEqual([]);
    expect(searchResponseHeaders(headers, '   ').items).toEqual([
      { name: 'X-Request-ID', value: 'Trace-AbC' },
      { name: 'content-TYPE', value: 'application/json' },
      { name: 'cache-control', value: 'no-store' },
    ]);
  });
});
