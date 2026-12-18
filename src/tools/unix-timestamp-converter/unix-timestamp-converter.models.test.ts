import { describe, expect, it, test } from 'vitest';
import { isTimestamp, isUnixTimestamp } from '@/utils/datetime';

describe('unix-timestamp-converter shared datetime predicates', () => {
  describe('isUnixTimestamp', () => {
    test('accepts positive and negative 1-10 digit integer seconds', () => {
      expect(isUnixTimestamp('0')).toBe(true);
      expect(isUnixTimestamp('1')).toBe(true);
      expect(isUnixTimestamp('-1')).toBe(true);
      expect(isUnixTimestamp('1681333824')).toBe(true);
      expect(isUnixTimestamp('-1681333824')).toBe(true);
      expect(isUnixTimestamp('-9999999999')).toBe(true);
    });

    test('rejects values outside the seconds width and non-integers', () => {
      expect(isUnixTimestamp('1681333824000')).toBe(false);
      expect(isUnixTimestamp('-10000000000')).toBe(false);
      expect(isUnixTimestamp('+1')).toBe(false);
      expect(isUnixTimestamp('-1.5')).toBe(false);
      expect(isUnixTimestamp('')).toBe(false);
      expect(isUnixTimestamp('foo')).toBe(false);
      expect(isUnixTimestamp()).toBe(false);
    });
  });

  describe('isTimestamp', () => {
    test('accepts positive and negative 1-13 digit integer milliseconds', () => {
      expect(isTimestamp('0')).toBe(true);
      expect(isTimestamp('1681333824')).toBe(true);
      expect(isTimestamp('1681333824000')).toBe(true);
      expect(isTimestamp('-1')).toBe(true);
      expect(isTimestamp('-1681333824000')).toBe(true);
      expect(isTimestamp('-9999999999999')).toBe(true);
    });

    test('rejects values outside the milliseconds width and non-integers', () => {
      expect(isTimestamp('16813338240000')).toBe(false);
      expect(isTimestamp('-10000000000000')).toBe(false);
      expect(isTimestamp('+1')).toBe(false);
      expect(isTimestamp('-1.5')).toBe(false);
      expect(isTimestamp('')).toBe(false);
      expect(isTimestamp('foo')).toBe(false);
      expect(isTimestamp()).toBe(false);
    });
  });

  it('keeps short negative integers eligible for both units so the caller can apply seconds-first detection', () => {
    expect(isUnixTimestamp('-86400000')).toBe(true);
    expect(isTimestamp('-86400000')).toBe(true);
  });
});
