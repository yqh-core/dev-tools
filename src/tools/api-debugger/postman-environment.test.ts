import { describe, expect, it } from 'vitest';
import { activeVars, emptyStore, setScopeVar } from './environments';
import {
  exportPostmanEnvironment,
  importPostmanEnvironment,
  parsePostmanEnvironment,
  postmanEnvironmentConflicts,
} from './postman-environment';

function postmanFile(overrides: Record<string, unknown> = {}) {
  return JSON.stringify({
    id: 'environment-id',
    name: 'QA',
    _postman_variable_scope: 'environment',
    _postman_exported_at: '2026-12-03T00:00:00.000Z',
    _postman_exported_using: 'Postman/12',
    values: [
      { key: 'baseUrl', value: 'https://qa.example.test', type: 'default', enabled: true },
      { key: 'token', value: 'postman-secret-value', type: 'secret', enabled: true },
      { key: 'disabledKey', value: 'disabled-value', type: 'any', enabled: false },
    ],
    ...overrides,
  });
}

describe('Postman Environment v2 JSON interoperability', () => {
  it('parses supported variable type, enabled, empty and secret metadata without exposing values in warnings', () => {
    const parsed = parsePostmanEnvironment(postmanFile({
      values: [
        { key: 'token', value: 'postman-secret-value', type: 'secret', enabled: true },
        { key: 'empty', value: '', type: 'default' },
        { key: 'off', value: 'do-not-resolve', type: 'any', enabled: false },
      ],
    }));
    expect(parsed.name).toBe('QA');
    expect(parsed.variables).toEqual([
      { key: 'token', value: 'postman-secret-value', type: 'secret', enabled: true },
      { key: 'empty', value: '', type: 'default', enabled: true },
      { key: 'off', value: 'do-not-resolve', type: 'any', enabled: false },
    ]);
    expect(parsed.warnings).toEqual([]);
  });

  it('fails closed for malformed shape, wrong scope, duplicates and unsupported types', () => {
    expect(() => parsePostmanEnvironment('{')).toThrow('valid JSON');
    expect(() => parsePostmanEnvironment(postmanFile({ _postman_variable_scope: 'globals' }))).toThrow('environment-scope');
    expect(() => parsePostmanEnvironment(postmanFile({
      values: [
        { key: 'duplicate', value: 'one' },
        { key: 'duplicate', value: 'two' },
      ],
    }))).toThrow('duplicate variable key');
    const error = (() => {
      try {
        parsePostmanEnvironment(postmanFile({ values: [{ key: 'token', value: 'postman-secret-value', type: 'vault' }] }));
      }
      catch (caught) {
        return caught instanceof Error ? caught.message : String(caught);
      }
      return '';
    })();
    expect(error).toContain('unsupported variable type');
    expect(error).not.toContain('postman-secret-value');
  });

  it('creates an environment and keeps disabled variables shadowing global values', () => {
    let store = emptyStore();
    store = setScopeVar(store, 'global', 'disabledKey', 'global-fallback-must-not-leak');
    const result = importPostmanEnvironment(store, parsePostmanEnvironment(postmanFile()), { mode: 'create', targetName: 'QA' });
    expect(result.added).toBe(3);
    expect(result.disabled).toBe(1);
    expect(result.secrets).toBe(1);
    expect(result.store.active).toBe('QA');
    expect(activeVars(result.store).baseUrl).toBe('https://qa.example.test');
    expect(activeVars(result.store).disabledKey).toBe('');
    expect(activeVars(result.store).token).toBe('postman-secret-value');
  });

  it('previews existing keys and merges with per-key keep/update decisions', () => {
    let store = emptyStore();
    store = { ...store, envs: { QA: { baseUrl: 'https://current.example.test', keep: 'current' } }, active: 'QA' };
    const parsed = parsePostmanEnvironment(postmanFile({
      values: [
        { key: 'baseUrl', value: 'https://incoming.example.test', type: 'default', enabled: true },
        { key: 'keep', value: 'incoming', type: 'default', enabled: true },
        { key: 'added', value: 'new', type: 'default', enabled: true },
      ],
    }));
    expect(postmanEnvironmentConflicts(store, 'QA', parsed)).toEqual(['baseUrl', 'keep']);
    const result = importPostmanEnvironment(store, parsed, {
      mode: 'merge',
      targetName: 'QA',
      conflicts: { baseUrl: 'incoming', keep: 'keep' },
    });
    expect(result.added).toBe(1);
    expect(result.updated).toBe(1);
    expect(result.kept).toBe(1);
    expect(result.store.envs.QA).toEqual({
      baseUrl: 'https://incoming.example.test',
      keep: 'current',
      added: 'new',
    });
  });

  it('requires an existing target and replaces only after an explicit replace mode', () => {
    const parsed = parsePostmanEnvironment(postmanFile());
    expect(() => importPostmanEnvironment(emptyStore(), parsed, { mode: 'merge', targetName: 'Missing' })).toThrow('no longer exists');
    const store = {
      active: 'QA',
      envs: { QA: { obsolete: 'remove-me', baseUrl: 'https://old.example.test' } },
      global: { stay: 'global' },
    };
    const result = importPostmanEnvironment(store, parsed, { mode: 'replace', targetName: 'QA' });
    expect(result.added).toBe(3);
    expect(result.updated).toBe(0);
    expect(result.store.envs.QA).not.toHaveProperty('obsolete');
    expect(result.store.global).toEqual({ stay: 'global' });
  });

  it('exports safe-by-default Postman JSON and requires explicit secret inclusion', () => {
    const result = importPostmanEnvironment(emptyStore(), parsePostmanEnvironment(postmanFile()), { mode: 'create', targetName: 'QA' });
    const safe = exportPostmanEnvironment(result.store, 'QA', { exportedAt: '2026-12-03T00:00:00.000Z' });
    const safeToken = (safe.values as Record<string, unknown>[]).find(item => item.key === 'token');
    expect(safeToken).toEqual({ key: 'token', value: '', type: 'secret', enabled: true });
    expect(JSON.stringify(safe)).not.toContain('postman-secret-value');
    expect(safe._postman_variable_scope).toBe('environment');
    const full = exportPostmanEnvironment(result.store, 'QA', { includeSecrets: true });
    expect((full.values as Record<string, unknown>[]).find(item => item.key === 'token')?.value).toBe('postman-secret-value');
  });
  it('reports ignored unknown top-level and variable metadata without exposing their values', () => {
    const parsed = parsePostmanEnvironment(postmanFile({
      vendorData: { accessToken: 'never-echo-this-value' },
      values: [{ key: 'token', value: 'never-echo-this-value', vendorHint: 'opaque' }],
    }));
    expect(parsed.warnings).toContain('Additional top-level metadata "vendorData" is not stored by API Studio.');
    expect(parsed.warnings).toContain('Additional metadata "vendorHint" for "token" is not stored by API Studio.');
    expect(parsed.warnings.join(' ')).not.toContain('never-echo-this-value');
  });

});
