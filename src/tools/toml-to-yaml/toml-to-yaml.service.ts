import { parse as parseToml } from 'iarna-toml-esm';
import { stringify as stringifyYaml } from 'yaml';

/** Return a precise input error, including a separate YAML serialization failure. */
export function getTomlToYamlValidationMessage(value: string): string | null {
  if (value.trim() === '') {
    return null;
  }

  let parsed: ReturnType<typeof parseToml>;
  try {
    parsed = parseToml(value);
  }
  catch {
    return 'Provided TOML is not valid.';
  }

  try {
    stringifyYaml(parsed);
  }
  catch {
    return 'This TOML document could not be represented as YAML.';
  }

  return null;
}

/** Convert TOML to YAML while keeping the shared FormatTransformer non-throwing. */
export function convertTomlToYaml(value: string): string {
  if (value.trim() === '' || getTomlToYamlValidationMessage(value)) {
    return '';
  }

  try {
    return stringifyYaml(parseToml(value));
  }
  catch {
    return '';
  }
}
