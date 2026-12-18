import { describe, expect, it } from 'vitest';
import { JwtDecodeError, decodeJwt } from './jwt-parser.service';

const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

const claimFidelityToken = [
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  'eyJzdWIiOiIxMjM0NTY3ODkwIiwib3B0aW9uYWwiOm51bGwsImVtcHR5IjoiIiwiYWN0aXZlIjpmYWxzZSwiemVybyI6MCwicHJvZmlsZSI6eyJuYW1lIjoiQWRhIn0sInJvbGVzIjpbImFkbWluIiwicmVhZGVyIl19',
  'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
].join('.');

describe('JWT decode-only contract', () => {
  it('decodes the JOSE Header and Claims Payload and preserves the signature segment unchanged', () => {
    const result = decodeJwt({ jwt: validToken });

    expect(result.header.map(item => item.claim)).toContain('alg');
    expect(result.payload.map(item => item.claim)).toContain('sub');
    expect(result.signatureSegment).toBe('SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
  });

  it('accepts an empty third segment without treating it as a verified signature', () => {
    const [header, payload] = validToken.split('.');
    const result = decodeJwt({ jwt: `${header}.${payload}.` });

    expect(result.signatureSegment).toBe('');
    expect(result.header.map(item => item.claim)).toContain('alg');
  });

  it.each([
    ['', 'empty'],
    ['token', 'segments'],
    ['one.two', 'segments'],
    ['one.two.three.four', 'segments'],
    [` ${validToken}`, 'whitespace'],
    [`${validToken}\n`, 'whitespace'],
    [`${validToken}=`, 'base64url'],
  ] as const)('rejects malformed compact input (%s)', (jwt, code) => {
    try {
      decodeJwt({ jwt });
      throw new Error('Expected decodeJwt to reject the input');
    }
    catch (error) {
      expect(error).toBeInstanceOf(JwtDecodeError);
      expect((error as JwtDecodeError).code).toBe(code);
    }
  });

  it('reports invalid Base64URL JSON as a decode error', () => {
    try {
      decodeJwt({ jwt: 'bm90LWpzb24.eyJzdWIiOiIxMjMifQ.signature' });
      throw new Error('Expected decodeJwt to reject invalid JSON');
    }
    catch (error) {
      expect(error).toBeInstanceOf(JwtDecodeError);
      expect((error as JwtDecodeError).code).toBe('decode');
    }
  });

  it('rejects a JOSE Header that is valid JSON but not an object', () => {
    const [, payload] = validToken.split('.');

    try {
      decodeJwt({ jwt: `W10.${payload}.signature` }); // Base64URL([]).
      throw new Error('Expected decodeJwt to reject an array Header');
    }
    catch (error) {
      expect(error).toBeInstanceOf(JwtDecodeError);
      expect((error as JwtDecodeError).code).toBe('decode');
    }
  });

  it('rejects a Claims Set Payload that is valid JSON but not an object', () => {
    const [header] = validToken.split('.');

    try {
      decodeJwt({ jwt: `${header}.bnVsbA.signature` }); // Base64URL(null).
      throw new Error('Expected decodeJwt to reject a null Payload');
    }
    catch (error) {
      expect(error).toBeInstanceOf(JwtDecodeError);
      expect((error as JwtDecodeError).code).toBe('decode');
    }
  });

  it('preserves null, empty strings, false and zero as distinct claim values', () => {
    const result = decodeJwt({ jwt: claimFidelityToken });
    const claimValue = (claim: string) => result.payload.find(item => item.claim === claim)?.value;

    expect(claimValue('optional')).toBe('null');
    expect(claimValue('empty')).toBe('');
    expect(claimValue('active')).toBe('false');
    expect(claimValue('zero')).toBe('0');
    expect(claimValue('profile')).toContain('"name": "Ada"');
    expect(claimValue('roles')).toContain('"admin"');
    expect(result.signatureSegment).toBe('SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
  });
});
