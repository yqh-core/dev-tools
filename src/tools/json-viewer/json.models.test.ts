import { describe, expect, it } from 'vitest';
import { formatJson, sortObjectKeys } from './json.models';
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
