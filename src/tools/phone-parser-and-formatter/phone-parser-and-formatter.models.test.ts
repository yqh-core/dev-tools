import { describe, expect, it } from 'vitest';
import { encodePhoneCsvCell } from './phone-parser-and-formatter.models';

describe('phone-parser-and-formatter CSV cell encoding', () => {
  it('quotes cells and escapes embedded double quotes', () => {
    expect(encodePhoneCsvCell('United States')).toBe('"United States"');
    expect(encodePhoneCsvCell('Say "hello"')).toBe('"Say ""hello"""');
  });

  it('preserves values exactly in raw mode', () => {
    expect(encodePhoneCsvCell('+1 650-253-0000', 'raw')).toBe('"+1 650-253-0000"');
    expect(encodePhoneCsvCell('=1+1', 'raw')).toBe('"=1+1"');
  });

  it('prefixes common formula markers in spreadsheet-safe mode', () => {
    for (const value of ['=1+1', '+1 650-253-0000', '-1', '@SUM(A1:A2)', '＝1+1', '＋1', '－1', '＠SUM(A1:A2)']) {
      expect(encodePhoneCsvCell(value, 'spreadsheet-safe')).toBe(`"\t${value}"`);
    }
  });

  it('detects formula markers after leading whitespace or a BOM', () => {
    expect(encodePhoneCsvCell('  =1+1', 'spreadsheet-safe')).toBe('"\t  =1+1"');
    expect(encodePhoneCsvCell('\uFEFF@SUM(A1:A2)', 'spreadsheet-safe')).toBe('"\t\uFEFF@SUM(A1:A2)"');
    expect(encodePhoneCsvCell('\t=1+1', 'spreadsheet-safe')).toBe('"\t\t=1+1"');
  });

  it('prefixes cells that begin with tab, carriage return or line feed', () => {
    for (const value of ['\tplain text', '\rplain text', '\nplain text', ' \tplain text']) {
      expect(encodePhoneCsvCell(value, 'spreadsheet-safe')).toBe(`"\t${value}"`);
    }
  });

  it('leaves ordinary text and numbers unchanged in spreadsheet-safe mode', () => {
    expect(encodePhoneCsvCell('United Kingdom', 'spreadsheet-safe')).toBe('"United Kingdom"');
    expect(encodePhoneCsvCell(200, 'spreadsheet-safe')).toBe('"200"');
  });
});
