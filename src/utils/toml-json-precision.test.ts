import { describe, expect, it } from 'vitest';
import { TomlJsonConversionError, assertTomlIntegerRange, stringifyTomlAsJson } from './toml-json-precision';

describe('TOML to JSON integer range', () => {
  it('accepts the inclusive signed 64-bit decimal boundaries', () => {
    expect(() => assertTomlIntegerRange([
      'max = 9223372036854775807',
      'min = -9223372036854775808',
      '',
    ].join('\n'))).not.toThrow();
  });

  it.each([
    'id = 9223372036854775808',
    'id = -9223372036854775809',
    'id = 0x8000000000000000',
    'id = 0o1000000000000000000000',
  ])('rejects TOML integers outside the signed 64-bit range: %s', (source) => {
    expect(() => assertTomlIntegerRange(source)).toThrow(TomlJsonConversionError);
  });

  it('does not inspect digits inside strings, comments, dates, floats, keys or table headers', () => {
    const source = [
      'account_id = "9223372036854775808"',
      '# old id: 9223372036854775808',
      'amount = 0.10000000000000001',
      'created = 2026-12-15T13:18:00Z',
      '9223372036854775808 = "a numeric-looking key"',
      '[9223372036854775808]',
      'value = 42',
      '',
    ].join('\n');
    expect(() => assertTomlIntegerRange(source)).not.toThrow();
  });

  it('checks integers inside arrays and inline tables', () => {
    expect(() => assertTomlIntegerRange('ids = [1, 9223372036854775808]')).toThrow(TomlJsonConversionError);
    expect(() => assertTomlIntegerRange('meta = { id = 9223372036854775808 }')).toThrow(TomlJsonConversionError);
  });

  it('checks values in multiline arrays rather than mistaking them for table headers', () => {
    const source = 'ids = [\n  [1, 2],\n  [9223372036854775808],\n]\n';
    expect(() => assertTomlIntegerRange(source)).toThrow(TomlJsonConversionError);
  });
});

describe('TOML values to exact JSON', () => {
  it('emits BigInt values as exact raw JSON number tokens', () => {
    expect(stringifyTomlAsJson({
      max: 9223372036854775807n,
      min: -9223372036854775808n,
      id: 9007199254740993n,
    }, 2)).toBe([
      '{',
      '  "max": 9223372036854775807,',
      '  "min": -9223372036854775808,',
      '  "id": 9007199254740993',
      '}',
    ].join('\n'));
  });

  it('preserves negative zero as the JSON number token -0', () => {
    expect(stringifyTomlAsJson({ value: -0 }, 2)).toContain('"value": -0');
    expect(Object.is(JSON.parse('-0'), -0)).toBe(true);
  });

  it('converts TOML date/time values to ISO JSON strings', () => {
    const date = new Date('2026-12-15T13:18:00.000Z');
    expect(stringifyTomlAsJson({ created: date }, 2)).toContain('"created": "2026-12-15T13:18:00.000Z"');
  });

  it.each([Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, Number.NaN])('rejects non-finite values instead of writing JSON null', (value) => {
    expect(() => stringifyTomlAsJson({ value })).toThrow(/cannot be represented in JSON/);
  });
});
