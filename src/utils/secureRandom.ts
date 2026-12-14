const UINT32_RANGE = 0x1_0000_0000;

function getRandomUint32(): number {
  const value = new Uint32Array(1);
  globalThis.crypto.getRandomValues(value);
  return value[0];
}

/**
 * Return a cryptographically secure integer in [0, maxExclusive).
 * Rejection sampling avoids the modulo bias produced by a direct modulo operation.
 * The optional word source is a deterministic test seam; production uses Web Crypto.
 */
export function secureRandomInt(
  maxExclusive: number,
  getRandomWord: () => number = getRandomUint32,
): number {
  if (!Number.isSafeInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > UINT32_RANGE) {
    throw new RangeError('maxExclusive must be an integer between 1 and 2^32.');
  }

  const acceptanceLimit = UINT32_RANGE - (UINT32_RANGE % maxExclusive);
  let candidate: number;

  do {
    candidate = getRandomWord();
    if (!Number.isInteger(candidate) || candidate < 0 || candidate >= UINT32_RANGE) {
      throw new RangeError('The random source must return an unsigned 32-bit integer.');
    }
  } while (candidate >= acceptanceLimit);

  return candidate % maxExclusive;
}
