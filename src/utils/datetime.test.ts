import { describe, expect, it } from 'vitest';
import { isTimestamp, isUnixTimestamp, isUTCDateString, parseStrictUTCDateString } from './datetime';


describe('signed Unix epoch predicates', () => {
  it('accepts negative and positive whole-second values within the 10-digit bound', () => {
    expect(isUnixTimestamp('0')).toBe(true);
    expect(isUnixTimestamp('-0')).toBe(true);
    expect(isUnixTimestamp('-1')).toBe(true);
    expect(isUnixTimestamp('-1681333824')).toBe(true);
    expect(isUnixTimestamp('-9999999999')).toBe(true);
    expect(isUnixTimestamp('-10000000000')).toBe(false);
  });

  it('accepts negative and positive whole-millisecond values within the 13-digit bound', () => {
    expect(isTimestamp('0')).toBe(true);
    expect(isTimestamp('-0')).toBe(true);
    expect(isTimestamp('-1')).toBe(true);
    expect(isTimestamp('-1681333824000')).toBe(true);
    expect(isTimestamp('-9999999999999')).toBe(true);
    expect(isTimestamp('-10000000000000')).toBe(false);
  });

  it('keeps epoch inputs integer-only and rejects unsupported signs or whitespace', () => {
    for (const value of ['+1', '--1', '-1.0', ' -1', '-1 ', '']) {
      expect(isUnixTimestamp(value)).toBe(false);
      expect(isTimestamp(value)).toBe(false);
    }
    expect(isUnixTimestamp()).toBe(false);
    expect(isTimestamp()).toBe(false);
  });

  it('allows intentionally overlapping short negative seconds / millisecond shapes', () => {
    expect(isUnixTimestamp('-86400000')).toBe(true);
    expect(isTimestamp('-86400000')).toBe(true);
  });
});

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
