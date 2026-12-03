import type { Assertion } from './assertions';
import {
  type CollectionNode,
  type RequestNode,
  type TreeNode,
  isFolderNode,
  mergeImportedTree,
  parseCollectionTree,
  parseOpenApiSyncMetadata,
} from './collection-tree';
import { type ApiRequestState, type RequestAuthConfig, isRequestAuthConfig, sanitizeForShare } from './engine';
import { type EnvStore, collectSecretValues, getVariableMetadata, isVariableSecret, setVariableMetadata } from './environments';

export const API_STUDIO_BACKUP_FORMAT = 'digdevbox-api-studio-backup';
export const API_STUDIO_BACKUP_VERSION = 5;
export const API_STUDIO_BACKUP_MAX_BYTES = 10 * 1024 * 1024;
export const API_STUDIO_BACKUP_REDACTED = '[REDACTED]';

export interface ApiStudioBackupSecurity {
  secretsIncluded: boolean
  omittedSecretVariables: string[]
  redactedValues: number
  removedCredentialHeaders: number
  removedUrlCredentials: number
  notes: string[]
}

interface ApiStudioBackupBase {
  format: typeof API_STUDIO_BACKUP_FORMAT
  exportedAt: string
  collection: CollectionNode
  environments: EnvStore
  security: ApiStudioBackupSecurity
}

export interface ApiStudioBackupV1 extends ApiStudioBackupBase {
  version: 1
}

export interface ApiStudioBackupV2 extends ApiStudioBackupBase {
  version: 2
}

export interface ApiStudioBackupV3 extends ApiStudioBackupBase {
  version: 3
}

export interface ApiStudioBackupV4 extends ApiStudioBackupBase {
  version: 4
}

export interface ApiStudioBackupV5 extends ApiStudioBackupBase {
  version: 5
}

/** v5 adds per-variable enabled/type metadata; v1-v4 remain restorable. */
export type ApiStudioBackupArchive = ApiStudioBackupV1 | ApiStudioBackupV2 | ApiStudioBackupV3 | ApiStudioBackupV4 | ApiStudioBackupV5;
type BackupVersion = 1 | 2 | 3 | 4 | 5;

export type BackupRestoreStrategy = 'replace' | 'merge';

function isVariableReference(value: string): boolean {
  return /^\s*\{\{\s*[A-Za-z_][A-Za-z0-9_.-]*\s*\}\}\s*$/.test(value);
}

function authCredentialValues(auth: RequestAuthConfig): string[] {
  if (auth.type === 'bearer') {
    return [auth.token];
  }
  if (auth.type === 'basic') {
    return [auth.username, auth.password];
  }
  if (auth.type === 'api-key-header' || auth.type === 'api-key-query') {
    return [auth.value];
  }
  return [];
}

/** Preserve the selected mode and non-secret field names without exporting literal credentials. */
function redactAuthProfileForBackup(auth: RequestAuthConfig): RequestAuthConfig {
  if (auth.type === 'none') {
    return { type: 'none' };
  }
  if (auth.type === 'bearer') {
    return { type: 'bearer', token: isVariableReference(auth.token) ? auth.token : '' };
  }
  if (auth.type === 'basic') {
    return {
      type: 'basic',
      username: isVariableReference(auth.username) ? auth.username : '',
      password: isVariableReference(auth.password) ? auth.password : '',
    };
  }
  return { type: auth.type, key: auth.key, value: isVariableReference(auth.value) ? auth.value : '' };
}

export interface ApiStudioBackupPreview {
  requestCount: number
  folderCount: number
  collectionName: string
  environmentNames: string[]
  secretValuesIncluded: boolean
  omittedSecretVariables: string[]
  existingNodeConflicts: string[]
  newEnvironmentNames: string[]
  existingEnvironmentNames: string[]
  notes: string[]
}

export interface ApiStudioRestoreState {
  collection: CollectionNode
  environments: EnvStore
  addedRequests: number
  replacedNodes: number
  addedEnvironments: number
  preservedEnvironmentValues: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function assertOnlyKeys(value: Record<string, unknown>, allowed: string[], where: string): void {
  const unknown = Object.keys(value).filter(key => !allowed.includes(key));
  if (unknown.length) {
    throw new TypeError(`Unsupported field(s) in ${where}: ${unknown.join(', ')}.`);
  }
}

function assertStringMap(value: unknown, where: string): asserts value is Record<string, string> {
  if (!isRecord(value) || Object.values(value).some(item => typeof item !== 'string')) {
    throw new TypeError(`${where} must be an object containing only string values.`);
  }
}

function validateScripts(value: unknown, where: string): void {
  if (value === undefined) {
    return;
  }
  if (!isRecord(value)) {
    throw new TypeError(`${where} must be an object.`);
  }
  assertOnlyKeys(value, ['prerequest', 'test'], where);
  if (Object.values(value).some(item => typeof item !== 'string')) {
    throw new TypeError(`${where} fields must be strings.`);
  }
}

function validateAssertion(value: unknown, where: string): void {
  if (!isRecord(value)) {
    throw new TypeError(`${where} must be an object.`);
  }
  assertOnlyKeys(value, ['id', 'enabled', 'type', 'target', 'operator', 'expected'], where);
  if (
    typeof value.id !== 'string'
    || typeof value.enabled !== 'boolean'
    || !['status', 'json', 'header', 'time'].includes(String(value.type))
    || typeof value.target !== 'string'
    || typeof value.operator !== 'string'
    || typeof value.expected !== 'string'
  ) {
    throw new TypeError(`${where} has an invalid assertion shape.`);
  }
}

function validateRequest(value: unknown, where: string, backupVersion: BackupVersion): void {
  if (!isRecord(value)) {
    throw new TypeError(`${where} must be an object.`);
  }
  assertOnlyKeys(value, backupVersion >= 3 ? ['method', 'url', 'headers', 'body', 'auth'] : ['method', 'url', 'headers', 'body'], where);
  if (
    typeof value.method !== 'string'
    || typeof value.url !== 'string'
    || typeof value.body !== 'string'
    || !Array.isArray(value.headers)
  ) {
    throw new TypeError(`${where} has an invalid request shape.`);
  }
  if (value.auth !== undefined && (backupVersion < 3 || !isRequestAuthConfig(value.auth))) {
    throw new TypeError(`${where}.auth has an invalid or unsupported request auth profile.`);
  }
  value.headers.forEach((header, index) => {
    if (!isRecord(header)) {
      throw new TypeError(`${where}.headers[${index}] must be an object.`);
    }
    assertOnlyKeys(header, ['name', 'value'], `${where}.headers[${index}]`);
    if (typeof header.name !== 'string' || typeof header.value !== 'string') {
      throw new TypeError(`${where}.headers[${index}] has an invalid header shape.`);
    }
  });
}

function validateTreeNode(value: unknown, ids: Set<string>, where: string, allowOpenApiSync = false, backupVersion: BackupVersion = 2): void {
  if (!isRecord(value) || typeof value.id !== 'string' || !value.id.trim() || typeof value.name !== 'string') {
    throw new TypeError(`${where} has an invalid node identity.`);
  }
  if (ids.has(value.id)) {
    throw new TypeError(`Duplicate collection node ID "${value.id}".`);
  }
  ids.add(value.id);
  validateScripts(value.scripts, `${where}.scripts`);

  if ('items' in value) {
    const allowedFolderKeys = ['id', 'name', 'items', 'scripts'];
    if (allowOpenApiSync) {
      allowedFolderKeys.push('openApiSync');
    }
    if (backupVersion >= 4) {
      allowedFolderKeys.push('auth', 'authBlocked');
    }
    assertOnlyKeys(value, allowedFolderKeys, where);
    if (backupVersion >= 4) {
      if (value.auth !== undefined && !isRequestAuthConfig(value.auth)) {
        throw new TypeError(`${where}.auth has an invalid parent auth profile.`);
      }
      if (value.authBlocked !== undefined && (typeof value.authBlocked !== 'string' || !value.authBlocked.trim() || value.authBlocked.length > 512)) {
        throw new TypeError(`${where}.authBlocked has an invalid shape.`);
      }
      if (value.auth !== undefined && value.authBlocked !== undefined) {
        throw new TypeError(`${where} cannot include both auth and authBlocked.`);
      }
    }
    if (allowOpenApiSync && value.openApiSync !== undefined && !parseOpenApiSyncMetadata(value.openApiSync)) {
      throw new TypeError(`${where}.openApiSync has an invalid shape.`);
    }
    if (!Array.isArray(value.items)) {
      throw new TypeError(`${where}.items must be an array.`);
    }
    value.items.forEach((item, index) => validateTreeNode(item, ids, `${where}.items[${index}]`, false, backupVersion));
    return;
  }

  const allowedRequestKeys = ['id', 'name', 'request', 'assertions', 'scripts'];
  if (backupVersion >= 4) {
    allowedRequestKeys.push('authMode', 'authBlocked');
  }
  assertOnlyKeys(value, allowedRequestKeys, where);
  if (backupVersion >= 4) {
    if (value.authMode !== undefined && value.authMode !== 'inherit' && value.authMode !== 'override') {
      throw new TypeError(`${where}.authMode is invalid.`);
    }
    if (value.authBlocked !== undefined && (typeof value.authBlocked !== 'string' || !value.authBlocked.trim() || value.authBlocked.length > 512)) {
      throw new TypeError(`${where}.authBlocked has an invalid shape.`);
    }
    if ((value.authBlocked !== undefined || value.authMode === 'inherit') && isRecord(value.request) && value.request.auth !== undefined) {
      throw new TypeError(`${where} cannot store a request auth profile while inheriting or blocking authentication.`);
    }
  }
  validateRequest(value.request, `${where}.request`, backupVersion);
  if (value.assertions !== undefined) {
    if (!Array.isArray(value.assertions)) {
      throw new TypeError(`${where}.assertions must be an array.`);
    }
    value.assertions.forEach((assertion, index) => validateAssertion(assertion, `${where}.assertions[${index}]`));
  }
}

function validateCollection(value: unknown, backupVersion: BackupVersion): CollectionNode {
  if (!isRecord(value) || !Array.isArray(value.items) || typeof value.id !== 'string' || typeof value.name !== 'string') {
    throw new TypeError('The backup does not contain a valid collection tree.');
  }
  const ids = new Set<string>();
  validateTreeNode(value, ids, 'collection', backupVersion >= 2, backupVersion);
  const parsed = parseCollectionTree(value);
  if (!parsed) {
    throw new TypeError('The backup collection tree could not be parsed.');
  }
  return parsed;
}

function validateEnvironments(value: unknown, backupVersion: BackupVersion): EnvStore {
  if (!isRecord(value)) {
    throw new TypeError('The backup environments field must be an object.');
  }
  if (backupVersion < 5 && 'variableMetadata' in value) {
    throw new TypeError('Environment variable metadata requires backup version 5.');
  }
  assertOnlyKeys(value, backupVersion >= 5
    ? ['active', 'envs', 'global', 'collection', 'secrets', 'variableMetadata']
    : ['active', 'envs', 'global', 'collection', 'secrets'], 'environments');
  if (typeof value.active !== 'string' || !isRecord(value.envs)) {
    throw new TypeError('The backup environments field has an invalid shape.');
  }
  for (const [name, vars] of Object.entries(value.envs)) {
    assertStringMap(vars, `environments.envs["${name}"]`);
  }
  if (!Object.prototype.hasOwnProperty.call(value.envs, value.active)) {
    throw new TypeError('The active environment is missing from the environment list.');
  }
  if (value.global !== undefined) {
    assertStringMap(value.global, 'environments.global');
  }
  if (value.collection !== undefined) {
    assertStringMap(value.collection, 'environments.collection');
  }
  if (value.secrets !== undefined && (
    !Array.isArray(value.secrets)
    || value.secrets.some(name => typeof name !== 'string')
    || new Set(value.secrets).size !== value.secrets.length
  )) {
    throw new TypeError('environments.secrets must be a unique array of variable names.');
  }
  if (value.variableMetadata !== undefined) {
    if (backupVersion < 5 || !isRecord(value.variableMetadata)) {
      throw new TypeError('Environment variable metadata requires backup version 5.');
    }
    assertOnlyKeys(value.variableMetadata, ['envs', 'global', 'collection'], 'environments.variableMetadata');
    const validateMetadataMap = (raw: unknown, where: string, values: Record<string, string>) => {
      if (!isRecord(raw)) {
        throw new TypeError(`${where} must be an object.`);
      }
      for (const [name, metadata] of Object.entries(raw)) {
        if (!Object.prototype.hasOwnProperty.call(values, name) || !isRecord(metadata)) {
          throw new TypeError(`${where}["${name}"] does not match a stored variable.`);
        }
        assertOnlyKeys(metadata, ['enabled', 'type'], `${where}["${name}"]`);
        if (typeof metadata.enabled !== 'boolean' || !['default', 'secret', 'any'].includes(String(metadata.type))) {
          throw new TypeError(`${where}["${name}"] has an invalid enabled/type value.`);
        }
      }
    };
    const metadata = value.variableMetadata;
    if (metadata.envs !== undefined) {
      if (!isRecord(metadata.envs)) {
        throw new TypeError('environments.variableMetadata.envs must be an object.');
      }
      for (const [environment, map] of Object.entries(metadata.envs)) {
        if (!Object.prototype.hasOwnProperty.call(value.envs, environment)) {
          throw new TypeError(`Metadata refers to missing environment "${environment}".`);
        }
        validateMetadataMap(map, `environments.variableMetadata.envs["${environment}"]`, value.envs[environment] as Record<string, string>);
      }
    }
    if (metadata.global !== undefined) {
      validateMetadataMap(metadata.global, 'environments.variableMetadata.global', (value.global as Record<string, string> | undefined) ?? {});
    }
    if (metadata.collection !== undefined) {
      validateMetadataMap(metadata.collection, 'environments.variableMetadata.collection', (value.collection as Record<string, string> | undefined) ?? {});
    }
  }
  return JSON.parse(JSON.stringify(value)) as EnvStore;
}

function urlHasCredentials(raw: string): boolean {
  try {
    const url = new URL(raw);
    return !!url.username || !!url.password;
  }
  catch {
    return false;
  }
}

function redactText(input: string, secrets: string[]): { value: string; redacted: number } {
  let value = input;
  let redacted = 0;
  for (const secret of secrets) {
    if (!secret) {
      continue;
    }
    const occurrences = value.split(secret).length - 1;
    if (occurrences) {
      value = value.split(secret).join(API_STUDIO_BACKUP_REDACTED);
      redacted += occurrences;
    }
  }
  return { value, redacted };
}

function redactArbitraryStrings<T>(value: T, secrets: string[]): { value: T; redacted: number } {
  if (typeof value === 'string') {
    const result = redactText(value, secrets);
    return { value: result.value as T, redacted: result.redacted };
  }
  if (Array.isArray(value)) {
    let redacted = 0;
    const result = value.map((item) => {
      const next = redactArbitraryStrings(item, secrets);
      redacted += next.redacted;
      return next.value;
    });
    return { value: result as T, redacted };
  }
  if (isRecord(value)) {
    let redacted = 0;
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      const next = redactArbitraryStrings(item, secrets);
      result[key] = next.value;
      redacted += next.redacted;
    }
    return { value: result as T, redacted };
  }
  return { value, redacted: 0 };
}

function countRequests(node: CollectionNode): number {
  return node.items.reduce((count, item) => count + (isFolderNode(item) ? countRequests(item) : 1), 0);
}

function countFolders(node: CollectionNode): number {
  return node.items.reduce((count, item) => count + (isFolderNode(item) ? 1 + countFolders(item) : 0), 0);
}

function collectNodeIds(node: CollectionNode, ids = new Set<string>()): Set<string> {
  ids.add(node.id);
  for (const item of node.items) {
    if (isFolderNode(item)) {
      collectNodeIds(item, ids);
    }
    else {
      ids.add(item.id);
    }
  }
  return ids;
}

function collectRequestIds(node: CollectionNode, ids = new Set<string>()): Set<string> {
  for (const item of node.items) {
    if (isFolderNode(item)) {
      collectRequestIds(item, ids);
    }
    else {
      ids.add(item.id);
    }
  }
  return ids;
}

function countNodes(node: CollectionNode): number {
  return node.items.reduce((count, item) => count + (isFolderNode(item) ? 1 + countNodes(item) : 1), 0);
}

export function createApiStudioBackup(
  collection: CollectionNode,
  environments: EnvStore,
  options: { includeSecrets?: boolean; exportedAt?: string } = {},
): ApiStudioBackupV5 {
  const includeSecrets = options.includeSecrets === true;
  const metadataSecretNames = [
    ...Object.entries(environments.variableMetadata?.global ?? {}).filter(([, item]) => item.type === 'secret').map(([name]) => name),
    ...Object.entries(environments.variableMetadata?.collection ?? {}).filter(([, item]) => item.type === 'secret').map(([name]) => name),
    ...Object.values(environments.variableMetadata?.envs ?? {}).flatMap(map => Object.entries(map).filter(([, item]) => item.type === 'secret').map(([name]) => name)),
  ];
  const secretNames = [...new Set([...(environments.secrets ?? []), ...metadataSecretNames])];
  const secretValues = includeSecrets
    ? []
    : collectSecretValues(environments).sort((a, b) => b.length - a.length);
  let redactedValues = 0;
  let removedCredentialHeaders = 0;
  let removedUrlCredentials = 0;
  let safeCollection: CollectionNode = JSON.parse(JSON.stringify(collection)) as CollectionNode;

  if (!includeSecrets) {
    const scrubNode = (node: TreeNode): TreeNode => {
      if (isFolderNode(node)) {
        const scrubbed = redactArbitraryStrings(node.scripts ?? {}, secretValues);
        redactedValues += scrubbed.redacted;
        const safeAuth = node.auth ? redactAuthProfileForBackup(node.auth) : undefined;
        if (safeAuth && node.auth) {
          redactedValues += authCredentialValues(node.auth).filter(value => value.length > 0 && !isVariableReference(value)).length;
        }
        return {
          ...node,
          ...(node.scripts ? { scripts: scrubbed.value as typeof node.scripts } : {}),
          ...(safeAuth ? { auth: safeAuth } : {}),
          items: node.items.map(scrubNode),
        };
      }
      const original = node.request;
      const { auth: originalAuth, ...requestWithoutAuth } = original;
      const sanitized = sanitizeForShare(requestWithoutAuth);
      const safeAuth = originalAuth ? redactAuthProfileForBackup(originalAuth) : undefined;
      if (safeAuth && originalAuth) {
        redactedValues += authCredentialValues(originalAuth).filter(value => value.length > 0 && !isVariableReference(value)).length;
      }
      removedCredentialHeaders += original.headers.length - sanitized.headers.length;
      if (urlHasCredentials(original.url)) {
        removedUrlCredentials++;
      }
      const requestForBackup: ApiRequestState = {
        ...sanitized,
        ...(safeAuth ? { auth: safeAuth } : {}),
      };
      const scrubbed = redactArbitraryStrings({
        request: requestForBackup,
        scripts: node.scripts,
        assertions: node.assertions,
      }, secretValues);
      redactedValues += scrubbed.redacted;
      const safe = scrubbed.value as { request: ApiRequestState; scripts?: RequestNode['scripts']; assertions?: Assertion[] };
      return {
        ...node,
        request: safe.request,
        ...(safe.scripts ? { scripts: safe.scripts } : {}),
        ...(safe.assertions ? { assertions: safe.assertions } : {}),
      };
    };
    const safeRootAuth = collection.auth ? redactAuthProfileForBackup(collection.auth) : undefined;
    if (safeRootAuth && collection.auth) {
      redactedValues += authCredentialValues(collection.auth).filter(value => value.length > 0 && !isVariableReference(value)).length;
    }
    safeCollection = {
      ...collection,
      ...(collection.scripts ? { scripts: redactArbitraryStrings(collection.scripts, secretValues).value } : {}),
      ...(safeRootAuth ? { auth: safeRootAuth } : {}),
      items: collection.items.map(scrubNode),
    };
    if (collection.scripts) {
      redactedValues += redactArbitraryStrings(collection.scripts, secretValues).redacted;
    }
  }

  const safeEnvironments: EnvStore = includeSecrets
    ? JSON.parse(JSON.stringify(environments)) as EnvStore
    : {
        ...environments,
        envs: Object.fromEntries(Object.entries(environments.envs).map(([name, vars]) => [
          name,
          Object.fromEntries(Object.entries(vars).map(([key, value]) => [key, isVariableSecret(environments, 'environment', key, name) ? '' : value])),
        ])),
        ...(environments.global ? { global: Object.fromEntries(Object.entries(environments.global).map(([key, value]) => [key, isVariableSecret(environments, 'global', key) ? '' : value])) } : {}),
        ...(environments.collection ? { collection: Object.fromEntries(Object.entries(environments.collection).map(([key, value]) => [key, isVariableSecret(environments, 'collection', key) ? '' : value])) } : {}),
      };
  const omittedSecretVariables = includeSecrets ? [] : secretNames;
  const shortSecretNames = includeSecrets
    ? []
    : secretNames.filter((name) => {
      const values = [environments.global?.[name], environments.collection?.[name], ...Object.values(environments.envs).map(vars => vars[name])];
      return values.some(value => typeof value === 'string' && value.length > 0 && value.length <= 3);
    });

  return {
    format: API_STUDIO_BACKUP_FORMAT,
    version: API_STUDIO_BACKUP_VERSION,
    exportedAt: options.exportedAt ?? new Date().toISOString(),
    collection: safeCollection,
    environments: safeEnvironments,
    security: {
      secretsIncluded: includeSecrets,
      omittedSecretVariables,
      redactedValues,
      removedCredentialHeaders,
      removedUrlCredentials,
      notes: includeSecrets
        ? ['This archive includes all stored environment values and request credentials. Keep the file private.']
        : [
            'Marked environment secret values are blanked in every scope.',
            'Credential headers and URL-embedded username/password are removed.',
            'Request auth mode and non-secret key names are preserved; credential values are blanked. Unresolved {{variable}} references are retained.',
            'Marked secret values longer than three characters are redacted when found in collection text fields.',
            'Free-form body, query and script content may contain unmarked secrets that cannot be identified automatically.',
            ...(shortSecretNames.length ? [`Short marked secret values (1–3 characters) were omitted from variables but may remain in free-form text: ${shortSecretNames.join(', ')}.`] : []),
          ],
    },
  };
}

export function serializeApiStudioBackup(backup: ApiStudioBackupArchive): string {
  return JSON.stringify(backup, null, 2);
}

export function parseApiStudioBackup(text: string): ApiStudioBackupArchive {
  if (typeof text !== 'string') {
    throw new TypeError('Choose a backup file to restore.');
  }
  if (new TextEncoder().encode(text).byteLength > API_STUDIO_BACKUP_MAX_BYTES) {
    throw new TypeError('Backup file is too large (maximum 10 MB).');
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  }
  catch {
    throw new TypeError('The selected file is not valid JSON.');
  }
  if (!isRecord(raw)) {
    throw new TypeError('The selected file is not an API Studio backup.');
  }
  assertOnlyKeys(raw, ['format', 'version', 'exportedAt', 'collection', 'environments', 'security'], 'backup');
  if (raw.format !== API_STUDIO_BACKUP_FORMAT || (raw.version !== 1 && raw.version !== 2 && raw.version !== 3 && raw.version !== 4 && raw.version !== 5)) {
    throw new TypeError('Unsupported API Studio backup format or version.');
  }
  if (typeof raw.exportedAt !== 'string' || Number.isNaN(Date.parse(raw.exportedAt))) {
    throw new TypeError('The backup export timestamp is invalid.');
  }
  if (!isRecord(raw.security)) {
    throw new TypeError('The backup security summary is missing.');
  }
  assertOnlyKeys(raw.security, [
    'secretsIncluded',
    'omittedSecretVariables',
    'redactedValues',
    'removedCredentialHeaders',
    'removedUrlCredentials',
    'notes',
  ], 'security');
  if (
    typeof raw.security.secretsIncluded !== 'boolean'
    || !Array.isArray(raw.security.omittedSecretVariables)
    || raw.security.omittedSecretVariables.some(value => typeof value !== 'string')
    || typeof raw.security.redactedValues !== 'number'
    || typeof raw.security.removedCredentialHeaders !== 'number'
    || typeof raw.security.removedUrlCredentials !== 'number'
    || !Array.isArray(raw.security.notes)
    || raw.security.notes.some(value => typeof value !== 'string')
  ) {
    throw new TypeError('The backup security summary has an invalid shape.');
  }
  return {
    format: API_STUDIO_BACKUP_FORMAT,
    version: raw.version,
    exportedAt: raw.exportedAt,
    collection: validateCollection(raw.collection, raw.version),
    environments: validateEnvironments(raw.environments, raw.version),
    security: JSON.parse(JSON.stringify(raw.security)) as ApiStudioBackupSecurity,
  } as ApiStudioBackupArchive;
}

export function previewApiStudioBackup(
  backup: ApiStudioBackupArchive,
  currentCollection: CollectionNode,
  currentEnvironments: EnvStore,
): ApiStudioBackupPreview {
  const currentIds = collectNodeIds(currentCollection);
  const backupIds = collectNodeIds(backup.collection);
  const existingNodeConflicts = [...backupIds].filter(id => currentIds.has(id));
  const existingEnvironmentNames = Object.keys(backup.environments.envs).filter(name => Object.prototype.hasOwnProperty.call(currentEnvironments.envs, name));
  const newEnvironmentNames = Object.keys(backup.environments.envs).filter(name => !Object.prototype.hasOwnProperty.call(currentEnvironments.envs, name));
  const notes = [...backup.security.notes];
  if (existingNodeConflicts.length) {
    notes.push(`${existingNodeConflicts.length} collection node ID(s) already exist and will be replaced at their current position when merging.`);
  }
  if (existingEnvironmentNames.length) {
    notes.push('During merge, existing environment variables keep their current values; only missing values are restored.');
  }
  return {
    requestCount: countRequests(backup.collection),
    folderCount: countFolders(backup.collection),
    collectionName: backup.collection.name,
    environmentNames: Object.keys(backup.environments.envs),
    secretValuesIncluded: backup.security.secretsIncluded,
    omittedSecretVariables: backup.security.omittedSecretVariables,
    existingNodeConflicts,
    newEnvironmentNames,
    existingEnvironmentNames,
    notes,
  };
}

function materializeLegacySecretMarkers(store: EnvStore): EnvStore {
  let next = store;
  for (const name of store.secrets ?? []) {
    const environmentName = Object.keys(next.envs).find(environment => Object.prototype.hasOwnProperty.call(next.envs[environment], name));
    if (environmentName) {
      const metadata = getVariableMetadata(next, 'environment', name, environmentName);
      next = setVariableMetadata(next, 'environment', name, { ...metadata, type: 'secret' }, environmentName);
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(next.collection ?? {}, name)) {
      const metadata = getVariableMetadata(next, 'collection', name);
      next = setVariableMetadata(next, 'collection', name, { ...metadata, type: 'secret' });
      continue;
    }
    if (Object.prototype.hasOwnProperty.call(next.global ?? {}, name)) {
      const metadata = getVariableMetadata(next, 'global', name);
      next = setVariableMetadata(next, 'global', name, { ...metadata, type: 'secret' });
    }
  }
  if (next.secrets?.length) {
    next = { ...next };
    delete next.secrets;
  }
  return next;
}

function mergeEnvironmentStores(current: EnvStore, incoming: EnvStore): { environments: EnvStore; addedEnvironments: number; preservedEnvironmentValues: number } {
  // Convert legacy name-wide markers before merging so their secret meaning is
  // preserved at every scope and cannot override newer per-scope metadata.
  const currentStore = materializeLegacySecretMarkers(current);
  const incomingStore = materializeLegacySecretMarkers(incoming);
  const envs: EnvStore['envs'] = { ...incomingStore.envs };
  let preservedEnvironmentValues = 0;
  for (const [name, vars] of Object.entries(currentStore.envs)) {
    if (!envs[name]) {
      envs[name] = { ...vars };
      continue;
    }
    const merged = { ...incomingStore.envs[name] };
    for (const [key, value] of Object.entries(vars)) {
      if (Object.prototype.hasOwnProperty.call(merged, key)) {
        preservedEnvironmentValues++;
      }
      merged[key] = value;
    }
    envs[name] = merged;
  }

  const mergeScope = (incomingScope?: Record<string, string>, currentScope?: Record<string, string>) => {
    const merged = { ...(incomingScope ?? {}) };
    for (const [key, value] of Object.entries(currentScope ?? {})) {
      if (Object.prototype.hasOwnProperty.call(merged, key)) {
        preservedEnvironmentValues++;
      }
      merged[key] = value;
    }
    return Object.keys(merged).length ? merged : undefined;
  };
  const global = mergeScope(incomingStore.global, currentStore.global);
  const collection = mergeScope(incomingStore.collection, currentStore.collection);

  const mergeMetadata = (
    scope: 'environment' | 'collection' | 'global',
    environmentName: string | undefined,
    mergedValues: Record<string, string>,
    currentValues: Record<string, string> | undefined,
  ) => {
    const metadata: Record<string, { enabled: boolean; type: 'default' | 'secret' | 'any' }> = {};
    for (const name of Object.keys(mergedValues)) {
      const currentOwnsValue = Object.prototype.hasOwnProperty.call(currentValues ?? {}, name);
      const source = currentOwnsValue ? currentStore : incomingStore;
      const valueMetadata = getVariableMetadata(source, scope, name, environmentName);
      if (!valueMetadata.enabled || valueMetadata.type !== 'default') {
        metadata[name] = valueMetadata;
      }
    }
    return Object.keys(metadata).length ? metadata : undefined;
  };

  const metadataEnvs: Record<string, Record<string, { enabled: boolean; type: 'default' | 'secret' | 'any' }>> = {};
  for (const [name, vars] of Object.entries(envs)) {
    const metadata = mergeMetadata(
      'environment',
      name,
      vars,
      currentStore.envs[name],
    );
    if (metadata) {
      metadataEnvs[name] = metadata;
    }
  }
  const globalMetadata = global
    ? mergeMetadata('global', undefined, global, currentStore.global)
    : undefined;
  const collectionMetadata = collection
    ? mergeMetadata('collection', undefined, collection, currentStore.collection)
    : undefined;
  const variableMetadata = {
    ...(Object.keys(metadataEnvs).length ? { envs: metadataEnvs } : {}),
    ...(globalMetadata ? { global: globalMetadata } : {}),
    ...(collectionMetadata ? { collection: collectionMetadata } : {}),
  };

  return {
    environments: {
      active: Object.prototype.hasOwnProperty.call(envs, currentStore.active) ? currentStore.active : incomingStore.active,
      envs,
      ...(global ? { global } : {}),
      ...(collection ? { collection } : {}),
      ...(Object.keys(variableMetadata).length ? { variableMetadata } : {}),
    },
    addedEnvironments: Object.keys(incomingStore.envs).filter(name => !Object.prototype.hasOwnProperty.call(currentStore.envs, name)).length,
    preservedEnvironmentValues,
  };
}

export function planApiStudioRestore(
  currentCollection: CollectionNode,
  currentEnvironments: EnvStore,
  backup: ApiStudioBackupArchive,
  strategy: BackupRestoreStrategy,
): ApiStudioRestoreState {
  if (strategy === 'replace') {
    return {
      collection: JSON.parse(JSON.stringify(backup.collection)) as CollectionNode,
      environments: JSON.parse(JSON.stringify(backup.environments)) as EnvStore,
      addedRequests: countRequests(backup.collection),
      replacedNodes: countNodes(currentCollection),
      addedEnvironments: Object.keys(backup.environments.envs).length,
      preservedEnvironmentValues: 0,
    };
  }
  const mergedTree = mergeImportedTree(currentCollection, backup.collection);
  const mergedEnvironments = mergeEnvironmentStores(currentEnvironments, backup.environments);
  const currentRequestIds = collectRequestIds(currentCollection);
  const incomingRequestIds = collectRequestIds(backup.collection);
  const addedRequests = [...incomingRequestIds].filter(id => !currentRequestIds.has(id)).length;
  return {
    collection: mergedTree.tree,
    environments: mergedEnvironments.environments,
    addedRequests,
    replacedNodes: mergedTree.replaced,
    addedEnvironments: mergedEnvironments.addedEnvironments,
    preservedEnvironmentValues: mergedEnvironments.preservedEnvironmentValues,
  };
}
