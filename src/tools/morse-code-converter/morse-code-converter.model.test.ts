import { describe, expect, it } from 'vitest';
import { decodeMorse, encodeMorse } from './morse-code-converter.model';

describe('Morse code conversion', () => {
  it('encodes letters, digits and supported punctuation without changing word boundaries', () => {
    expect(encodeMorse('SOS, OK?')).toEqual({
      output: '... --- ... --..-- / --- -.- ..--..',
      error: '',
    });
  });

  it('rejects unsupported Unicode characters instead of silently deleting them', () => {
    expect(encodeMorse('HELLO 世界😀')).toEqual({
      output: '',
      error: 'Unsupported character(s): 世 界 😀. No output was generated.',
    });
  });

  it('decodes letters, digits, punctuation and pipe word separators', () => {
    expect(decodeMorse('... --- ... --..-- | --- -.- ..--..')).toEqual({
      output: 'SOS, OK?',
      error: '',
    });
    expect(decodeMorse('..--- ----- ..--- -....')).toEqual({
      output: '2026',
      error: '',
    });
  });

  it('rejects unsupported punctuation and unknown dot-dash groups with clear errors', () => {
    expect(decodeMorse('... , ---')).toEqual({
      output: '',
      error: 'Morse input may contain only dots, dashes, whitespace, and slash word separators.',
    });
    expect(decodeMorse('... ........ ---')).toEqual({
      output: '',
      error: 'Unknown Morse sequence(s): "........". Check the letter groups before decoding.',
    });
  });

  it('returns an empty result for empty or whitespace-only input', () => {
    expect(encodeMorse('  \n ')).toEqual({ output: '', error: '' });
    expect(decodeMorse('  \n ')).toEqual({ output: '', error: '' });
  });
});
