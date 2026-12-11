const DIGITS = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
const UNITS = ['', '拾', '佰', '仟'];
const GROUPS = ['', '万', '亿', '万亿'];

function groupToCn(group: string): string {
  let output = '';
  let pendingZero = false;
  for (let index = 0; index < group.length; index++) {
    const digit = Number(group[index]);
    if (digit === 0) {
      pendingZero = true;
      continue;
    }
    if (pendingZero && output !== '') {
      output += '零';
    }
    pendingZero = false;
    output += DIGITS[digit] + UNITS[group.length - 1 - index];
  }
  return output;
}

function intToCn(raw: string): string {
  if (/^0*$/.test(raw)) {
    return '零';
  }
  const normalized = raw.replace(/^0+/, '');
  const groups: string[] = [];
  let rest = normalized;
  while (rest.length > 0) {
    groups.unshift(rest.slice(-4));
    rest = rest.slice(0, -4);
  }

  let output = '';
  for (let index = 0; index < groups.length; index++) {
    const group = groups[index];
    const converted = groupToCn(group);
    const unit = GROUPS[groups.length - 1 - index];
    if (converted === '') {
      output += '零';
      continue;
    }
    if (index > 0 && group[0] === '0' && !output.endsWith('零')) {
      output += '零';
    }
    output += converted + unit;
  }
  return output.replace(/零{2,}/g, '零').replace(/零+$/, '');
}

export interface RmbUppercaseOptions {
  withPrefix?: boolean,
  useYuan?: boolean,
}

export interface RmbUppercaseResult {
  text: string,
  error: string,
}

/** Format RMB amounts without overflowing the supported large-unit table or truncating sub-fen precision. */
export function formatRmbUppercase(
  value: string,
  options: RmbUppercaseOptions = {},
): RmbUppercaseResult {
  const raw = value.trim().replace(/[,，\s￥¥]/g, '');
  if (!raw) {
    return { text: '', error: '' };
  }
  if (!/^-?\d+(\.\d+)?$/.test(raw)) {
    return { text: '', error: '请输入合法的数字金额，如 1234.56、107000、0.07' };
  }

  const negative = raw.startsWith('-');
  const absolute = raw.replace('-', '');
  const [integerPart, decimalRaw = ''] = absolute.split('.');
  const significantInteger = integerPart.replace(/^0+/, '') || '0';
  if (significantInteger.length > 16) {
    return { text: '', error: '整数部分最多支持 16 位数字（万亿级）' };
  }
  if (decimalRaw.length > 2) {
    return { text: '', error: '小数部分最多支持两位（角、分）' };
  }

  const decimal = `${decimalRaw}00`.slice(0, 2);
  const jiao = Number(decimal[0]);
  const fen = Number(decimal[1]);
  const currencyUnit = options.useYuan === false ? '圆' : '元';

  let tail = '';
  if (jiao === 0 && fen === 0) {
    tail = `${currencyUnit}整`;
  }
  else if (jiao > 0 && fen === 0) {
    tail = `${currencyUnit}${DIGITS[jiao]}角`;
  }
  else if (jiao === 0 && fen > 0) {
    tail = `${currencyUnit}零${DIGITS[fen]}分`;
  }
  else {
    tail = `${currencyUnit}${DIGITS[jiao]}角${DIGITS[fen]}分`;
  }

  const head = `${intToCn(integerPart)}${tail}`;
  return {
    text: `${negative ? '负' : ''}${options.withPrefix ? '人民币' : ''}${head}`,
    error: '',
  };
}
