/**
 * Detect JSON5 numeric literals that JavaScript Number cannot safely round-trip.
 *
 * JSON.parse / JSON5.parse materialize every number as an IEEE-754 Number. Some
 * large integers and high-precision decimal literals can therefore change when
 * JSON.stringify serializes them. This small lexer skips strings and JSON5
 * comments so digits in text are never mistaken for numeric values.
 */
export class JsonNumberPrecisionError extends Error {
  constructor(token: string) {
    super(
      `Numeric value "${token}" cannot be safely round-tripped by JavaScript Number. The operation was stopped to prevent rounding; store exact identifiers as strings, or use a lossless-decimal workflow for high-precision numeric quantities.`,
    );
    this.name = 'JsonNumberPrecisionError';
  }
}

const NUMBER_TOKEN = /[+-]?(?:0[xX][0-9a-fA-F]+|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
const NON_FINITE_TOKEN = /[+-]?(?:Infinity|NaN)\b/y;

function isValueBoundary(character: string | null): boolean {
  return character === null || character === '{' || character === '[' || character === ':' || character === ',';
}

function skipQuotedString(source: string, start: number): number {
  const quote = source[start];
  let index = start + 1;

  while (index < source.length) {
    if (source[index] === '\\') {
      index += 2;
      continue;
    }
    if (source[index] === quote) {
      return index + 1;
    }
    index++;
  }

  return source.length;
}

function skipTrivia(source: string, start: number): number {
  let index = start;
  while (index < source.length) {
    if (/\s/.test(source[index])) {
      index++;
      continue;
    }
    if (source[index] === '/' && source[index + 1] === '/') {
      index += 2;
      while (index < source.length && source[index] !== '\n' && source[index] !== '\r') {
        index++;
      }
      continue;
    }
    if (source[index] === '/' && source[index + 1] === '*') {
      const end = source.indexOf('*/', index + 2);
      return end < 0 ? source.length : skipTrivia(source, end + 2);
    }
    break;
  }
  return index;
}

/** Normalize an exact decimal token without converting its digits through Number. */
function decimalSignature(token: string): string {
  const sign = token.startsWith('-') ? '-' : '+';
  const unsigned = token.replace(/^[+-]/, '');
  const exponentParts = unsigned.split(/[eE]/);
  const mantissa = exponentParts[0];
  const explicitExponent = exponentParts.length > 1 ? Number(exponentParts[1]) : 0;
  const decimalParts = mantissa.split('.');
  const fractionalDigits = decimalParts[1] ?? '';
  let digits = (decimalParts[0] + fractionalDigits).replace(/^0+/, '');

  if (!digits) {
    return '0';
  }

  let trailingZeroCount = 0;
  while (digits.endsWith('0')) {
    digits = digits.slice(0, -1);
    trailingZeroCount++;
  }

  const exponent = explicitExponent - fractionalDigits.length + trailingZeroCount;
  return `${sign}${digits}e${exponent}`;
}

function isUnsafeNumber(token: string, allowNegativeZero: boolean): boolean {
  const unsigned = token.replace(/^[+-]/, '');

  if (/^0[xX]/.test(unsigned)) {
    try {
      const integer = BigInt(unsigned);
      return (integer === 0n && token.startsWith('-')) || integer > BigInt(Number.MAX_SAFE_INTEGER);
    }
    catch {
      return true;
    }
  }

  const parsed = Number(token);
  if (!Number.isFinite(parsed) || Math.abs(parsed) > Number.MAX_SAFE_INTEGER || (Object.is(parsed, -0) && !allowNegativeZero)) {
    return true;
  }

  const mantissa = token.split(/[eE]/, 1)[0].replace(/^[+-]/, '');
  if (parsed === 0 && /[1-9]/.test(mantissa)) {
    return true;
  }

  // Compare exact decimal values, not approximate binary floating-point values.
  // This catches e.g. 0.10000000000000001 -> 0.1 while allowing 1.2300 -> 1.23.
  return decimalSignature(token) !== decimalSignature(parsed.toString());
}

function findUnsafeToken(source: string, options: JsonNumberPrecisionOptions): void {
  let index = 0;
  let lastSignificant: string | null = null;

  while (index < source.length) {
    const character = source[index];

    if (character === '"' || character === '\'') {
      const end = skipQuotedString(source, index);
      lastSignificant = source[end - 1] ?? character;
      index = end;
      continue;
    }

    if (character === '/' && (source[index + 1] === '/' || source[index + 1] === '*')) {
      index = skipTrivia(source, index);
      continue;
    }

    if (/\s/.test(character)) {
      index++;
      continue;
    }

    if (isValueBoundary(lastSignificant)) {
      NON_FINITE_TOKEN.lastIndex = index;
      const nonFinite = NON_FINITE_TOKEN.exec(source);
      if (nonFinite) {
        const token = nonFinite[0];
        const next = skipTrivia(source, index + token.length);
        // JSON5 permits words such as Infinity as unquoted object property names.
        if (source[next] !== ':' && !options.allowNonFinite) {
          throw new JsonNumberPrecisionError(token);
        }
        lastSignificant = token[token.length - 1];
        index += token.length;
        continue;
      }

      if (/[+\-.0-9]/.test(character)) {
        NUMBER_TOKEN.lastIndex = index;
        const match = NUMBER_TOKEN.exec(source);
        if (match) {
          const token = match[0];
          if (isUnsafeNumber(token, options.allowNegativeZero === true)) {
            throw new JsonNumberPrecisionError(token);
          }
          lastSignificant = token[token.length - 1];
          index += token.length;
          continue;
        }
      }
    }

    lastSignificant = character;
    index++;
  }
}

export interface JsonNumberPrecisionOptions {
  /**
   * Allow JSON5 Infinity / -Infinity / NaN tokens when the target format can
   * represent them (for example TOML's inf / -inf / nan). Unsafe finite
   * integers and precision-changing decimals are still rejected.
   */
  allowNonFinite?: boolean
  /**
   * Preserve JavaScript negative zero when the target format distinguishes it
   * (TOML emits it as -0.0). The default remains strict for JSON workflows.
   */
  allowNegativeZero?: boolean
}

/** Throw before parsing/stringifying when a numeric literal could be changed. */
export function assertSafeJsonNumbers(source: string, options: JsonNumberPrecisionOptions = {}): void {
  findUnsafeToken(source, options);
}

/** Return the precise user-facing precision error, or an empty string. */
export function jsonNumberPrecisionError(source: string, options: JsonNumberPrecisionOptions = {}): string {
  try {
    assertSafeJsonNumbers(source, options);
    return '';
  }
  catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}
