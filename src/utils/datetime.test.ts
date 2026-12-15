import { describe, expect, it } from 'vitest';
import { isUTCDateString, parseStrictUTCDateString } from './datetime';

describe('strict UTC date parsing', () => {
  it('accepts canonical RFC 7231 dates whose weekday and calendar date agree', () => {
    const value = 'Sun, 06 Nov 1994 08:49:37 GMT';
    const date = parseStrictUTCDateString(value);

    expect(isUTCDateString(value)).toBe(true);
    expect(date.toISOString()).toBe('1994-11-06T08:49:37.000Z');
  });

  it('rejects a mismatched weekday instead of letting Date ignore it', () => {
    const value = 'Mon, 06 Nov 1994 08:49:37 GMT';
    const date = parseStrictUTCDateString(value);

    expect(isUTCDateString(value)).toBe(false);
    expect(Number.isNaN(date.getTime())).toBe(true);
  });

  it('rejects impossible calendar dates instead of accepting native Date rollover', () => {
    const value = 'Mon, 31 Feb 2025 08:49:37 GMT';
    const date = parseStrictUTCDateString(value);

    expect(isUTCDateString(value)).toBe(false);
    expect(Number.isNaN(date.getTime())).toBe(true);
  });
});
