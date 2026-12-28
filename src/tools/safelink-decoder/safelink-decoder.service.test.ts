import { describe, expect, it } from 'vitest';
import {
  decodeSafeLinksBatch,
  decodeSafeLinksURL,
  extractSafeLinksFromMessage,
  inspectSafeLinksURL,
} from './safelink-decoder.service';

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
  const wrap = (destination: string) => `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(destination)}`;

  it('extracts multiple links from prose on one line and preserves UTF-16 source positions', () => {
    const first = wrap('https://example.com/one');
    const second = wrap('https://example.org/two');
    const input = `前文 😀 First: ${first}; then ${second}.`;
    const { results, error } = extractSafeLinksFromMessage(input);
    expect(error).toBeNull();
    expect(results).toHaveLength(2);
    expect(results.map(result => result.decodedUrl)).toEqual(['https://example.com/one', 'https://example.org/two']);
    expect(results.map(result => result.line)).toEqual([1, 1]);
    expect(results[0].column).toBe(input.indexOf(first) + 1);
    expect(results[0].sourceStart).toBe(input.indexOf(first));
    expect(results[1].sourceStart).toBe(input.indexOf(second));
    expect(results[0].occurrenceId).not.toBe(results[1].occurrenceId);
  });

  it('treats pasted HTML as inert text and handles ampersand entities inside a candidate', () => {
    const wrapped = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fpath%3Fa%3D1&amp;data=opaque';
    const { results } = extractSafeLinksFromMessage(`<html><body><a href="${wrapped}">link</a><script>not executed</script></body></html>`);
    expect(results).toHaveLength(1);
    expect(results[0].decodedUrl).toBe('https://example.com/path?a=1');
  });

  it('does not treat a suffix-like lookalike hostname as an Outlook candidate', () => {
    const lookalike = 'https://nam01.safelinks.protection.outlook.com.attacker.example/?url=https%3A%2F%2Fexample.com';
    const { results } = extractSafeLinksFromMessage(`Message: ${lookalike}`);
    expect(results).toEqual([]);
  });

  it('trims a normal prose-trailing period after a valid Safe Links URL', () => {
    const wrapped = wrap('https://example.com/path');
    const { results } = extractSafeLinksFromMessage(`Please review ${wrapped}.`);
    expect(results).toHaveLength(1);
    expect(results[0].input).toBe(wrapped);
    expect(results[0].decodedUrl).toBe('https://example.com/path');
  });

  it('surfaces HTTP Outlook wrappers as invalid rather than silently skipping them', () => {
    const httpWrapper = 'http://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com';
    const { results } = extractSafeLinksFromMessage(`Message: ${httpWrapper}`);
    expect(results).toHaveLength(1);
    expect(results[0].error).toBe('Invalid SafeLinks URL provided');
  });

  it('preserves duplicate occurrences and isolates malformed Outlook wrappers', () => {
    const valid = wrap('https://example.com/');
    const invalid = 'https://nam01.safelinks.protection.outlook.com/?data=missing';
    const results = extractSafeLinksFromMessage(`${valid} ${valid} ${invalid}`).results;
    expect(results).toHaveLength(3);
    expect(results[0].decodedUrl).toBe('https://example.com/');
    expect(results[1].decodedUrl).toBe('https://example.com/');
    expect(results[0].occurrenceId).not.toBe(results[1].occurrenceId);
    expect(results[2].error).toContain('missing its destination URL');
  });

  it('rejects oversized messages and excessive candidate counts explicitly', () => {
    expect(extractSafeLinksFromMessage('x'.repeat(100_001)).error).toContain('Message is too large');
    const one = wrap('https://example.com/');
    expect(extractSafeLinksFromMessage(Array(101).fill(one).join('\n')).error).toContain('Too many Outlook Safe Links');
  });

  it('reports an overlong candidate without silently truncating it', () => {
    const wrapped = wrap(`https://example.com/${'a'.repeat(8_200)}`);
    const { results } = extractSafeLinksFromMessage(wrapped);
    expect(results).toHaveLength(1);
    expect(results[0].error).toContain('character limit');
    expect(results[0].decodedUrl).toBeNull();
  });

  it('calculates source positions for LF, CRLF and CR-only messages', () => {
    const first = wrap('https://example.com/first');
    const second = wrap('https://example.org/second');
    const third = wrap('https://example.net/third');
    const input = `Intro\r\nA: ${first}\rB: ${second}\nC: ${third}`;
    const { results } = extractSafeLinksFromMessage(input);

    expect(results.map(result => result.line)).toEqual([2, 3, 4]);
    expect(results.map(result => result.column)).toEqual([4, 4, 4]);
    expect(results.map(result => result.sourceStart)).toEqual([
      input.indexOf(first),
      input.indexOf(second),
      input.indexOf(third),
    ]);
  });

  it('accepts exact configured input, candidate and result-count boundaries', () => {
    expect(extractSafeLinksFromMessage('x'.repeat(100_000)).error).toBeNull();

    const prefix = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2F';
    const exactLengthWrapper = `${prefix}${'a'.repeat(8_192 - prefix.length)}`;
    const exactLengthResult = extractSafeLinksFromMessage(exactLengthWrapper);
    expect(exactLengthResult.results).toHaveLength(1);
    expect(exactLengthResult.results[0].error).toBeNull();

    const one = wrap('https://example.com/');
    expect(extractSafeLinksFromMessage(Array(100).fill(one).join('\n')).results).toHaveLength(100);
  });

  it('preserves balanced parentheses and trims sentence punctuation', () => {
    const destination = 'https://example.com/path_(one)';
    const wrapped = wrap(destination);
    const results = extractSafeLinksFromMessage(`See (${wrapped}).`).results;
    expect(results).toHaveLength(1);
    expect(results[0].decodedUrl).toBe(destination);
  });
});
