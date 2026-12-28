import { describe, expect, it } from 'vitest';
import { decodeSafeLinksBatch, decodeSafeLinksURL, inspectSafeLinksURL } from './safelink-decoder.service';

describe('safelink-decoder', () => {
  describe('decodeSafeLinksURL', () => {
    it('decodes a standard Outlook Safe Links URL', () => {
      expect(decodeSafeLinksURL('https://aus01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fwww.google.com%2Fsearch%3Fq%3Dsafelink%26rlz%3D1&data=example'))
        .toBe('https://www.google.com/search?q=safelink&rlz=1');
    });

    it('decodes an HTML-escaped Outlook Safe Links URL', () => {
      expect(decodeSafeLinksURL('https://aus01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fwww.google.com%2Fsearch%3Fq%3Dsafelink%26rlz%3D1&amp;data=example'))
        .toBe('https://www.google.com/search?q=safelink&rlz=1');
    });

    it('unwraps nested Outlook Safe Links URLs', () => {
      const destination = 'https://example.com/docs';
      const inner = `https://eur01.safelinks.protection.outlook.com/?url=${encodeURIComponent(destination)}`;
      const outer = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;

      expect(decodeSafeLinksURL(outer)).toBe(destination);
    });

    it('rejects a lookalike URL whose query merely mentions the Outlook host', () => {
      expect(() => decodeSafeLinksURL('https://example.com/?next=https://nam01.safelinks.protection.outlook.com/&url=https%3A%2F%2Fattacker.example'))
        .toThrow('Invalid SafeLinks URL provided');
    });

    it('rejects a hostname that only contains the Outlook domain as a suffix-like string', () => {
      expect(() => decodeSafeLinksURL('https://safelinks.protection.outlook.com.attacker.example/?url=https%3A%2F%2Fexample.com'))
        .toThrow('Invalid SafeLinks URL provided');
    });

    it('rejects non-HTTPS wrapper URLs', () => {
      expect(() => decodeSafeLinksURL('http://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com'))
        .toThrow('Invalid SafeLinks URL provided');
    });

    it('rejects wrappers without a destination parameter', () => {
      expect(() => decodeSafeLinksURL('https://nam01.safelinks.protection.outlook.com/?data=example'))
        .toThrow('missing its destination URL');
    });

    it('rejects a nested Safe Links wrapper that uses HTTP', () => {
      const inner = 'http://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com';
      const outer = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;

      expect(() => decodeSafeLinksURL(outer))
        .toThrow('Invalid SafeLinks URL provided');
    });

    it('accepts exactly five nested Outlook wrappers', () => {
      let nested = 'https://example.com/docs';

      for (let depth = 0; depth < 5; depth++) {
        nested = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(nested)}`;
      }

      expect(decodeSafeLinksURL(nested)).toBe('https://example.com/docs');
    });

    it('rejects the bare Outlook Safe Links suffix without a regional host', () => {
      expect(() => decodeSafeLinksURL('https://safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com'))
        .toThrow('Invalid SafeLinks URL provided');
    });

    it('rejects nesting deeper than five Outlook wrappers', () => {
      let nested = 'https://example.com/docs';

      for (let depth = 0; depth < 6; depth++) {
        nested = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(nested)}`;
      }

      expect(() => decodeSafeLinksURL(nested))
        .toThrow('maximum of 5 layers');
    });

    it('rejects non-HTTP destination schemes', () => {
      expect(() => decodeSafeLinksURL('https://nam01.safelinks.protection.outlook.com/?url=javascript%3Aalert(1)'))
        .toThrow('must use HTTP or HTTPS');
    });

    it('rejects non-Outlook Safe Links URLs', () => {
      expect(() => decodeSafeLinksURL('https://google.com'))
        .toThrow('Invalid SafeLinks URL provided');
    });
  });
});

describe('inspectSafeLinksURL', () => {
  it('returns destination scheme, host and nested wrapper depth without changing the decoded URL', () => {
    const destination = 'https://example.org:8443/guide';
    const inner = `https://eur01.safelinks.protection.outlook.com/?url=${encodeURIComponent(destination)}`;
    const outer = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;

    expect(inspectSafeLinksURL(outer)).toEqual({
      url: destination,
      scheme: 'https',
      host: 'example.org:8443',
      depth: 2,
    });
  });
});

describe('decodeSafeLinksBatch', () => {
  it('ignores blank lines, preserves source line numbers, and isolates invalid rows', () => {
    const valid = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs';
    const invalid = 'https://not-safelinks.example/?url=https%3A%2F%2Fattacker.example';
    const inner = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org%2Fguide';
    const nested = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;

    const results = decodeSafeLinksBatch(`  \n${valid}\n\n${invalid}\n${nested}\n`);

    expect(results).toHaveLength(3);
    expect(results.map(result => result.line)).toEqual([2, 4, 5]);
    expect(results[0]).toMatchObject({
      input: valid,
      decodedUrl: 'https://example.com/docs',
      error: null,
      scheme: 'https',
      host: 'example.com',
      depth: 1,
    });
    expect(results[1]).toMatchObject({
      input: invalid,
      decodedUrl: null,
      error: 'Invalid SafeLinks URL provided',
    });
    expect(results[2]).toMatchObject({
      input: nested,
      decodedUrl: 'https://example.org/guide',
      error: null,
      scheme: 'https',
      host: 'example.org',
      depth: 2,
    });
  });

  it('returns no rows for empty or whitespace-only input', () => {
    expect(decodeSafeLinksBatch('')).toEqual([]);
    expect(decodeSafeLinksBatch('  \n\n  ')).toEqual([]);
  });
});


describe('extractSafeLinksFromMessage', () => {
  it('extracts links from plain text and preserves line, column and source offsets', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const first = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com';
    const second = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org';
    const input = `Hello team\nSee this: ${first}.\nAnd this: ${second}!`;

    const results = extractSafeLinksFromMessage(input);

    expect(results).toHaveLength(2);
    expect(results[0]).toMatchObject({ line: 2, column: 11, offset: input.indexOf(first), occurrence: 1, decodedUrl: 'https://example.com', error: null });
    expect(results[1]).toMatchObject({ line: 3, column: 11, offset: input.indexOf(second), occurrence: 2, decodedUrl: 'https://example.org', error: null });
  });

  it('extracts from pasted HTML source as inert text and handles HTML ampersands', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const wrapper = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fpath%3Fx%3D1&amp;data=abc';
    const results = extractSafeLinksFromMessage(`<a href="${wrapper}">Open</a>`);

    expect(results).toHaveLength(1);
    expect(results[0].decodedUrl).toBe('https://example.com/path?x=1');
  });

  it('preserves duplicate occurrences and multiple links on one line', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const wrapper = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com';
    const results = extractSafeLinksFromMessage(`${wrapper} and ${wrapper}`);

    expect(results).toHaveLength(2);
    expect(results.map(result => result.occurrence)).toEqual([1, 2]);
    expect(results[0].offset).toBe(0);
    expect(results[1].offset).toBeGreaterThan(0);
  });

  it('extracts nested Outlook wrappers from forwarded text', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const inner = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org%2Fdocs';
    const outer = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;
    const results = extractSafeLinksFromMessage(`Forwarded message:\n${outer}`);

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({ line: 2, column: 1, decodedUrl: 'https://example.org/docs', depth: 2 });
  });

  it('does not extract non-Outlook links and isolates malformed Outlook wrappers', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const invalid = 'https://nam01.safelinks.protection.outlook.com/?data=missing';
    const unrelated = 'https://example.com/path';
    const results = extractSafeLinksFromMessage(`See ${unrelated} and ${invalid}`);

    expect(results).toHaveLength(1);
    expect(results[0].error).toContain('missing its destination URL');
  });

  it('rejects oversized input and caps extracted URL count without silent truncation', async () => {
    const { extractSafeLinksFromMessage } = await import('./safelink-decoder.service');
    const tooLarge = extractSafeLinksFromMessage('x'.repeat(1_000_001));
    const wrapper = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com';
    const tooMany = extractSafeLinksFromMessage(Array.from({ length: 201 }, () => wrapper).join(' '));

    expect(tooLarge).toHaveLength(1);
    expect(tooLarge[0].error).toContain('maximum size');
    expect(tooMany).toHaveLength(1);
    expect(tooMany[0].error).toContain('maximum of 200');

    const longWrapper = `https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2F${'a'.repeat(8_200)}`;
    const tooLong = extractSafeLinksFromMessage(longWrapper);
    expect(tooLong).toHaveLength(1);
    expect(tooLong[0].error).toContain('maximum length');
  });
});
