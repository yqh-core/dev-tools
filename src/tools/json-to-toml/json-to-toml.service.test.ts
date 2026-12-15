import { describe, expect, it } from 'vitest';
import { parse as parseToml } from 'iarna-toml-esm';
import { convertJsonToToml } from './json-to-toml.service';

describe('JSON to TOML numeric fidelity', () => {
  it('preserves values at the JavaScript safe-integer boundary', () => {
    const output = convertJsonToToml('{ max: 9007199254740991, retries: 3 }');
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(String(parsed.max)).toBe('9007199254740991');
    expect(parsed.retries).toBe(3);
  });

  it.each([
    '{ id: 9007199254740992 }',
    '{ id: 9007199254740993 }',
    '{ id: -9007199254740992 }',
    '{ amount: 0.10000000000000001 }',
    '{ amount: 1e-400 }',
  ])('rejects a finite JSON5 number that cannot round-trip exactly: %s', (source) => {
    expect(() => convertJsonToToml(source)).toThrow(/cannot be safely round-tripped/);
  });

  it('keeps quoted large identifiers as strings', () => {
    const output = convertJsonToToml('{ id: "9007199254740993" }');
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(parsed.id).toBe('9007199254740993');
  });

  it('preserves negative zero as a TOML signed float', () => {
    const output = convertJsonToToml('{ integerZero: -0, floatZero: -0.0 }');
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(output).toContain('integerZero = -0.0');
    expect(output).toContain('floatZero = -0.0');
    expect(Object.is(parsed.integerZero, -0)).toBe(true);
    expect(Object.is(parsed.floatZero, -0)).toBe(true);
  });

  it('preserves JSON5 non-finite values supported by TOML', () => {
    const output = convertJsonToToml(
      '{ positive: Infinity, negative: -Infinity, notANumber: NaN }',
    );
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(parsed.positive).toBe(Number.POSITIVE_INFINITY);
    expect(parsed.negative).toBe(Number.NEGATIVE_INFINITY);
    expect(Number.isNaN(parsed.notANumber)).toBe(true);
  });

  it('ignores digits in JSON5 comments and strings', () => {
    const output = convertJsonToToml(`{
      // archived ID 9007199254740993
      id: "9007199254740993",
      value: 42,
    }`);
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(parsed.id).toBe('9007199254740993');
    expect(parsed.value).toBe(42);
  });
});
