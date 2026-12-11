import { describe, expect, it } from 'vitest';
import { formatRmbUppercase, type RmbUppercaseLexicon, type RmbUppercaseOptions } from './rmb-uppercase.model';

const lexicon: RmbUppercaseLexicon = {
  digits: ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'],
  units: ['', '拾', '佰', '仟'],
  groups: ['', '万', '亿', '万亿'],
  yuan: '元',
  round: '圆',
  negative: '负',
  prefix: '人民币',
  invalidInput: '请输入合法的数字金额，如 1234.56、107000、0.07',
  integerRange: '整数部分最多支持 16 位数字（万亿级）',
  decimalPrecision: '小数部分最多支持两位（角、分）',
  wholeUnit: '整',
  jiaoUnit: '角',
  fenUnit: '分',
};

function format(value: string, options: RmbUppercaseOptions = {}) {
  return formatRmbUppercase(value, lexicon, options);
}

describe('RMB uppercase formatter', () => {
  it('formats common integer and fen examples', () => {
    expect(format('1234.56').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
    expect(format('107000').text).toBe('壹拾万柒仟元整');
    expect(format('0.07').text).toBe('零元零柒分');
  });

  it('supports the full 16-significant-digit unit table without emitting undefined', () => {
    const result = format('9999999999999999');
    expect(result.error).toBe('');
    expect(result.text).toBe('玖仟玖佰玖拾玖万亿玖仟玖佰玖拾玖亿玖仟玖佰玖拾玖万玖仟玖佰玖拾玖元整');
    expect(result.text).not.toContain('undefined');
  });

  it('keeps zero separators across empty four-digit groups', () => {
    expect(format('1000000000000001').text)
      .toBe('壹仟万亿零壹元整');
    expect(format('100010001').text)
      .toBe('壹亿零壹万零壹元整');
  });

  it('rejects the first unsupported integer length and recovers on a valid value', () => {
    const overflow = format('10000000000000000');
    expect(overflow.text).toBe('');
    expect(overflow.error).toContain('最多支持 16 位数字');
    expect(format('9999999999999999').error).toBe('');
    expect(format('9999999999999999').text).not.toContain('undefined');
  });

  it('counts significant digits after leading-zero normalization', () => {
    expect(format('000000000000000000001234.56').text)
      .toBe('壹仟贰佰叁拾肆元伍角陆分');
  });

  it('rejects more than two fractional digits instead of silently truncating', () => {
    const result = format('12.345');
    expect(result.text).toBe('');
    expect(result.error).toContain('最多支持两位');
    expect(format('12.34').text).toBe('壹拾贰元叁角肆分');
  });

  it('preserves prefix, currency-unit and negative-value options', () => {
    expect(format('-0.07', { withPrefix: true, useYuan: false }).text)
      .toBe('负人民币零圆零柒分');
  });

  it('normalizes grouping separators and supported currency symbols', () => {
    expect(format('￥1,234.56').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
    expect(format(' 1，234.56 ').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
  });

  it('keeps empty and invalid-input states explicit', () => {
    expect(format('')).toEqual({ text: '', error: '' });
    expect(format('12abc')).toEqual({
      text: '', error: lexicon.invalidInput,
    });
  });
});
