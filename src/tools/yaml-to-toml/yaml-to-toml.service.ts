import { stringify as stringifyToml } from 'iarna-toml-esm';
import { parse as parseYaml } from 'yaml';

function isMapping(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object'
    && value !== null
    && !Array.isArray(value)
    && !(value instanceof Date);
}

function containsNull(value: unknown, seen = new WeakSet<object>()): boolean {
  if (value === null) {
    return true;
  }
  if (typeof value !== 'object' || value instanceof Date) {
    return false;
  }
  if (seen.has(value)) {
    // Cyclic YAML aliases are rejected by the TOML serializer below.
    return false;
  }
  seen.add(value);
  const values = Array.isArray(value) ? value : Object.values(value);
  return values.some(item => containsNull(item, seen));
}

/**
 * Return an input-specific message when YAML is invalid or cannot be represented
 * by TOML. TOML documents require a root table and have no null value.
 */
export function getYamlToTomlValidationMessage(value: string): string | null {
  if (value.trim() === '') {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = parseYaml(value);
  }
  catch {
    return 'Provided YAML is not valid.';
  }

  if (!isMapping(parsed)) {
    return 'TOML requires a top-level mapping. Scalar and sequence documents cannot be converted.';
  }

  if (containsNull(parsed)) {
    return 'TOML does not support null values. Replace null values before converting.';
  }

  try {
    const output = [stringifyToml(parsed)].flat().join('\n').trim();
    if (Object.keys(parsed).length > 0 && output === '') {
      return 'This YAML document contains values that cannot be represented in TOML.';
    }
  }
  catch {
    return 'This YAML document contains values that cannot be represented in TOML.';
  }

  return null;
}

/** Convert only representable documents; invalid input stays blank with visible feedback. */
export function convertYamlToToml(value: string): string {
  if (value.trim() === '' || getYamlToTomlValidationMessage(value)) {
    return '';
  }

  try {
    return [stringifyToml(parseYaml(value))].flat().join('\n').trim();
  }
  catch {
    return '';
  }
}
