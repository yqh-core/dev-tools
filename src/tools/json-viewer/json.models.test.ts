import { describe, expect, it } from 'vitest';
import { formatJson, getJsonParseErrorMessage, sortObjectKeys } from './json.models';
import { JsonNumberPrecisionError } from '@/utils/json-number-precision';

describe('json models', () => {
  describe('sortObjectKeys', () => {
    it('the object keys are recursively sorted alphabetically', () => {
      expect(JSON.stringify(sortObjectKeys({ b: 2, a: 1 }))).to.deep.equal(JSON.stringify({ a: 1, b: 2 }));
      // To unsure that this way of testing is working
      expect(JSON.stringify(sortObjectKeys({ b: 2, a: 1 }))).to.not.deep.equal(JSON.stringify({ b: 2, a: 1 }));

      expect(JSON.stringify(sortObjectKeys({ b: 2, a: 1, d: { j: 7, a: [{ z: 9, y: 8 }] }, c: 3 }))).to.deep.equal(
        JSON.stringify({ a: 1, b: 2, c: 3, d: { a: [{ y: 8, z: 9 }], j: 7 } }),
      );
    });
  });
});

describe('formatJson numeric fidelity', () => {
  it('refuses to rewrite an integer outside JavaScript safe precision', () => {
    expect(() => formatJson({ rawJson: '{"accountId":9007199254740993}' }))
      .toThrow(JsonNumberPrecisionError);
  });

  it('formats the exact safe-integer boundaries', () => {
    const formatted = formatJson({ rawJson: '{"max":9007199254740991,"min":-9007199254740991}', sortKeys: false });
    expect(formatted).toContain('"max": 9007199254740991');
    expect(formatted).toContain('"min": -9007199254740991');
  });
});

describe('formatJson JSON5 compatibility and deterministic output', () => {
  it('normalizes JSON5 comments, single quotes, unquoted keys and trailing commas to strict JSON', () => {
    const source = `{
      // comments are accepted by the JSON5 input parser
      unquoted: 'single-quoted value',
      nested: { z: 1, a: 2, },
      values: [3, 1, ],
    }`;

    const formatted = formatJson({ rawJson: source, indentSize: 2 });
    expect(() => JSON.parse(formatted)).not.toThrow();
    expect(formatted).toBe(`{
  "nested": {
    "a": 2,
    "z": 1
  },
  "unquoted": "single-quoted value",
  "values": [
    3,
    1
  ]
}`);
  });

  it('preserves object insertion order and array order when key sorting is disabled', () => {
    const source = '{"z":1,"a":{"y":2,"x":3},"items":[{"b":2,"a":1},3,1]}';
    const formatted = formatJson({ rawJson: source, sortKeys: false, indentSize: 2 });
    const parsed = JSON.parse(formatted);

    expect(Object.keys(parsed)).toEqual(['z', 'a', 'items']);
    expect(Object.keys(parsed.a)).toEqual(['y', 'x']);
    expect(parsed.items).toEqual([{ b: 2, a: 1 }, 3, 1]);
  });

  it('keeps null, empty string, false and zero as distinct JSON values', () => {
    const source = '{"nullValue":null,"emptyValue":"","falseValue":false,"zeroValue":0}';
    const formatted = formatJson({ rawJson: source, sortKeys: false, indentSize: 2 });

    expect(JSON.parse(formatted)).toEqual({
      nullValue: null,
      emptyValue: '',
      falseValue: false,
      zeroValue: 0,
    });
  });
});

describe('JSON5 syntax diagnostics', () => {
  it('reports the parser line and column for malformed multiline input', () => {
    const diagnostic = getJsonParseErrorMessage('{\n  "name": "valid",\n  "broken": }\n}');

    expect(diagnostic).toMatch(/JSON5:/);
    expect(diagnostic).toMatch(/(?:at \\d+:\\d+|line \\d+, column \\d+)/);
    expect(diagnostic).not.toBe('Provided JSON is not valid.');
  });

  it('reports the parser location for malformed single-line input', () => {
    expect(getJsonParseErrorMessage('{"broken":}')).toMatch(/JSON5:.*(?:at \\d+:\\d+|line \\d+, column \\d+)/);
  });
});
