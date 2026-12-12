export { convertTextToAsciiBinary, convertAsciiBinaryToText };

function convertTextToAsciiBinary(text: string, { separator = ' ' }: { separator?: string } = {}): string {
  const codes = text.split('').map((char) => {
    const code = char.charCodeAt(0);
    if (code > 0x7F) {
      throw new Error('Only basic ASCII characters (0–127) are supported');
    }
    return code;
  });

  return codes.map(code => code.toString(2).padStart(8, '0')).join(separator);
}

function convertAsciiBinaryToText(binary: string): string {
  // Preserve the established cleanup behavior: strip non-bit separators/noise before alignment checks.
  const cleanBinary = binary.replace(/[^01]/g, '');
  if (cleanBinary.length % 8) {
    throw new Error('Invalid binary string');
  }

  const bytes = cleanBinary.match(/.{8}/g) ?? [];
  const values = bytes.map(byte => Number.parseInt(byte, 2));
  if (values.some(value => value > 0x7F)) {
    throw new Error('Invalid ASCII binary string');
  }

  return values.map(value => String.fromCharCode(value)).join('');
}
