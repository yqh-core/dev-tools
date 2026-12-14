import { describe, expect, it, vi } from 'vitest';
import { secureRandomInt } from './secureRandom';

describe('secureRandomInt', () => {
  it('uses Web Crypto and returns a value inside the requested range', () => {
    const getRandomValues = vi.spyOn(globalThis.crypto, 'getRandomValues');

    try {
      const value = secureRandomInt(16);

      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(16);
      expect(getRandomValues).toHaveBeenCalledTimes(1);
    }
    finally {
      getRandomValues.mockRestore();
    }
  });

  it('rejects the biased upper tail before applying modulo', () => {
    const words = [0xFFFF_FFFF, 5];
    const nextWord = vi.fn(() => words.shift() ?? 0);

    expect(secureRandomInt(3, nextWord)).toBe(2);
    expect(nextWord).toHaveBeenCalledTimes(2);
  });

  it('accepts the full unsigned 32-bit range', () => {
    expect(secureRandomInt(0x1_0000_0000, () => 0xFFFF_FFFF)).toBe(0xFFFF_FFFF);
  });

  it('rejects invalid range sizes', () => {
    for (const maxExclusive of [0, -1, 1.5, 0x1_0000_0001]) {
      expect(() => secureRandomInt(maxExclusive, () => 0)).toThrow(RangeError);
    }
  });

  it('rejects values that are not unsigned 32-bit integers', () => {
    for (const value of [-1, 1.5, 0x1_0000_0000]) {
      expect(() => secureRandomInt(10, () => value)).toThrow(RangeError);
    }
  });
});
