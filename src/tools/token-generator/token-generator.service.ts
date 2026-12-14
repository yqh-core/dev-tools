import { secureRandomInt } from '@/utils/secureRandom';

export const MAX_TOKEN_LENGTH = 512;

const SYMBOL_CHARACTERS = [
  '.', ',', ';', ':', '!', '?', '.', '/', '-', '"',
  String.fromCharCode(39), '#', '{', '(', '[', '-', '|', '\\', '@', ')', ']', '=', '}', '*', '+',
].join('');

export interface TokenCharacterOptions {
  withUppercase?: boolean
  withLowercase?: boolean
  withNumbers?: boolean
  withSymbols?: boolean
}

export function buildTokenAlphabet({
  withUppercase = true,
  withLowercase = true,
  withNumbers = true,
  withSymbols = false,
}: TokenCharacterOptions = {}): string {
  return [
    withUppercase ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '',
    withLowercase ? 'abcdefghijklmnopqrstuvwxyz' : '',
    withNumbers ? '0123456789' : '',
    withSymbols ? SYMBOL_CHARACTERS : '',
  ].join('');
}

/**
 * Generate a token using independent, uniformly sampled characters from Web Crypto.
 * This intentionally fails closed when Web Crypto is unavailable or input is invalid.
 */
export function createToken({
  withUppercase = true,
  withLowercase = true,
  withNumbers = true,
  withSymbols = false,
  length = 64,
  alphabet,
}: TokenCharacterOptions & {
  length?: number
  alphabet?: string
}): string {
  const characters = [...(alphabet ?? buildTokenAlphabet({
    withUppercase,
    withLowercase,
    withNumbers,
    withSymbols,
  }))];

  if (!Number.isSafeInteger(length) || length < 1 || length > MAX_TOKEN_LENGTH || characters.length === 0) {
    return '';
  }

  return Array.from({ length }, () => characters[secureRandomInt(characters.length)]).join('');
}
