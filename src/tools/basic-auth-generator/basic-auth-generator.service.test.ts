import { Buffer } from 'node:buffer';
import { describe, expect, it } from 'vitest';
import {
  buildBasicAuthExamples,
  decodeBasicAuthHeader,
  hasBasicAuthControlCharacters,
  shouldShowBasicAuthHttpsGuidance,
} from './basic-auth-generator.service';
import { textToBase64 } from '@/utils/base64';

describe('decodeBasicAuthHeader', () => {
  it('decodes a complete Authorization header', () => {
    expect(decodeBasicAuthHeader('Authorization: Basic ZGVtbzpleGFtcGxl'))
      .toEqual({ username: 'demo', password: 'example' });
  });

  it('decodes a Base64 token without the scheme prefix', () => {
    expect(decodeBasicAuthHeader('ZGVtbzpleGFtcGxl'))
      .toEqual({ username: 'demo', password: 'example' });
  });

  it('preserves additional colons in the password', () => {
    expect(decodeBasicAuthHeader(`Basic ${textToBase64('service:pass:word')}`))
      .toEqual({ username: 'service', password: 'pass:word' });
  });

  it('round-trips UTF-8 credentials', () => {
    expect(decodeBasicAuthHeader(`Basic ${textToBase64('münchen:pässword')}`))
      .toEqual({ username: 'münchen', password: 'pässword' });
  });

  it('rejects decoded credentials containing control characters', () => {
    expect(() => decodeBasicAuthHeader(`Basic ${textToBase64('svc:pass\r\nX-Test: injected')}`))
      .toThrow('cannot contain control characters');
  });

  it('detects control characters without rejecting ordinary UTF-8', () => {
    expect(hasBasicAuthControlCharacters('münchen:pässword')).toBe(false);
    expect(hasBasicAuthControlCharacters('svc\u0001admin')).toBe(true);
  });

  it('rejects malformed Base64', () => {
    expect(() => decodeBasicAuthHeader('Authorization: Basic not-base64'))
      .toThrow('valid Basic Authorization header');
  });

  it('rejects decoded values without a colon separator', () => {
    expect(() => decodeBasicAuthHeader(`Basic ${textToBase64('no-separator')}`))
      .toThrow('username/password separator');
  });
});

describe('buildBasicAuthExamples', () => {
  it('builds cURL, Node.js fetch and Python requests examples for a valid URL', () => {
    const examples = buildBasicAuthExamples('https://api.example.com/v1/users?active=true#client-only');

    expect(examples.url).toBe('https://api.example.com/v1/users?active=true');
    expect(examples.curl).toContain('--user "$BASIC_AUTH_USERNAME:$BASIC_AUTH_PASSWORD"');
    expect(examples.curl).toContain('\'https://api.example.com/v1/users?active=true\'');
    expect(examples.nodeFetch).toContain('Buffer.from(credentials, \'utf8\').toString(\'base64\')');
    expect(examples.nodeFetch).toContain('headers: { Authorization: \'Basic \' + token }');
    expect(examples.pythonRequests).toContain('import base64');
    expect(examples.pythonRequests).toContain('charset="UTF-8" (RFC 7617)');
    expect(examples.pythonRequests).toContain('credentials.encode("utf-8")');
    expect(examples.pythonRequests).toContain('base64.b64encode(credentials.encode("utf-8")).decode("ascii")');
    expect(examples.pythonRequests).toContain('headers = {"Authorization": f"Basic {token}"}');
    expect(examples.pythonRequests).toContain('headers=headers');
    expect(examples.pythonRequests).not.toContain('auth=(');
    expect(examples.pythonRequests).toContain('os.environ["BASIC_AUTH_USERNAME"]');
    expect(examples.pythonRequests).toContain('timeout=30');
  });

  it('uses UTF-8 bytes for ASCII and non-Latin-1 credential examples', () => {
    const asciiToken = Buffer.from('demo:example', 'utf8').toString('base64');
    const unicodeToken = Buffer.from('東京:päss🔐', 'utf8').toString('base64');
    const examples = buildBasicAuthExamples('https://api.example.com/v1/users');

    expect(asciiToken).toBe('ZGVtbzpleGFtcGxl');
    expect(unicodeToken).toBe('5p2x5LqsOnDDpHNz8J+UkA==');
    expect(textToBase64('demo:example')).toBe(asciiToken);
    expect(textToBase64('東京:päss🔐')).toBe(unicodeToken);
    expect(examples.pythonRequests).toContain('credentials.encode("utf-8")');
    expect(examples.pythonRequests).not.toContain('auth=(');
  });

  it('safely quotes a URL containing a single quote for a POSIX shell', () => {
    const examples = buildBasicAuthExamples('https://api.example.com/a\'b');
    expect(examples.curl).toContain(String.raw`'https://api.example.com/a'\''b'`);
  });

  it('rejects invalid URLs and non-HTTP schemes', () => {
    expect(() => buildBasicAuthExamples('not a URL')).toThrow('valid absolute HTTP or HTTPS');
    expect(() => buildBasicAuthExamples('javascript:alert(1)')).toThrow('HTTP or HTTPS');
    expect(() => buildBasicAuthExamples('ftp://files.example.com/file')).toThrow('HTTP or HTTPS');
  });

  it('rejects credentials embedded in the request URL', () => {
    expect(() => buildBasicAuthExamples('https://user:secret@example.com/'))
      .toThrow('Do not embed credentials');
  });
});

describe('shouldShowBasicAuthHttpsGuidance', () => {
  it('shows guidance for valid non-loopback HTTP targets', () => {
    expect(shouldShowBasicAuthHttpsGuidance('http://api.example.com/v1/resource')).toBe(true);
    expect(shouldShowBasicAuthHttpsGuidance('http://192.0.2.10/resource')).toBe(true);
  });

  it('does not show guidance for HTTPS targets', () => {
    expect(shouldShowBasicAuthHttpsGuidance('https://api.example.com/v1/resource')).toBe(false);
  });

  it('keeps localhost and localhost subdomains usable without guidance', () => {
    expect(shouldShowBasicAuthHttpsGuidance('http://localhost:8080')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://localhost.:8080')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://api.localhost:8080')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://dev.api.localhost:8080')).toBe(false);
  });

  it('keeps IPv4 and IPv6 loopback targets usable without guidance', () => {
    expect(shouldShowBasicAuthHttpsGuidance('http://127.0.0.1:8080')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://127.255.255.255:8080')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://[::1]:8080')).toBe(false);
  });

  it('does not show guidance for invalid URLs or embedded credentials', () => {
    expect(shouldShowBasicAuthHttpsGuidance('not a URL')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('ftp://api.example.com')).toBe(false);
    expect(shouldShowBasicAuthHttpsGuidance('http://user:secret@api.example.com')).toBe(false);
  });
});
