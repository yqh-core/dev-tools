import { parse as parseYaml } from 'yaml';

const MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);
const MIN_SAFE_INTEGER = BigInt(Number.MIN_SAFE_INTEGER);

export class YamlJsonPrecisionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'YamlJsonPrecisionError';
  }
}

/**
 * Normalize YAML values before JSON serialization without silently rounding
 * integers or mapping non-finite YAML numbers to JSON null.
 *
 * The YAML parser normally returns JavaScript Number values for integers.
 * intAsBigInt lets us check the exact integer first, then convert only values
 * inside JavaScript's safe-integer range back to Number for JSON output.
 */
function normalizeYamlJsonValues(value: unknown, visited = new WeakSet<object>()): unknown {
  if (typeof value === 'bigint') {
    if (value < MIN_SAFE_INTEGER || value > MAX_SAFE_INTEGER) {
      throw new YamlJsonPrecisionError(
        `YAML integer "${value.toString()}" is outside JavaScript's safe-integer range and cannot be preserved as a JSON number. Quote the value to preserve its exact digits as a JSON string.`,
      );
    }
    return Number(value);
  }

  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new YamlJsonPrecisionError(
        `YAML numeric value "${String(value)}" is not a finite JSON number. Use a finite value or quote the value as a string.`,
      );
    }
    if (Object.is(value, -0)) {
      throw new YamlJsonPrecisionError(
        'YAML numeric value "-0" cannot preserve its sign when serialized as JSON. Quote the value if the negative-zero distinction matters.',
      );
    }
    return value;
  }

  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (visited.has(value)) {
    return value;
  }
  visited.add(value);

  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index++) {
      value[index] = normalizeYamlJsonValues(value[index], visited);
    }
    return value;
  }

  // YAML's default JavaScript mapping mode returns plain objects. Keep Date
  // instances intact because JSON.stringify already serializes them as strings.
  if (!(value instanceof Date)) {
    for (const key of Object.keys(value)) {
      Object.defineProperty(value, key, {
        configurable: true,
        enumerable: true,
        writable: true,
        value: normalizeYamlJsonValues((value as Record<string, unknown>)[key], visited),
      });
    }
  }

  return value;
}

/** Parse YAML for JSON output, refusing integer and number values JSON cannot preserve. */
export function parseYamlToJsonValue(source: string): unknown {
  const parsed = parseYaml(source, { merge: true, intAsBigInt: true });
  return normalizeYamlJsonValues(parsed);
}

/** Return a precision/representation error only; ordinary YAML syntax errors remain the syntax validator's job. */
export function yamlJsonPrecisionError(source: string): string {
  try {
    parseYamlToJsonValue(source);
    return '';
  }
  catch (error) {
    return error instanceof YamlJsonPrecisionError ? error.message : '';
  }
}
