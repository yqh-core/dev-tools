import { describe, expect, it } from 'vitest';
import { convertTomlToJson, tomlJsonConversionError } from './toml.services';

describe('TOML to JSON conversion fidelity', () => {
  it('preserves TOML signed 64-bit integers exactly in JSON output', () => {
    const output = convertTomlToJson([
      'max = 9223372036854775807',
      'min = -9223372036854775808',
      'id = 9007199254740993',
      '',
    ].join('\n'));
    expect(output).toBe([
      '{',
      '   "max": 9223372036854775807,',
      '   "min": -9223372036854775808,',
      '   "id": 9007199254740993',
      '}',
    ].join('\n'));
  });

  it('preserves large integers in nested tables, arrays and inline tables', () => {
    const output = convertTomlToJson([
      'ids = [9007199254740993, 9223372036854775807]',
      'meta = { account_id = 9007199254740993 }',
      '',
    ].join('\n'));
    expect(output).toContain('"ids": [\n      9007199254740993,\n      9223372036854775807\n   ]');
    expect(output).toContain('"account_id": 9007199254740993');
  });

  it.each([
    'id = 9223372036854775808',
    'id = -9223372036854775809',
    'id = 0x8000000000000000',
  ])('rejects integer literals outside the TOML signed 64-bit range: %s', (source) => {
    expect(() => convertTomlToJson(source)).toThrow(/outside the signed 64-bit range/);
    expect(tomlJsonConversionError(source)).toContain('prevent wraparound');
  });

  it.each(['positive = inf', 'negative = -inf', 'not_a_number = nan'])(
    'rejects TOML non-finite values that JSON cannot represent: %s',
    (source) => {
      expect(() => convertTomlToJson(source)).toThrow(/cannot be represented in JSON/);
      expect(tomlJsonConversionError(source)).toContain('cannot be represented in JSON');
    },
  );

  it('preserves negative zero and date/time values', () => {
    const output = convertTomlToJson([
      'negative_zero = -0.0',
      'created = 2026-12-15T13:18:00Z',
      '',
    ].join('\n'));
    expect(output).toContain('"negative_zero": -0');
    expect(output).toContain('"created": "2026-12-15T13:18:00.000Z"');
  });

  it('treats blank input as empty and leaves TOML syntax validation separate', () => {
    expect(convertTomlToJson('   ')).toBe('');
    expect(tomlJsonConversionError('key = [')).toBe('');
  });
});
