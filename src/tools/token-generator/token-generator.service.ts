const UINT32_RANGE = 0x1_0000_0000;
const MAX_RANDOM_VALUES_PER_BATCH = 16_384;

export function createToken({
  withUppercase = true,
  withLowercase = true,
  withNumbers = true,
  withSymbols = false,
  length = 64,
  alphabet,
}: {
  withUppercase?: boolean
  withLowercase?: boolean
  withNumbers?: boolean
  withSymbols?: boolean
  length?: number
  alphabet?: string
}) {
  if (!Number.isSafeInteger(length) || length < 0) {
    throw new RangeError('Token length must be a non-negative integer.');
  }

  const configuredAlphabet = alphabet ?? [
    withUppercase ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '',
    withLowercase ? 'abcdefghijklmnopqrstuvwxyz' : '',
    withNumbers ? '0123456789' : '',
    withSymbols ? '.,;:!?./-"\'#{([-|\\@)]=}*+' : '',
  ].join('');
  const characters = Array.from(new Set(configuredAlphabet));

  if (length === 0 || characters.length === 0) {
    return '';
  }

  if (characters.length > UINT32_RANGE) {
    throw new RangeError('Token alphabet is too large.');
  }

  const cryptoProvider = globalThis.crypto;
  if (!cryptoProvider?.getRandomValues) {
    throw new Error('Secure random generation is unavailable in this browser.');
  }

  // Rejection sampling avoids modulo bias when mapping 32-bit random values
  // to the configured character set.
  const acceptedUpperBound = Math.floor(UINT32_RANGE / characters.length) * characters.length;
  const token: string[] = [];

  while (token.length < length) {
    const remaining = length - token.length;
    const batchSize = Math.min(
      MAX_RANDOM_VALUES_PER_BATCH,
      Math.max(32, Math.ceil(remaining * 1.25)),
    );
    const randomValues = cryptoProvider.getRandomValues(new Uint32Array(batchSize));

    for (const value of randomValues) {
      if (value >= acceptedUpperBound) {
        continue;
      }

      token.push(characters[value % characters.length]);
      if (token.length === length) {
        break;
      }
    }
  }

  return token.join('');
}
