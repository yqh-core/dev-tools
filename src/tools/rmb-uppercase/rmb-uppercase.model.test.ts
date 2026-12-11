import { describe, expect, it } from 'vitest';
import { formatRmbUppercase } from './rmb-uppercase.model';

describe('RMB uppercase formatter', () => {
  it('formats common integer and fen examples', () => {
    expect(formatRmbUppercase('1234.56').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
    expect(formatRmbUppercase('107000').text).toBe('壹拾万柒仟元整');
    expect(formatRmbUppercase('0.07').text).toBe('零元零柒分');
  });

  it('supports the full 16-significant-digit unit table without emitting undefined', () => {
    const result = formatRmbUppercase('9999999999999999');
    expect(result.error).toBe('');
    expect(result.text).toBe('玖仟玖佰玖拾玖万亿玖仟玖佰玖拾玖亿玖仟玖佰玖拾玖万玖仟玖佰玖拾玖元整');
    expect(result.text).not.toContain('undefined');
  });

  it('keeps zero separators across empty four-digit groups', () => {
    expect(formatRmbUppercase('1000000000000001').text)
      .toBe('壹仟万亿零壹元整');
    expect(formatRmbUppercase('100010001').text)
      .toBe('壹亿零壹万零壹元整');
  });

  it('rejects the first unsupported integer length and recovers on a valid value', () => {
    const overflow = formatRmbUppercase('10000000000000000');
    expect(overflow.text).toBe('');
    expect(overflow.error).toContain('最多支持 16 位数字');
    expect(formatRmbUppercase('9999999999999999').error).toBe('');
    expect(formatRmbUppercase('9999999999999999').text).not.toContain('undefined');
  });

  it('counts significant digits after leading-zero normalization', () => {
    expect(formatRmbUppercase('000000000000000000001234.56').text)
      .toBe('壹仟贰佰叁拾肆元伍角陆分');
  });

  it('rejects more than two fractional digits instead of silently truncating', () => {
    const result = formatRmbUppercase('12.345');
    expect(result.text).toBe('');
    expect(result.error).toContain('最多支持两位');
    expect(formatRmbUppercase('12.34').text).toBe('壹拾贰元叁角肆分');
  });

  it('preserves prefix, currency-unit and negative-value options', () => {
    expect(formatRmbUppercase('-0.07', { withPrefix: true, useYuan: false }).text)
      .toBe('负人民币零圆零柒分');
  });

  it('normalizes grouping separators and supported currency symbols', () => {
    expect(formatRmbUppercase('￥1,234.56').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
    expect(formatRmbUppercase(' 1，234.56 ').text).toBe('壹仟贰佰叁拾肆元伍角陆分');
  });

  it('keeps empty and invalid-input states explicit', () => {
    expect(formatRmbUppercase('')).toEqual({ text: '', error: '' });
    expect(formatRmbUppercase('12abc')).toEqual({
      text: '',
      error: '请输入合法的数字金额，如 1234.56、107000、0.07',
    });
  });
});
