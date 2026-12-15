import { describe, expect, it } from 'vitest';
import { JsonNumberPrecisionError, assertSafeJsonNumbers, jsonNumberPrecisionError } from './json-number-precision';

describe('JSON numeric precision guard', () => {
  it.each([
    '{"accountId":9007199254740992}',
    '{"accountId":9007199254740993}',
    '{"accountId":-9007199254740992}',
    '{"amount":1e20}',
    '{"amount":0x20000000000001}',
    '{"amount":1e-400}',
    '{"amount":-0}',
    '{"amount":-0x0}',
    '{"amount":0.10000000000000001}',
    '{"amount":1.0000000000000001}',
  ])('rejects a numeric literal that cannot be safely round-tripped: %s', (source) => {
    expect(() => assertSafeJsonNumbers(source)).toThrow(JsonNumberPrecisionError);
  });

  it('allows decimal spellings that normalize to the same numeric value', () => {
    expect(() => assertSafeJsonNumbers('{"amount":1.2300,"fraction":0.1,"tiny":1e-7}')).not.toThrow();
  });

  it('allows values at the positive and negative safe-integer boundaries', () => {
    expect(() => assertSafeJsonNumbers('{"max":9007199254740991,"min":-9007199254740991}')).not.toThrow();
  });

  it('does not mistake digits in strings, property names or comments for values', () => {
    expect(() => assertSafeJsonNumbers(`{
      "accountId": "9007199254740993",
      id20261215: 42,
      /* archived value: 9007199254740993 */
      // also ignore 9007199254740993
      "safe": 7
    }`)).not.toThrow();
  });

  it('detects JSON5 numeric forms and non-finite values', () => {
    expect(() => assertSafeJsonNumbers('{ amount: +9007199254740993 }')).toThrow(JsonNumberPrecisionError);
    expect(() => assertSafeJsonNumbers('{ amount: Infinity }')).toThrow(JsonNumberPrecisionError);
    expect(() => assertSafeJsonNumbers('{ amount: NaN }')).toThrow(JsonNumberPrecisionError);
  });

  it('does not treat JSON5 Infinity as a property name as a numeric value', () => {
    expect(() => assertSafeJsonNumbers('{ Infinity: "property name" }')).not.toThrow();
  });

  it('returns a useful message for the UI', () => {
    expect(jsonNumberPrecisionError('{"id":9007199254740993}'))
      .toContain('store exact identifiers as strings');
    expect(jsonNumberPrecisionError('{"id":42}')).toBe('');
  });
  
  it('can allow JSON5 non-finite values for a target format that represents them', () => {
    const source = '{ positive: Infinity, negative: -Infinity, notANumber: NaN }';
    expect(() => assertSafeJsonNumbers(source, { allowNonFinite: true })).not.toThrow();
    expect(jsonNumberPrecisionError(source, { allowNonFinite: true })).toBe('');
  });

  it('continues rejecting lossy finite numbers when non-finite values are allowed', () => {
    expect(() => assertSafeJsonNumbers(
      '{ id: 9007199254740993, amount: 0.10000000000000001 }',
      { allowNonFinite: true },
    )).toThrow(JsonNumberPrecisionError);
  });

  
  it('can allow negative zero when the target format preserves it as a signed float', () => {
    expect(() => assertSafeJsonNumbers(
      '{ integerZero: -0, floatZero: -0.0 }',
      { allowNegativeZero: true },
    )).not.toThrow();
    expect(() => assertSafeJsonNumbers(
      '{ underflow: -1e-400 }',
      { allowNegativeZero: true },
    )).toThrow(JsonNumberPrecisionError);
  });

});
