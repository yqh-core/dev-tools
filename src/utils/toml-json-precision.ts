const TOML_MIN_INTEGER = -(1n << 63n);
const TOML_MAX_INTEGER = (1n << 63n) - 1n;
const TOML_INTEGER_TOKEN = /[+-]?(?:0[xX][0-9A-Fa-f](?:_?[0-9A-Fa-f])*|0[oO][0-7](?:_?[0-7])*|0[bB][01](?:_?[01])*|0|[1-9](?:_?[0-9])*)/y;

export class TomlJsonConversionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TomlJsonConversionError';
  }
}

function isIntegerStartBoundary(character: string | null): boolean {
  return character === null || /[\s=\[,{]/.test(character);
}

function isIntegerEndBoundary(character: string | null): boolean {
  return character === null || /[\s,#\]}]/.test(character);
}

function skipTomlString(source: string, start: number): number {
  const quote = source[start];
  const delimiter = quote.repeat(3);
  const multiline = source.startsWith(delimiter, start);
  let index = start + (multiline ? 3 : 1);

  while (index < source.length) {
    if (quote === '"' && source[index] === '\\') {
      index += 2;
      continue;
    }
    if (multiline ? source.startsWith(delimiter, index) : source[index] === quote) {
      return index + (multiline ? 3 : 1);
    }
    if (!multiline && (source[index] === '\n' || source[index] === '\r')) {
      return index;
    }
    index++;
  }
  return source.length;
}

function skipTomlLine(source: string, start: number): number {
  const newline = source.indexOf('\n', start);
  return newline < 0 ? source.length : newline + 1;
}

function isTomlTableHeader(source: string, index: number, arrayDepth: number): boolean {
  if (arrayDepth > 0) {
    return false;
  }
  const lineStart = source.lastIndexOf('\n', index - 1) + 1;
  if (source.slice(lineStart, index).trim() !== '') {
    return false;
  }
  const lineEnd = source.indexOf('\n', index);
  const line = source.slice(index, lineEnd < 0 ? source.length : lineEnd).trim();
  return /^\[\[.*\]\](?:\s*#.*)?$/.test(line) || /^\[.*\](?:\s*#.*)?$/.test(line);
}

function parseTomlIntegerToken(token: string): bigint {
  const normalized = token.replace(/_/g, '');
  const negative = normalized.startsWith('-');
  const unsigned = normalized.replace(/^[+-]/, '');
  const magnitude = BigInt(unsigned);
  return negative ? -magnitude : magnitude;
}

/**
 * Validate source integers before parsing: the locked TOML parser stores large
 * integers as BigInt but narrows them to signed 64-bit, so out-of-range tokens
 * must be rejected before they can wrap into a different value.
 */
export function assertTomlIntegerRange(source: string): void {
  let index = 0;
  let arrayDepth = 0;

  while (index < source.length) {
    const character = source[index];

    if (character === '"' || character === "'") {
      index = skipTomlString(source, index);
      continue;
    }
    if (character === '#') {
      index = skipTomlLine(source, index);
      continue;
    }
    if (isTomlTableHeader(source, index, arrayDepth)) {
      index = skipTomlLine(source, index);
      continue;
    }
    if (character === '[') {
      arrayDepth++;
      index++;
      continue;
    }
    if (character === ']') {
      arrayDepth = Math.max(0, arrayDepth - 1);
      index++;
      continue;
    }

    const previous = index === 0 ? null : source[index - 1];
    if (isIntegerStartBoundary(previous)) {
      TOML_INTEGER_TOKEN.lastIndex = index;
      const match = TOML_INTEGER_TOKEN.exec(source);
      if (match) {
        const token = match[0];
        const end = index + token.length;
        const following = source[end] ?? null;
        if (isIntegerEndBoundary(following)) {
          let keyEnd = end;
          while (source[keyEnd] === ' ' || source[keyEnd] === '\t') {
            keyEnd++;
          }
          if (source[keyEnd] !== '=') {
            const integer = parseTomlIntegerToken(token);
            if (integer < TOML_MIN_INTEGER || integer > TOML_MAX_INTEGER) {
              throw new TomlJsonConversionError(
                'TOML integer "' + token + '" is outside the signed 64-bit range (-9223372036854775808 to 9223372036854775807). The value was rejected to prevent wraparound.',
              );
            }
          }
          index = end;
          continue;
        }
      }
    }
    index++;
  }
}

function serializeTomlValue(value: unknown, indentWidth: number, depth: number, ancestors: WeakSet<object>): string {
  if (value === null) {
    return 'null';
  }
  if (typeof value === 'string') {
    return JSON.stringify(value);
  }
  if (typeof value === 'boolean') {
    return value ? 'true' : 'false';
  }
  if (typeof value === 'bigint') {
    return value.toString(10);
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new TomlJsonConversionError(
        'TOML non-finite numeric value "' + String(value) + '" cannot be represented in JSON. Replace it with a finite value before converting.',
      );
    }
    return Object.is(value, -0) ? '-0' : JSON.stringify(value);
  }
  if (value instanceof Date) {
    const isoValue = value.toJSON();
    if (isoValue === null) {
      throw new TomlJsonConversionError('TOML date/time value cannot be represented as a valid JSON string.');
    }
    return JSON.stringify(isoValue);
  }
  if (typeof value !== 'object' || value === undefined) {
    throw new TomlJsonConversionError('TOML value cannot be represented as a JSON value.');
  }
  if (ancestors.has(value)) {
    throw new TomlJsonConversionError('Cyclic TOML values cannot be represented as JSON.');
  }
  ancestors.add(value);

  try {
    const indent = (level: number) => ' '.repeat(indentWidth * level);
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return '[]';
      }
      const items = value.map(item => serializeTomlValue(item, indentWidth, depth + 1, ancestors));
      return indentWidth === 0
        ? '[' + items.join(',') + ']'
        : '[\n' + items.map(item => indent(depth + 1) + item).join(',\n') + '\n' + indent(depth) + ']';
    }

    const object = value as Record<string, unknown>;
    const entries = Object.keys(object).map((key) => {
      const serialized = serializeTomlValue(object[key], indentWidth, depth + 1, ancestors);
      return JSON.stringify(key) + ':' + (indentWidth === 0 ? '' : ' ') + serialized;
    });
    if (entries.length === 0) {
      return '{}';
    }
    return indentWidth === 0
      ? '{' + entries.join(',') + '}'
      : '{\n' + entries.map(entry => indent(depth + 1) + entry).join(',\n') + '\n' + indent(depth) + '}';
  }
  finally {
    ancestors.delete(value);
  }
}

export function stringifyTomlAsJson(value: unknown, indentation = 2): string {
  const indentWidth = Math.max(0, Math.min(10, Math.floor(indentation)));
  return serializeTomlValue(value, indentWidth, 0, new WeakSet<object>());
}
