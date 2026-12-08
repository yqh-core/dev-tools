import { describe, expect, it } from 'vitest';
import { parse as parseToml } from 'iarna-toml-esm';
import { parse as parseYaml } from 'yaml';
import {
  convertTomlToYaml,
  getTomlToYamlValidationMessage,
} from './toml-to-yaml.service';

describe('TOML to YAML conversion', () => {
  it('preserves dotted tables, arrays of tables, Unicode and multiline strings', () => {
    const input = [
      'title = "demo"',
      'owner = "Ada Lovelace"',
      'city = "Zürich"',
      'description = """',
      'first line',
      'second line',
      '"""',
      '',
      '[tool.pytest.ini_options]',
      'addopts = "-ra"',
      '',
      '[[products]]',
      'name = "hammer"',
      'sku = "H-1"',
      '',
      '[[products]]',
      'name = "nails"',
      'sku = "N-2"',
    ].join('\n');

    const output = convertTomlToYaml(input);

    expect(output).not.toBe('');
    expect(parseYaml(output)).toEqual(parseToml(input));
  });

  it('drops TOML comments without changing the parsed data', () => {
    const input = '# source note\n[server]\nport = 8080 # inline note';
    const output = convertTomlToYaml(input);

    expect(output).not.toContain('source note');
    expect(output).not.toContain('inline note');
    expect(parseYaml(output)).toEqual(parseToml(input));
  });

  it('rejects malformed TOML with a format-specific message', () => {
    expect(getTomlToYamlValidationMessage('title = [')).toBe('Provided TOML is not valid.');
    expect(convertTomlToYaml('title = [')).toBe('');
  });

  it('accepts an empty input without showing a validation error', () => {
    expect(getTomlToYamlValidationMessage('  \n')).toBeNull();
    expect(convertTomlToYaml('  \n')).toBe('');
  });
});
