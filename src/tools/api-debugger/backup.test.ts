import { describe, expect, it } from 'vitest';
import type { CollectionNode } from './collection-tree';
import { type EnvStore, getVariableMetadata, isVariableSecret } from './environments';
import {
  API_STUDIO_BACKUP_FORMAT,
  API_STUDIO_BACKUP_MAX_BYTES,
  API_STUDIO_BACKUP_VERSION,
  createApiStudioBackup,
  parseApiStudioBackup,
  planApiStudioRestore,
  previewApiStudioBackup,
  serializeApiStudioBackup,
} from './backup';

function tree(secret = 'env-secret-value'): CollectionNode {
  return {
    id: 'root',
    name: 'Workspace',
    scripts: { prerequest: `const token = "${secret}";` },
    items: [
      {
        id: 'folder-1',
        name: 'Authentication',
        scripts: { test: `pm.test("token", () => pm.expect("${secret}").to.exist);` },
        items: [
          {
            id: 'request-1',
            name: 'Login',
            request: {
              method: 'POST',
              url: `https://user:password@api.example.test/login?token=${secret}`,
              headers: [
                { name: 'Content-Type', value: 'application/json' },
                { name: 'Authorization', value: 'Bearer header-secret-value' },
                { name: 'X-Workspace-Key', value: secret },
              ],
              body: `{"token":"${secret}"}`,
            },
            assertions: [{ id: 'assert-1', enabled: true, type: 'json', target: '$.token', operator: 'exists', expected: '' }],
            scripts: { test: `pm.test("login", () => pm.expect("${secret}").to.exist);` },
          },
        ],
      },
    ],
  };
}

function treeWithAuth(token = 'request-auth-secret'): CollectionNode {
  const source = tree();
  const folder = source.items[0];
  if (!('items' in folder)) {
    throw new Error('test fixture folder missing');
  }
  const login = folder.items[0];
  if (!('request' in login)) {
    throw new Error('test fixture request missing');
  }
  login.request.auth = { type: 'bearer', token };
  return source;
}

function envs(): EnvStore {
  return {
    active: 'Development',
    envs: {
      Development: { baseUrl: 'https://dev.example.test', token: 'env-secret-value' },
      Production: { baseUrl: 'https://api.example.test', token: 'prod-secret-value' },
    },
    global: { shared: 'global-value', token: 'global-secret-value' },
    collection: { collectionId: 'orders', token: 'collection-secret-value' },
    secrets: ['token'],
  };
}

describe('API Studio portable backup', () => {
  it('creates a versioned portable archive and redacts marked secrets and credential fields by default', () => {
    const backup = createApiStudioBackup(tree(), envs(), { exportedAt: '2026-11-27T00:00:00.000Z' });
    const serialized = serializeApiStudioBackup(backup);
    expect(backup.format).toBe(API_STUDIO_BACKUP_FORMAT);
    expect(backup.version).toBe(API_STUDIO_BACKUP_VERSION);
    expect(backup.exportedAt).toBe('2026-11-27T00:00:00.000Z');
    for (const secret of ['env-secret-value', 'prod-secret-value', 'global-secret-value', 'collection-secret-value', 'header-secret-value']) {
      expect(serialized).not.toContain(secret);
    }
    expect(backup.environments.envs.Development.token).toBe('');
    expect(backup.environments.envs.Production.token).toBe('');
    expect(backup.environments.global?.token).toBe('');
    expect(backup.environments.collection?.token).toBe('');
    expect(backup.environments.secrets).toEqual(['token']);
    const request = backup.collection.items[0];
    expect('items' in request).toBe(true);
    if ('items' in request) {
      const login = request.items[0];
      expect('request' in login).toBe(true);
      if ('request' in login) {
        expect(login.request.url).not.toContain('user:password@');
        expect(login.request.headers.some(header => header.name.toLowerCase() === 'authorization')).toBe(false);
        expect(login.request.body).toContain('[REDACTED]');
      }
    }
    expect(backup.security.secretsIncluded).toBe(false);
    expect(backup.security.removedCredentialHeaders).toBe(1);
    expect(backup.security.removedUrlCredentials).toBe(1);
    expect(backup.security.redactedValues).toBeGreaterThan(0);
  });

  it('supports explicit secret-inclusive export without silently changing source data', () => {
    const original = tree();
    const backup = createApiStudioBackup(original, envs(), { includeSecrets: true });
    const serialized = serializeApiStudioBackup(backup);
    expect(backup.security.secretsIncluded).toBe(true);
    expect(serialized).toContain('env-secret-value');
    expect(serialized).toContain('global-secret-value');
    expect(serialized).toContain('Authorization');
    expect(serialized).toContain('user:password@');
    expect(backup.environments.envs.Development.token).toBe('env-secret-value');
    expect(original.items[0]).toEqual(tree().items[0]);
  });

  it('round-trips the full nested collection, scripts, assertions, and all environment scopes', () => {
    const backup = createApiStudioBackup(tree(), envs(), { includeSecrets: true });
    const parsed = parseApiStudioBackup(serializeApiStudioBackup(backup));
    expect(parsed.collection).toEqual(backup.collection);
    expect(parsed.environments).toEqual(backup.environments);
    expect(parsed.security).toEqual(backup.security);
  });

  it('rejects v4 requests that store child credentials while inheriting', () => {
    const current = createApiStudioBackup(treeWithAuth(), envs(), { includeSecrets: true });
    const archive = { ...current, version: 4 as const };
    const folder = archive.collection.items[0];
    if (!('items' in folder)) {
      throw new Error('folder missing');
    }
    const request = folder.items[0] as { authMode?: string; request: { auth?: unknown } };
    request.authMode = 'inherit';
    request.request.auth = { type: 'bearer', token: 'stale-secret' };
    expect(() => parseApiStudioBackup(JSON.stringify(archive))).toThrow(/cannot store a request auth profile/);
  });

  it('v5 safely retains collection/folder auth profiles while removing literal credentials', () => {
    const source = treeWithAuth();
    source.auth = { type: 'bearer', token: 'root-auth-secret' };
    const folder = source.items[0];
    if (!('items' in folder)) {
      throw new Error('folder missing');
    }
    folder.auth = { type: 'basic', username: 'folder-user', password: 'folder-auth-secret' };

    const safe = createApiStudioBackup(source, envs());
    expect(safe.version).toBe(5);
    expect(safe.collection.auth).toEqual({ type: 'bearer', token: '' });
    const safeFolder = safe.collection.items[0];
    if (!('items' in safeFolder)) {
      throw new Error('safe folder missing');
    }
    expect(safeFolder.auth).toEqual({ type: 'basic', username: '', password: '' });
    const safeJson = serializeApiStudioBackup(safe);
    expect(safeJson).not.toContain('root-auth-secret');
    expect(safeJson).not.toContain('folder-auth-secret');
    expect(safeJson).not.toContain('folder-user');
    const restored = parseApiStudioBackup(safeJson);
    expect(restored.collection.auth).toEqual({ type: 'bearer', token: '' });
    expect((restored.collection.items[0] as CollectionNode).auth).toEqual({ type: 'basic', username: '', password: '' });

    const protectedBackup = createApiStudioBackup(source, envs(), { includeSecrets: true });
    expect(protectedBackup.collection.auth).toEqual({ type: 'bearer', token: 'root-auth-secret' });
    expect((protectedBackup.collection.items[0] as CollectionNode).auth).toEqual({ type: 'basic', username: 'folder-user', password: 'folder-auth-secret' });
  });

  it('rejects malformed, oversized, unknown-version and unknown-field archives', () => {
    expect(() => parseApiStudioBackup('{')).toThrow('valid JSON');
    expect(() => parseApiStudioBackup(' '.repeat(API_STUDIO_BACKUP_MAX_BYTES + 1))).toThrow('too large');
    const backup = createApiStudioBackup(tree(), envs());
    expect(() => parseApiStudioBackup(JSON.stringify({ ...backup, version: 99 }))).toThrow('Unsupported');
    expect(() => parseApiStudioBackup(JSON.stringify({ ...backup, unexpected: true }))).toThrow('Unsupported field');
    expect(() => parseApiStudioBackup(JSON.stringify({ ...backup, collection: { ...backup.collection, mystery: true } }))).toThrow('Unsupported field');
  });

  it('rejects duplicate node IDs and invalid environment references instead of partially restoring', () => {
    const backup = createApiStudioBackup(tree(), envs());
    const duplicate = structuredClone(backup);
    const folder = duplicate.collection.items[0];
    if ('items' in folder) {
      folder.items[0].id = duplicate.collection.id;
    }
    expect(() => parseApiStudioBackup(JSON.stringify(duplicate))).toThrow('Duplicate collection node ID');
    const badEnv = structuredClone(backup);
    badEnv.environments.active = 'Missing';
    expect(() => parseApiStudioBackup(JSON.stringify(badEnv))).toThrow('active environment');
  });

  it('writes v3 auth-aware OpenAPI provenance while continuing to restore v1 and v2 archives', () => {
    const metadata = {
      version: 1 as const,
      fileName: 'users.yaml',
      title: 'Users API',
      openApiVersion: '3.1.0',
      lastSyncedAt: '2026-11-28T12:00:00.000Z',
      specFingerprint: `sha256-${'a'.repeat(64)}`,
      operations: [{
        key: 'operationId:getUser',
        requestId: 'request-1',
        baseNameFingerprint: `sha256-${'b'.repeat(64)}`,
        baseRequestFingerprint: `sha256-${'c'.repeat(64)}`,
      }],
    };
    const source = { ...tree(), openApiSync: metadata };
    const v5 = createApiStudioBackup(source, envs(), { includeSecrets: true });
    expect(v5.version).toBe(5);
    const restoredV5 = parseApiStudioBackup(serializeApiStudioBackup(v5));
    expect(restoredV5.version).toBe(5);
    expect(restoredV5.collection.openApiSync).toEqual(metadata);

    const v4Archive = { ...v5, version: 4 as const };
    const restoredV4 = parseApiStudioBackup(JSON.stringify(v4Archive));
    expect(restoredV4.version).toBe(4);
    expect(restoredV4.collection.openApiSync).toEqual(metadata);

    const v2Archive = { ...v5, version: 2 as const };
    const restoredV2 = parseApiStudioBackup(JSON.stringify(v2Archive));
    expect(restoredV2.version).toBe(2);
    expect(restoredV2.collection.openApiSync).toEqual(metadata);

    const v3Archive = { ...createApiStudioBackup(treeWithAuth(), envs(), { includeSecrets: true }), version: 3 as const };
    const restoredV3 = parseApiStudioBackup(JSON.stringify(v3Archive));
    expect(restoredV3.version).toBe(3);
    const v3Folder = restoredV3.collection.items[0];
    if (!('items' in v3Folder)) {
      throw new Error('v3 folder missing');
    }
    expect((v3Folder.items[0] as { request: { auth?: unknown } }).request.auth).toEqual({ type: 'bearer', token: 'request-auth-secret' });

    const oldArchive = { ...createApiStudioBackup(tree(), envs(), { includeSecrets: true }), version: 1 as const };
    const restoredV1 = parseApiStudioBackup(JSON.stringify(oldArchive));
    expect(restoredV1.version).toBe(1);
    expect(restoredV1.collection.openApiSync).toBeUndefined();

    const invalidLegacy = { ...oldArchive, collection: source };
    expect(() => parseApiStudioBackup(JSON.stringify(invalidLegacy))).toThrow('Unsupported field');
  });

  it('preserves auth mode in safe backups but removes literal credential values', () => {
    const source = treeWithAuth();
    const safe = createApiStudioBackup(source, envs());
    const serialized = serializeApiStudioBackup(safe);
    const folder = safe.collection.items[0];
    if (!('items' in folder)) {
      throw new Error('backup folder missing');
    }
    const login = folder.items[0];
    if (!('request' in login)) {
      throw new Error('backup request missing');
    }
    expect(login.request.auth).toEqual({ type: 'bearer', token: '' });
    expect(serialized).not.toContain('request-auth-secret');

    const protectedBackup = createApiStudioBackup(source, envs(), { includeSecrets: true });
    const protectedFolder = protectedBackup.collection.items[0];
    if (!('items' in protectedFolder)) {
      throw new Error('protected folder missing');
    }
    const protectedLogin = protectedFolder.items[0];
    if (!('request' in protectedLogin)) {
      throw new Error('protected request missing');
    }
    expect(protectedLogin.request.auth).toEqual({ type: 'bearer', token: 'request-auth-secret' });

    const variableBackup = createApiStudioBackup(treeWithAuth('{{API_TOKEN}}'), envs());
    const variableFolder = variableBackup.collection.items[0];
    if (!('items' in variableFolder)) {
      throw new Error('variable folder missing');
    }
    const variableLogin = variableFolder.items[0];
    if (!('request' in variableLogin)) {
      throw new Error('variable request missing');
    }
    expect(variableLogin.request.auth).toEqual({ type: 'bearer', token: '{{API_TOKEN}}' });
  });

  it('rejects auth profiles in legacy v1/v2 archives because those schemas do not include auth', () => {
    const archive = createApiStudioBackup(treeWithAuth(), envs(), { includeSecrets: true });
    expect(() => parseApiStudioBackup(JSON.stringify({ ...archive, version: 2 }))).toThrow('Unsupported field');
    expect(() => parseApiStudioBackup(JSON.stringify({ ...archive, version: 1 }))).toThrow('Unsupported field');
  });

  it('previews conflicts and builds replace or merge plans without mutating current state', () => {
    const currentCollection: CollectionNode = {
      id: 'current-root',
      name: 'Current',
      items: [{
        id: 'request-1',
        name: 'Existing request',
        request: { method: 'GET', url: 'https://old.example.test', headers: [], body: '' },
      }],
    };
    const currentEnv: EnvStore = {
      active: 'Development',
      envs: { Development: { token: 'current-token', currentOnly: 'keep' } },
      global: { shared: 'current-shared' },
      secrets: [],
    };
    const backup = parseApiStudioBackup(serializeApiStudioBackup(createApiStudioBackup(tree(), envs(), { includeSecrets: true })));
    const preview = previewApiStudioBackup(backup, currentCollection, currentEnv);
    expect(preview.existingNodeConflicts).toContain('request-1');
    expect(preview.existingEnvironmentNames).toContain('Development');
    expect(preview.newEnvironmentNames).toContain('Production');
    expect(preview.secretValuesIncluded).toBe(true);

    const merge = planApiStudioRestore(currentCollection, currentEnv, backup, 'merge');
    expect(merge.environments.envs.Development.token).toBe('current-token');
    expect(merge.environments.envs.Development.currentOnly).toBe('keep');
    expect(merge.environments.envs.Production.token).toBe('prod-secret-value');
    expect(merge.environments.global?.shared).toBe('current-shared');
    expect(merge.collection.items.some(item => item.id === 'request-1')).toBe(true);
    expect(currentCollection.name).toBe('Current');
    expect(currentEnv.envs.Development.token).toBe('current-token');

    const replace = planApiStudioRestore(currentCollection, currentEnv, backup, 'replace');
    expect(replace.collection.name).toBe('Workspace');
    expect(replace.environments.envs.Development.token).toBe('env-secret-value');
  });
  it('merge restore preserves v5 variable metadata with the value that wins each conflict', () => {
    const currentEnvironments: EnvStore = {
      active: 'Development',
      envs: {
        Development: {
          token: 'current-token',
          currentLegacy: 'legacy-secret-value',
        },
      },
      global: { shared: 'current-global' },
      secrets: ['currentLegacy'],
      variableMetadata: {
        envs: {
          Development: {
            token: { enabled: false, type: 'any' },
          },
        },
      },
    };
    const incomingEnvironments: EnvStore = {
      active: 'Development',
      envs: {
        Development: {
          token: 'incoming-token',
          importedSecret: 'imported-secret-value',
          disabled: 'disabled-value',
        },
        Production: { productionToken: 'production-secret-value' },
      },
      global: {
        shared: 'incoming-global',
        globalSecret: 'global-secret-value',
      },
      variableMetadata: {
        envs: {
          Development: {
            token: { enabled: true, type: 'secret' },
            importedSecret: { enabled: true, type: 'secret' },
            disabled: { enabled: false, type: 'any' },
          },
          Production: {
            productionToken: { enabled: true, type: 'secret' },
          },
        },
        global: {
          globalSecret: { enabled: true, type: 'secret' },
        },
      },
    };
    const archive = parseApiStudioBackup(serializeApiStudioBackup(
      createApiStudioBackup(tree(), incomingEnvironments, { includeSecrets: true }),
    ));
    const merged = planApiStudioRestore(tree(), currentEnvironments, archive, 'merge').environments;

    expect(merged.envs.Development.token).toBe('current-token');
    expect(getVariableMetadata(merged, 'environment', 'token', 'Development')).toEqual({
      enabled: false,
      type: 'any',
    });
    expect(getVariableMetadata(merged, 'environment', 'importedSecret', 'Development')).toEqual({
      enabled: true,
      type: 'secret',
    });
    expect(getVariableMetadata(merged, 'environment', 'disabled', 'Development')).toEqual({
      enabled: false,
      type: 'any',
    });
    expect(isVariableSecret(merged, 'environment', 'currentLegacy', 'Development')).toBe(true);
    expect(merged.secrets).toBeUndefined();
    expect(isVariableSecret(merged, 'environment', 'productionToken', 'Production')).toBe(true);
    expect(isVariableSecret(merged, 'global', 'globalSecret')).toBe(true);
    expect(merged.global?.shared).toBe('current-global');
  });
});
