import { describe, expect, it } from 'vitest';
import { decodeLink } from '../json-workspace/workspace-link';
import { buildProxyPayload, inspectAuthConfig, inspectRequestReadiness, isRequestAuthConfig, redactAuthQueryUrl, redactAuthSensitiveText, responseToWorkspaceLink, sanitizeForShare, substituteVars } from './engine';

describe('substituteVars', () => {
  it('replaces known variables and lists missing ones', () => {
    const r = substituteVars('https://{{host}}/v1?token={{token}}&x={{host}}', { host: 'api.x.test' });
    expect(r.text).toBe('https://api.x.test/v1?token={{token}}&x=api.x.test');
    expect(r.missing).toEqual(['token']);
  });

  it('leaves text without tokens untouched', () => {
    expect(substituteVars('plain', {}).text).toBe('plain');
  });
});

describe('inspectAuthConfig (passive validation)', () => {
  it('returns validation state without exposing the resolved credential or a proxy payload', () => {
    const result = inspectAuthConfig(
      { type: 'bearer', token: '{{ACCESS_TOKEN}}' },
      [],
      'https://api.example.test/health',
      { ACCESS_TOKEN: 'do-not-return-this-token' },
    );
    expect(result).toEqual({ missing: [] });
    expect(JSON.stringify(result)).not.toContain('do-not-return-this-token');
    expect(result).not.toHaveProperty('payload');
  });
});

describe('sanitizeForShare (credentials never in share links)', () => {
  it('strips auth headers case-insensitively and URL credentials', () => {
    const req = {
      method: 'GET',
      url: 'https://user:pass@api.x.test/v1',
      headers: [
        { name: 'Authorization', value: 'Bearer secret' },
        { name: 'cookie', value: 'sid=1' },
        { name: 'X-API-Key', value: 'k' },
        { name: 'Accept', value: 'application/json' },
      ],
      body: '',
    };
    const s = sanitizeForShare(req);
    expect(s.headers).toEqual([{ name: 'Accept', value: 'application/json' }]);
    expect(s.url).toBe('https://api.x.test/v1');
  });

  it('keeps non-auth headers and valid URLs unchanged', () => {
    const req = { method: 'POST', url: 'https://x.test/', headers: [{ name: 'Content-Type', value: 'application/json' }], body: '{}' };
    expect(sanitizeForShare(req)).toEqual(req);
  });
});

describe('buildProxyPayload', () => {
  it('substitutes across url, headers and body, aggregating missing', () => {
    const r = buildProxyPayload(
      { method: 'POST', url: 'https://{{host}}/login', headers: [{ name: 'Authorization', value: 'Bearer {{token}}' }], body: '{"u":"{{user}}"}' },
      { host: 'api.x.test', user: 'a' },
    );
    expect(r.payload.url).toBe('https://api.x.test/login');
    expect(r.payload.headers[0].value).toBe('Bearer {{token}}');
    expect(r.payload.body).toBe('{"u":"a"}');
    expect(r.missing).toEqual(['token']);
  });
});

describe('request Authorization profiles', () => {
  it('validates only the supported, strictly-shaped profile variants', () => {
    expect(isRequestAuthConfig({ type: 'none' })).toBe(true);
    expect(isRequestAuthConfig({ type: 'bearer', token: '{{API_TOKEN}}' })).toBe(true);
    expect(isRequestAuthConfig({ type: 'basic', username: '', password: '' })).toBe(true);
    expect(isRequestAuthConfig({ type: 'api-key-header', key: 'X-API-Key', value: '' })).toBe(true);
    expect(isRequestAuthConfig({ type: 'bearer', token: 'x', unexpected: true })).toBe(false);
    expect(isRequestAuthConfig({ type: 'api-key-query', key: 'x'.repeat(1025), value: 'v' })).toBe(false);
  });

  it('resolves Bearer variables only into the transient send payload', () => {
    const request = {
      method: 'GET',
      url: 'https://api.example.test/users',
      headers: [],
      body: '',
      auth: { type: 'bearer' as const, token: '{{API_TOKEN}}' },
    };
    const result = buildProxyPayload(request, { API_TOKEN: 'live-secret' });
    expect(result.payload.headers).toEqual([{ name: 'Authorization', value: 'Bearer live-secret' }]);
    expect(Object.keys(result.payload).sort()).toEqual(['body', 'headers', 'method', 'url']);
    expect(request.auth.token).toBe('{{API_TOKEN}}');
    expect(JSON.stringify(sanitizeForShare(request))).not.toContain('live-secret');
    expect('auth' in sanitizeForShare(request)).toBe(false);
  });

  it('encodes Basic credentials as UTF-8 before base64', () => {
    const source = '用户:päss';
    const expected = btoa(Array.from(new TextEncoder().encode(source), byte => String.fromCharCode(byte)).join(''));
    const result = buildProxyPayload({
      method: 'GET',
      url: 'https://api.example.test/',
      headers: [],
      body: '',
      auth: {
        type: 'basic',
        username: '用户',
        password: 'päss',
      },
    }, {});
    expect(result.payload.headers).toEqual([
      {
        name: 'Authorization',
        value: `Basic ${expected}`,
      },
    ]);
  });

  it('does not replace a manual Authorization header without an explicit choice', () => {
    const request = {
      method: 'GET',
      url: 'https://api.example.test/',
      body: '',
      headers: [
        {
          name: 'authorization',
          value: 'Manual value',
        },
      ],
      auth: {
        type: 'bearer' as const,
        token: 'generated-token',
      },
    };
    const pending = buildProxyPayload(request, {});
    expect(pending.collision).toEqual({ target: 'header', name: 'Authorization' });
    expect(pending.payload.headers[0].value).toBe('Manual value');
    const replaced = buildProxyPayload(request, {}, { authCollision: 'replace' });
    expect(replaced.collision).toBeUndefined();
    expect(replaced.payload.headers).toEqual([
      {
        name: 'Authorization',
        value: 'Bearer generated-token',
      },
    ]);
    const kept = buildProxyPayload(request, {}, { authCollision: 'keep-manual' });
    expect(kept.payload.headers).toEqual([
      {
        name: 'authorization',
        value: 'Manual value',
      },
    ]);
    expect(request.headers[0].value).toBe('Manual value');
  });

  it('percent-encodes reserved query-key values once and preserves URL fragments', () => {
    const value = 'a+b &=#%';
    const result = buildProxyPayload({
      method: 'GET',
      url: 'https://api.example.test/items?lang=en#details',
      headers: [],
      body: '',
      auth: {
        type: 'api-key-query',
        key: 'api_key',
        value,
      },
    }, {});
    expect(result.payload.url).toContain('#details');
    const queryText = result.payload.url.split('?')[1].split('#')[0];
    const parsed = new URLSearchParams(queryText);
    expect(parsed.get('api_key')).toBe(value);
    expect(queryText).toContain('api_key=a%2Bb+%26%3D%23%25');
  });

  it('reports query collisions and replaces duplicates only in the effective URL when chosen', () => {
    const request = {
      method: 'GET',
      url: 'https://api.example.test/items?api_key=old&x=1&api_key=older#tab',
      headers: [],
      body: '',
      auth: {
        type: 'api-key-query' as const,
        key: 'api_key',
        value: 'new',
      },
    };
    const pending = buildProxyPayload(request, {});
    expect(pending.collision).toEqual({ target: 'query', name: 'api_key' });
    const replaced = buildProxyPayload(request, {}, { authCollision: 'replace' });
    const [url, fragment] = replaced.payload.url.split('#');
    expect(fragment).toBe('tab');
    const values = [...new URLSearchParams(url.split('?')[1]).getAll('api_key')];
    expect(values).toEqual(['new']);
    expect(url).toContain('x=1');
    expect(request.url).toContain('api_key=old');
  });

  it('fails closed when a selected auth mode has no credential or an invalid header name', () => {
    const missingBearer = buildProxyPayload({
      method: 'GET',
      url: 'https://api.example.test/',
      headers: [],
      body: '',
      auth: {
        type: 'bearer',
        token: '',
      },
    }, {});
    expect(missingBearer.error).toContain('Enter an authentication credential');

    const badHeaderName = buildProxyPayload({
      method: 'GET',
      url: 'https://api.example.test/',
      headers: [],
      body: '',
      auth: {
        type: 'api-key-header',
        key: 'Bad Header Name',
        value: 'secret',
      },
    }, {});
    expect(badHeaderName.error).toContain('valid HTTP field name');
  });

  it('redacts resolved literal and UTF-8 Basic credentials from displayed error text', () => {
    expect(redactAuthSensitiveText('Rejected secret-token', {
      type: 'bearer', token: '{{API_TOKEN}}',
    }, { API_TOKEN: 'secret-token' })).toBe('Rejected [REDACTED]');
    const username = '用户';
    const password = 'päss';
    const encoded = btoa(Array.from(new TextEncoder().encode(`${username}:${password}`), byte => String.fromCharCode(byte)).join(''));
    expect(redactAuthSensitiveText(`Rejected Basic ${encoded}`, {
      type: 'basic', username, password,
    }, {})).toBe('Rejected [REDACTED]');
  });

  it('redacts URL-encoded API-key query values echoed in response text', () => {
    const auth = { type: 'api-key-query' as const, key: 'client_key', value: 'secret+value&safe' };
    const echoed = 'Request failed: client_key=secret%2Bvalue%26safe';
    expect(redactAuthSensitiveText(echoed, auth, {})).toBe('Request failed: client_key=[REDACTED]');
  });

  it('redacts only generated API-key query values from collection progress URLs', () => {
    const url = 'https://api.example.test/items?lang=en&client_key=actual-secret#details';
    expect(redactAuthQueryUrl(url, {
      type: 'api-key-query', key: '{{KEY_NAME}}', value: '{{KEY_VALUE}}',
    }, { KEY_NAME: 'client_key' })).toBe(
      'https://api.example.test/items?lang=en&client_key=[REDACTED]#details',
    );
    expect(redactAuthQueryUrl(url, { type: 'bearer', token: 'secret' }, {})).toBe(url);
    expect(redactAuthQueryUrl(url, { type: 'api-key-query', key: '{{MISSING}}', value: 'x' }, {})).toBe(url);
  });

  it('rejects CR/LF in resolved auth header names and values', () => {
    const result = buildProxyPayload({
      method: 'GET',
      url: 'https://api.example.test/',
      headers: [],
      body: '',
      auth: {
        type: 'api-key-header',
        key: 'X-API-Key',
        value: '{{INJECT}}',
      },
    }, { INJECT: 'safe\r\nInjected: yes' });
    expect(result.error).toContain('CR or LF');
  });
});

describe('response → WS-2 handoff', () => {
  it('produces a restorable deep-link for small bodies', () => {
    const link = responseToWorkspaceLink('{"a":1}', 'https://digdevbox.com');
    expect(link).toContain('#w=');
    const state = decodeLink(new URL(link as string).hash);
    expect(state.nodes[0].op).toBe('format');
    expect(state.nodes[0].input).toBe('{"a":1}');
  });

  it('returns null over the 8KB limit instead of truncating (negative control)', () => {
    expect(responseToWorkspaceLink('x'.repeat(9000), 'https://digdevbox.com')).toBeNull();
  });
});

describe('inspectRequestReadiness (local-only and payload-free)', () => {
  it('reports a blank URL without treating upstream response status as a setup issue', () => {
    expect(inspectRequestReadiness({
      method: 'GET', url: '   ', headers: [], body: '',
    }, {})).toEqual({
      needsAttention: true,
      reasonCodes: ['blank-url'],
      missingVariables: [],
    });
  });

  it('collects unresolved URL, header, body and auth variable names once', () => {
    expect(inspectRequestReadiness({
      method: 'POST',
      url: 'https://{{host}}/users/{{userId}}',
      headers: [
        { name: 'Authorization', value: 'Bearer {{token}}' },
        { name: 'X-Region', value: '{{region}}' },
      ],
      body: '{"owner":"{{userId}}"}',
      auth: { type: 'api-key-query', key: '{{keyName}}', value: '{{keyValue}}' },
    }, { host: 'api.example.test' })).toEqual({
      needsAttention: true,
      reasonCodes: ['missing-variables'],
      missingVariables: ['userId', 'token', 'region', 'keyName', 'keyValue'],
    });
  });

  it('marks empty auth configuration as incomplete and malformed auth as invalid', () => {
    const incomplete = inspectRequestReadiness({
      method: 'GET',
      url: 'https://api.example.test',
      headers: [],
      body: '',
      auth: { type: 'bearer', token: '' },
    }, {});
    expect(incomplete.reasonCodes).toEqual(['auth-incomplete']);

    const invalid = inspectRequestReadiness({
      method: 'GET',
      url: 'https://api.example.test',
      headers: [],
      body: '',
      auth: { type: 'api-key-header', key: 'Bad Header Name', value: 'private-key-value' },
    }, {});
    expect(invalid.reasonCodes).toEqual(['auth-invalid']);

    const missingApiKey = inspectRequestReadiness({
      method: 'GET',
      url: 'https://api.example.test',
      headers: [],
      body: '',
      auth: { type: 'api-key-header', key: '', value: '' },
    }, {});
    expect(missingApiKey.reasonCodes).toEqual(['auth-incomplete']);
  });

  it('reports manual Authorization and API-key query collisions without choosing a resolution', () => {
    const header = inspectRequestReadiness({
      method: 'GET',
      url: 'https://api.example.test',
      headers: [{ name: 'authorization', value: 'manual-secret' }],
      body: '',
      auth: { type: 'bearer', token: 'generated-secret' },
    }, {});
    expect(header.reasonCodes).toEqual(['auth-collision']);

    const query = inspectRequestReadiness({
      method: 'GET',
      url: 'https://api.example.test?client_key=manual',
      headers: [],
      body: '',
      auth: { type: 'api-key-query', key: 'client_key', value: 'generated-secret' },
    }, {});
    expect(query.reasonCodes).toEqual(['auth-collision']);
  });

  it('returns only safe reason metadata and never resolved credentials or a proxy payload', () => {
    const result = inspectRequestReadiness({
      method: 'POST',
      url: 'https://api.example.test/{{path}}',
      headers: [{ name: 'X-Client-Key', value: '{{headerSecret}}' }],
      body: '{"password":"{{bodySecret}}"}',
      auth: { type: 'bearer', token: '{{apiSecret}}' },
    }, {
      path: 'users',
      headerSecret: 'resolved-header-secret',
      bodySecret: 'resolved-body-secret',
      apiSecret: 'resolved-api-secret',
    });
    const serialized = JSON.stringify(result);
    expect(Object.keys(result).sort()).toEqual(['missingVariables', 'needsAttention', 'reasonCodes']);
    expect(result.missingVariables).toEqual([]);
    expect(serialized).not.toContain('resolved-header-secret');
    expect(serialized).not.toContain('resolved-body-secret');
    expect(serialized).not.toContain('resolved-api-secret');
    expect(serialized).not.toContain('payload');
    expect(serialized).not.toContain('{"password"');
  });
});
