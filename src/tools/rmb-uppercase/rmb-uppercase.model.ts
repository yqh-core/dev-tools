export interface RmbUppercaseOptions {
  withPrefix?: boolean
  useYuan?: boolean
}

export interface RmbUppercaseLexicon {
  digits: readonly string[]
  units: readonly string[]
  groups: readonly string[]
  yuan: string
  round: string
  negative: string
  prefix: string
  invalidInput: string
  integerRange: string
  decimalPrecision: string
  wholeUnit: string
  jiaoUnit: string
  fenUnit: string
}

export interface RmbUppercaseResult {
  text: string
  error: string
}

function groupToCn(group: string, lexicon: RmbUppercaseLexicon): string {
  let output = '';
  let pendingZero = false;
  for (let index = 0; index < group.length; index++) {
    const digit = Number(group[index]);
    if (digit === 0) {
      pendingZero = true;
      continue;
    }
    if (pendingZero && output !== '') {
      output += lexicon.digits[0];
    }
    pendingZero = false;
    output += lexicon.digits[digit] + lexicon.units[group.length - 1 - index];
  }
  return output;
}

function intToCn(raw: string, lexicon: RmbUppercaseLexicon): string {
  if (/^0*$/.test(raw)) {
    return lexicon.digits[0];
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
    const converted = groupToCn(group, lexicon);
    const unit = lexicon.groups[groups.length - 1 - index];
    if (converted === '') {
      output += lexicon.digits[0];
      continue;
    }
    if (index > 0 && group[0] === '0' && !output.endsWith(lexicon.digits[0])) {
      output += lexicon.digits[0];
    }
    output += converted + unit;
  }
  return output
    .replace(new RegExp(`${lexicon.digits[0]}{2,}`, 'g'), lexicon.digits[0])
    .replace(new RegExp(`${lexicon.digits[0]}+$`), '');
}

/** Format RMB amounts without overflowing the supported large-unit table or truncating sub-fen precision. */
export function formatRmbUppercase(
  value: string,
  lexicon: RmbUppercaseLexicon,
  options: RmbUppercaseOptions = {},
): RmbUppercaseResult {
  const raw = value.trim().replace(/[,，\s￥¥]/g, '');
  if (!raw) {
    return { text: '', error: '' };
  }
  if (!/^-?\d+(\.\d+)?$/.test(raw)) {
    return { text: '', error: lexicon.invalidInput };
  }

  const negative = raw.startsWith('-');
  const absolute = raw.replace('-', '');
  const [integerPart, decimalRaw = ''] = absolute.split('.');
  const significantInteger = integerPart.replace(/^0+/, '') || '0';
  if (significantInteger.length > 16) {
    return { text: '', error: lexicon.integerRange };
  }
  if (decimalRaw.length > 2) {
    return { text: '', error: lexicon.decimalPrecision };
  }

  const decimal = `${decimalRaw}00`.slice(0, 2);
  const jiao = Number(decimal[0]);
  const fen = Number(decimal[1]);
  const currencyUnit = options.useYuan === false ? lexicon.round : lexicon.yuan;
  const zero = lexicon.digits[0];

  let tail = '';
  if (jiao === 0 && fen === 0) {
    tail = `${currencyUnit}${lexicon.wholeUnit}`;
  }
  else if (jiao > 0 && fen === 0) {
    tail = `${currencyUnit}${lexicon.digits[jiao]}${lexicon.jiaoUnit}`;
  }
  else if (jiao === 0 && fen > 0) {
    tail = `${currencyUnit}${zero}${lexicon.digits[fen]}${lexicon.fenUnit}`;
  }
  else {
    tail = `${currencyUnit}${lexicon.digits[jiao]}${lexicon.jiaoUnit}${lexicon.digits[fen]}${lexicon.fenUnit}`;
  }

  const head = `${intToCn(integerPart, lexicon)}${tail}`;
  return {
    text: `${negative ? lexicon.negative : ''}${options.withPrefix ? lexicon.prefix : ''}${head}`,
    error: '',
  };
}
