import { describe, expect, it } from 'vitest';
import { parseYamlToJsonValue, yamlJsonPrecisionError } from './yaml-json-precision';

describe('YAML to JSON numeric fidelity', () => {
  it('keeps integers at both JavaScript safe-integer boundaries exact', () => {
    const value = parseYamlToJsonValue(
      'max: 9007199254740991\nmin: -9007199254740991\nnormal: 42\n',
    );

    expect(value).toEqual({
      max: Number.MAX_SAFE_INTEGER,
      min: Number.MIN_SAFE_INTEGER,
      normal: 42,
    });
    expect(JSON.stringify(value)).toContain('9007199254740991');
    expect(JSON.stringify(value)).toContain('-9007199254740991');
  });

  it.each([
    'id: 9007199254740992\n',
    'id: 9007199254740993\n',
    'id: -9007199254740992\n',
    'id: 9223372036854775807\n',
  ])('refuses an integer that cannot be represented exactly as a JSON number: %s', (source) => {
    expect(() => parseYamlToJsonValue(source)).toThrow(/safe-integer range/);
  });

  it('preserves falsey YAML scalar values', () => {
    expect(parseYamlToJsonValue('0')).toBe(0);
    expect(parseYamlToJsonValue('false')).toBe(false);
  });

  it('keeps a quoted large integer as a string', () => {
    expect(parseYamlToJsonValue('id: "9007199254740993"\n'))
      .toEqual({ id: '9007199254740993' });
  });

  it('preserves merge-key behavior while checking merged values', () => {
    expect(() => parseYamlToJsonValue([
      'defaults: &defaults',
      '  retries: 3',
      '  id: 9007199254740993',
      'service:',
      '  <<: *defaults',
      '  name: api',
      '',
    ].join('\n'))).toThrow(/safe-integer range/);
  });

  it.each(['value: .inf\n', 'value: -.inf\n', 'value: .nan\n'])(
    'refuses non-finite YAML numbers that JSON.stringify would change to null: %s',
    (source) => {
      expect(() => parseYamlToJsonValue(source)).toThrow(/finite JSON number/);
    },
  );

  it('exposes a user-facing precision error but leaves syntax errors to YAML validation', () => {
    expect(yamlJsonPrecisionError('id: 9007199254740993\n'))
      .toContain('Quote the value');
    expect(yamlJsonPrecisionError('items: [valid, yaml\n')).toBe('');
    expect(yamlJsonPrecisionError('id: 9007199254740991\n')).toBe('');
  });
});
