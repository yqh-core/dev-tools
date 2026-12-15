import { parse as parseToml, stringify as stringifyToml } from 'iarna-toml-esm';
import JSON5 from 'json5';
import { assertSafeJsonNumbers } from '@/utils/json-number-precision';

export { convertJsonToToml };

/**
 * Convert JSON5 to TOML without silently rounding values through JavaScript Number.
 *
 * TOML supports inf / -inf / nan and distinguishes negative zero as -0.0, so
 * these JSON5 values remain allowed here.
 * Finite integers outside the safe Number range and precision-changing decimal
 * tokens must be quoted / represented as strings or handled by a lossless format.
 */
function convertJsonToToml(source: string): string {
  assertSafeJsonNumbers(source, { allowNonFinite: true, allowNegativeZero: true });
  const value = JSON5.parse(source);
  return [stringifyToml(value)].flat().join('\n').trim();
}
