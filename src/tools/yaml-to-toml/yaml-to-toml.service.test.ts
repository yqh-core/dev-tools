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
