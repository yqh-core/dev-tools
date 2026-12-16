import { describe, expect, it } from 'vitest';
import { parse as parseToml } from 'iarna-toml-esm';
import { parse as parseYaml } from 'yaml';
import {
  convertYamlToToml,
  getYamlToTomlValidationMessage,
} from './yaml-to-toml.service';

describe('YAML to TOML conversion', () => {
  it('preserves nested mappings, arrays of tables, Unicode and multiline strings', () => {
    const input = [
      'title: demo',
      'owner:',
      '  name: Ada Lovelace',
      '  city: Zürich',
      'products:',
      '  - name: hammer',
      '    sku: H-1',
      '  - name: nails',
      '    sku: N-2',
      'description: |-',
      '  first line',
      '  second line',
    ].join('\n');

    const output = convertYamlToToml(input);

    expect(output).not.toBe('');
    expect(parseToml(output)).toEqual(parseYaml(input));
  });

  it('preserves large integers exactly through TOML BigInt serialization', () => {
    const input = [
      'account_id: 9007199254740993',
      'max: 9223372036854775807',
      'min: -9223372036854775808',
      'nested:',
      '  ids:',
      '    - 9007199254740995',
      '    - 9223372036854775806',
      '',
    ].join('\n');

    const output = convertYamlToToml(input);
    const parsed = parseToml(output) as Record<string, unknown>;
    const nested = parsed.nested as { ids: bigint[] };

    expect(output).toContain('account_id = 9007199254740993');
    expect(output).toContain('max = 9223372036854775807');
    expect(output).toContain('min = -9223372036854775808');
    expect(parsed.account_id).toBe(9007199254740993n);
    expect(parsed.max).toBe(9223372036854775807n);
    expect(parsed.min).toBe(-9223372036854775808n);
    expect(nested.ids).toEqual([9007199254740995n, 9223372036854775806n]);
  });

  it.each([
    'account_id: 9223372036854775808',
    'account_id: -9223372036854775809',
    'items:\n  - 1\n  - 9223372036854775808',
  ])('rejects YAML integers outside TOML signed 64-bit range: %s', (input) => {
    expect(getYamlToTomlValidationMessage(input)).toContain('signed 64-bit integer range');
    expect(convertYamlToToml(input)).toBe('');
  });

  it('keeps a quoted large identifier as text', () => {
    const output = convertYamlToToml('account_id: "9223372036854775808"');
    const parsed = parseToml(output) as Record<string, unknown>;

    expect(parsed.account_id).toBe('9223372036854775808');
  });

  it('preserves nested mappings, arrays of tables, Unicode and multiline strings', () => {
    const input = [
      'title: demo',
      'owner:',
      '  name: Ada Lovelace',
      '  city: Zürich',
      'products:',
      '  - name: hammer',
      '    sku: H-1',
      '  - name: nails',
      '    sku: N-2',
      'description: |-',
      '  first line',
      '  second line',
    ].join('\n');

    const output = convertYamlToToml(input);

    expect(output).not.toBe('');
    expect(parseToml(output)).toEqual(parseYaml(input));
  });

  it('rejects invalid YAML with a format-specific message', () => {
    expect(getYamlToTomlValidationMessage('title: [broken')).toBe('Provided YAML is not valid.');
    expect(convertYamlToToml('title: [broken')).toBe('');
  });

  it('rejects root scalars and sequences because TOML requires a root table', () => {
    expect(getYamlToTomlValidationMessage('hello')).toContain('TOML requires a top-level mapping');
    expect(getYamlToTomlValidationMessage('- one\n- two')).toContain('TOML requires a top-level mapping');
  });

  it('rejects null values because TOML has no null type', () => {
    expect(getYamlToTomlValidationMessage('service:\n  enabled: null')).toContain('TOML does not support null values');
    expect(getYamlToTomlValidationMessage('items:\n  - one\n  - null')).toContain('TOML does not support null values');
  });

  it('accepts an empty input without showing a validation error', () => {
    expect(getYamlToTomlValidationMessage('  \n')).toBeNull();
    expect(convertYamlToToml('  \n')).toBe('');
  });
});
