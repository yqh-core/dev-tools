import { parse as parseToml } from 'iarna-toml-esm';
import { isNotThrowing } from '../../utils/boolean';
import { TomlJsonConversionError, assertTomlIntegerRange, stringifyTomlAsJson } from '@/utils/toml-json-precision';

export { convertTomlToJson, isValidToml, tomlJsonConversionError };

function isValidToml(toml: string): boolean {
  return isNotThrowing(() => parseToml(toml));
}

function convertTomlToJson(toml: string, indentation = 3): string {
  if (toml.trim() === '') {
    return '';
  }
  assertTomlIntegerRange(toml);
  return stringifyTomlAsJson(parseToml(toml), indentation);
}

function tomlJsonConversionError(toml: string): string {
  try {
    convertTomlToJson(toml);
    return '';
  }
  catch (error) {
    return error instanceof TomlJsonConversionError ? error.message : '';
  }
}
