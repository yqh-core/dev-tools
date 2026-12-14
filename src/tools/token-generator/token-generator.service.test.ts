import { describe, expect, it, vi } from 'vitest';
import { MAX_TOKEN_LENGTH, buildTokenAlphabet, createToken } from './token-generator.service';

describe('token-generator', () => {
  describe('buildTokenAlphabet', () => {
    it('includes the complete uppercase and lowercase alphabets', () => {
      expect(buildTokenAlphabet({
        withUppercase: true,
        withLowercase: true,
        withNumbers: false,
        withSymbols: false,
      })).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz');
    });

    it('includes only enabled character classes', () => {
      expect(buildTokenAlphabet({
        withLowercase: false,
        withUppercase: false,
        withNumbers: true,
        withSymbols: false,
      })).toBe('0123456789');
    });
  });

  describe('createToken', () => {
    it('returns an empty string when all character classes are disabled', () => {
      const token = createToken({
        withLowercase: false,
        withUppercase: false,
        withNumbers: false,
        withSymbols: false,
        length: 10,
      });

      expect(token).toBe('');
    });

    it('generates a token with the requested length', () => {
      expect(createToken({ length: 5 })).toHaveLength(5);
      expect(createToken({ length: 10 })).toHaveLength(10);
      expect(createToken({ length: 100 })).toHaveLength(100);
      expect(createToken({ length: MAX_TOKEN_LENGTH })).toHaveLength(MAX_TOKEN_LENGTH);
    });

    it('generates uppercase-only, lowercase-only and number-only tokens', () => {
      expect(createToken({
        withLowercase: false,
        withUppercase: true,
        withNumbers: false,
        withSymbols: false,
        length: 128,
      })).toMatch(/^[A-Z]+$/);

      expect(createToken({
        withLowercase: true,
        withUppercase: false,
        withNumbers: false,
        withSymbols: false,
        length: 128,
      })).toMatch(/^[a-z]+$/);

      expect(createToken({
        withLowercase: false,
        withUppercase: false,
        withNumbers: true,
        withSymbols: false,
        length: 128,
      })).toMatch(/^[0-9]+$/);
    });

    it('supports the existing symbol-only character set', () => {
      const options = {
        withLowercase: false,
        withUppercase: false,
        withNumbers: false,
        withSymbols: true,
      };
      const token = createToken({ ...options, length: 128 });
      const allowed = new Set([...buildTokenAlphabet(options)]);

      expect(token).toHaveLength(128);
      expect([...token].every(character => allowed.has(character))).toBe(true);
    });

    it('supports custom Unicode alphabets by code point', () => {
      const token = createToken({ alphabet: 'A😀B', length: 40 });

      expect([...token]).toHaveLength(40);
      expect([...token].every(character => ['A', '😀', 'B'].includes(character))).toBe(true);
    });

    it('fails closed for invalid lengths and empty custom alphabets', () => {
      expect(createToken({ length: 0 })).toBe('');
      expect(createToken({ length: -1 })).toBe('');
      expect(createToken({ length: 1.5 })).toBe('');
      expect(createToken({ length: MAX_TOKEN_LENGTH + 1 })).toBe('');
      expect(createToken({ alphabet: '', length: 10 })).toBe('');
    });

    it('uses Web Crypto rather than Math.random', () => {
      const getRandomValues = vi.spyOn(globalThis.crypto, 'getRandomValues');
      const random = vi.spyOn(Math, 'random');

      try {
        expect(createToken({ alphabet: 'A', length: 12 })).toBe('A'.repeat(12));
        expect(getRandomValues).toHaveBeenCalledTimes(12);
        expect(random).not.toHaveBeenCalled();
      }
      finally {
        getRandomValues.mockRestore();
        random.mockRestore();
      }
    });
  });
});
