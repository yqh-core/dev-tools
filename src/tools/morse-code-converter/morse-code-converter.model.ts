export interface MorseConversionResult {
  output: string
  error: string
}

const MORSE: Record<string, string> = {
  'A': '.-',
  'B': '-...',
  'C': '-.-.',
  'D': '-..',
  'E': '.',
  'F': '..-.',
  'G': '--.',
  'H': '....',
  'I': '..',
  'J': '.---',
  'K': '-.-',
  'L': '.-..',
  'M': '--',
  'N': '-.',
  'O': '---',
  'P': '.--.',
  'Q': '--.-',
  'R': '.-.',
  'S': '...',
  'T': '-',
  'U': '..-',
  'V': '...-',
  'W': '.--',
  'X': '-..-',
  'Y': '-.--',
  'Z': '--..',
  '0': '-----',
  '1': '.----',
  '2': '..---',
  '3': '...--',
  '4': '....-',
  '5': '.....',
  '6': '-....',
  '7': '--...',
  '8': '---..',
  '9': '----.',
  '.': '.-.-.-',
  ',': '--..--',
  '?': '..--..',
  '\'': '.----.',
  '!': '-.-.--',
  '/': '-..-.',
  '(': '-.--.',
  ')': '-.--.-',
  '&': '.-...',
  ':': '---...',
  ';': '-.-.-.',
  '=': '-...-',
  '+': '.-.-.',
  '-': '-....-',
  '_': '..--.-',
  '"': '.-..-.',
  '$': '...-..-',
  '@': '.--.-.',
};

const REVERSE_MORSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([character, code]) => [code, character]),
);

const EMPTY_RESULT: MorseConversionResult = { output: '', error: '' };
const hasOwn = (record: Record<string, string>, key: string) => Object.prototype.hasOwnProperty.call(record, key);

export function encodeMorse(raw: string): MorseConversionResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return EMPTY_RESULT;
  }

  // Do not silently drop CJK, emoji, or any other character absent from the map.
  const unsupported = [...new Set(
    [...trimmed].filter(character => !/\s/u.test(character) && !hasOwn(MORSE, character.toUpperCase())),
  )];

  if (unsupported.length > 0) {
    return {
      output: '',
      error: `Unsupported character(s): ${unsupported.join(' ')}. No output was generated.`,
    };
  }

  const output = trimmed
    .split(/\s+/u)
    .map(word => [...word].map(character => MORSE[character.toUpperCase()]).join(' '))
    .join(' / ');

  return { output, error: '' };
}

export function decodeMorse(raw: string): MorseConversionResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return EMPTY_RESULT;
  }

  // Accept the pipe separators used by some Morse references as word breaks.
  const cleaned = trimmed.replace(/[|｜]/g, '/');
  if (!/^[.\-\s/]+$/u.test(cleaned)) {
    return {
      output: '',
      error: 'Morse input may contain only dots, dashes, whitespace, and slash word separators.',
    };
  }

  const words = cleaned.split('/');
  const codes = words.flatMap(word => word.trim().split(/\s+/u).filter(Boolean));
  const unknown = [...new Set(codes.filter(code => !hasOwn(REVERSE_MORSE, code)))];

  if (unknown.length > 0) {
    return {
      output: '',
      error: `Unknown Morse sequence(s): "${unknown.join('", "')}". Check the letter groups before decoding.`,
    };
  }

  return {
    output: words
      .map(word => word.trim().split(/\s+/u).filter(Boolean).map(code => REVERSE_MORSE[code]).join(''))
      .join(' '),
    error: '',
  };
}
