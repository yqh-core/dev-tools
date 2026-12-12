import { describe, expect, it } from 'vitest';
import { convertAsciiBinaryToText, convertTextToAsciiBinary } from './text-to-binary.models';

describe('text-to-binary', () => {
  describe('convertTextToAsciiBinary', () => {
    it('converts ASCII text to eight-bit groups', () => {
      expect(convertTextToAsciiBinary('A')).toBe('01000001');
      expect(convertTextToAsciiBinary('hello')).toBe('01101000 01100101 01101100 01101100 01101111');
      expect(convertTextToAsciiBinary('')).toBe('');
    });

    it('encodes the basic ASCII boundary values as exactly eight bits', () => {
      expect(convertTextToAsciiBinary(String.fromCharCode(0, 127))).toBe('00000000 01111111');
    });

    it('rejects non-ASCII input rather than emitting wider groups', () => {
      expect(() => convertTextToAsciiBinary('é')).toThrow('Only basic ASCII characters');
      expect(() => convertTextToAsciiBinary('世界')).toThrow('Only basic ASCII characters');
      expect(() => convertTextToAsciiBinary('😀')).toThrow('Only basic ASCII characters');
    });

    it('supports a custom separator', () => {
      expect(convertTextToAsciiBinary('hello', { separator: '' })).toBe('0110100001100101011011000110110001101111');
    });
  });

  describe('convertAsciiBinaryToText', () => {
    it('decodes complete ASCII octets', () => {
      expect(convertAsciiBinaryToText('01101000 01100101 01101100 01101100 01101111')).toBe('hello');
      expect(convertAsciiBinaryToText('01000001')).toBe('A');
    });

    it('preserves the established cleanup behavior for separators and noise', () => {
      expect(convertAsciiBinaryToText('  01000 001garbage')).toBe('A');
    });

    it('rejects complete bytes outside the basic ASCII range', () => {
      expect(() => convertAsciiBinaryToText('10000000')).toThrow('Invalid ASCII binary string');
      expect(() => convertAsciiBinaryToText('11111111')).toThrow('Invalid ASCII binary string');
    });

    it('rejects a result that does not contain complete octets', () => {
      expect(() => convertAsciiBinaryToText('010000011')).toThrow('Invalid binary string');
      expect(() => convertAsciiBinaryToText('1')).toThrow('Invalid binary string');
    });
  });
});
