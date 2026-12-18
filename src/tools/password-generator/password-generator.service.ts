import { secureRandomInt } from '@/utils/secureRandom';

export interface PasswordCharacterOptions {
  withUppercase?: boolean
  withLowercase?: boolean
  withNumbers?: boolean
  withSymbols?: boolean
  withAmbiguous?: boolean
}

/**
 * Build the character pool from the enabled classes.
 * Ambiguous glyphs (I/l/1/O/0/o) are excluded by default.
 */
export function buildPasswordAlphabet({
  withUppercase = true,
  withLowercase = true,
  withNumbers = true,
  withSymbols = false,
  withAmbiguous = false,
}: PasswordCharacterOptions = {}): string {
  const ambiguous = 'Il1O0o';
  const strip = (set: string) => (withAmbiguous ? set : [...set].filter(c => !ambiguous.includes(c)).join(''));

  const alphabet = [
    withUppercase ? strip('ABCDEFGHIJKLMNOPQRSTUVWXYZ') : '',
    withLowercase ? strip('abcdefghijklmnopqrstuvwxyz') : '',
    withNumbers ? strip('0123456789') : '',
    withSymbols ? strip('.,;:!?./-"\'#{([-|\\@)]=}*+') : '',
  ].join('');

  return [...new Set(alphabet)].join('');
}

export function createPassword({
  withUppercase = true,
  withLowercase = true,
  withNumbers = true,
  withSymbols = false,
  withAmbiguous = false,
  length = 20,
  alphabet,
}: PasswordCharacterOptions & {
  length?: number
  alphabet?: string
}) {
  const allAlphabet = [...new Set(alphabet ?? buildPasswordAlphabet({
    withUppercase,
    withLowercase,
    withNumbers,
    withSymbols,
    withAmbiguous,
  }))];

  if (allAlphabet.length === 0) {
    return '';
  }

  return Array.from({ length }, () => allAlphabet[secureRandomInt(allAlphabet.length)]).join('');
}
