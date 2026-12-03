import {
  type EnvStore,
  type PostmanVariableType,
  addEnv,
  getVariableMetadata,
  isVariableSecret,
  removeScopeVar,
  scopeVars,
  setScopeVar,
  setVariableMetadata,
} from './environments';

export const POSTMAN_ENVIRONMENT_MAX_BYTES = 2 * 1024 * 1024;
const SUPPORTED_TYPES = new Set<PostmanVariableType>(['default', 'secret', 'any']);

export interface PostmanEnvironmentVariable {
  key: string
  value: string
  type: PostmanVariableType
  enabled: boolean
}

export interface PostmanEnvironmentDocument {
  name: string
  variables: PostmanEnvironmentVariable[]
  warnings: string[]
}

export type PostmanEnvironmentImportMode = 'create' | 'merge' | 'replace';
export type PostmanEnvironmentConflictChoice = 'keep' | 'incoming';

export interface PostmanEnvironmentImportResult {
  store: EnvStore
  targetName: string
  added: number
  updated: number
  kept: number
  disabled: number
  secrets: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function parsePostmanEnvironment(text: string): PostmanEnvironmentDocument {
  if (!text.trim()) {
    throw new TypeError('Choose a Postman environment JSON file first.');
  }
  if (new TextEncoder().encode(text).byteLength > POSTMAN_ENVIRONMENT_MAX_BYTES) {
    throw new TypeError('The Postman environment file is too large (maximum 2 MB).');
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  }
  catch {
    throw new TypeError('The selected environment file is not valid JSON.');
  }
  if (!isRecord(raw)) {
    throw new TypeError('The selected file is not a Postman environment object.');
  }
  if (typeof raw.name !== 'string' || !raw.name.trim()) {
    throw new TypeError('The Postman environment must have a non-empty name.');
  }
  if (raw._postman_variable_scope !== undefined && raw._postman_variable_scope !== 'environment') {
    throw new TypeError('This file is not a Postman environment-scope export.');
  }
  if (!Array.isArray(raw.values)) {
    throw new TypeError('The Postman environment must contain a values array.');
  }

  const warnings: string[] = [];
  const supportedTopLevel = new Set(['id', 'name', '_postman_variable_scope', '_postman_exported_at', '_postman_exported_using', 'values']);
  for (const key of Object.keys(raw)) {
    if (!supportedTopLevel.has(key)) {
      warnings.push(`Additional top-level metadata "${key}" is not stored by API Studio.`);
    }
  }
  const seen = new Set<string>();
  const variables: PostmanEnvironmentVariable[] = [];
  for (const [index, item] of raw.values.entries()) {
    const location = `Variable ${index + 1}`;
    if (!isRecord(item)) {
      throw new TypeError(`${location} must be an object. No variables were imported.`);
    }
    if (typeof item.key !== 'string' || !item.key.trim()) {
      throw new TypeError(`${location} has an empty or invalid key. No variables were imported.`);
    }
    const key = item.key;
    if (seen.has(key)) {
      throw new TypeError(`The file contains duplicate variable key "${key}". Rename or remove the duplicate in the source file.`);
    }
    seen.add(key);
    if (typeof item.value !== 'string') {
      throw new TypeError(`${location} "${key}" must have a string value. No variables were imported.`);
    }
    const type = item.type === undefined ? 'default' : item.type;
    if (typeof type !== 'string' || !SUPPORTED_TYPES.has(type as PostmanVariableType)) {
      throw new TypeError(`${location} "${key}" uses an unsupported variable type. No variables were imported.`);
    }
    if (item.enabled !== undefined && typeof item.enabled !== 'boolean') {
      throw new TypeError(`${location} "${key}" has an invalid enabled flag. No variables were imported.`);
    }
    const supportedVariableFields = new Set(['key', 'value', 'type', 'enabled', 'description']);
    for (const field of Object.keys(item)) {
      if (!supportedVariableFields.has(field)) {
        warnings.push(`Additional metadata "${field}" for "${key}" is not stored by API Studio.`);
      }
    }
    if (item.description !== undefined) {
      warnings.push(`Description metadata for "${key}" is not stored by API Studio.`);
    }
    variables.push({
      key,
      value: item.value,
      type: type as PostmanVariableType,
      enabled: item.enabled !== false,
    });
  }
  return { name: raw.name.trim(), variables, warnings };
}

export function postmanEnvironmentConflicts(
  store: EnvStore,
  environmentName: string,
  document: PostmanEnvironmentDocument,
): string[] {
  const existing = scopeVars(store, 'environment', environmentName);
  return document.variables
    .filter(variable => Object.prototype.hasOwnProperty.call(existing, variable.key))
    .map(variable => variable.key);
}

export function importPostmanEnvironment(
  current: EnvStore,
  document: PostmanEnvironmentDocument,
  options: {
    mode: PostmanEnvironmentImportMode
    targetName?: string
    conflicts?: Record<string, PostmanEnvironmentConflictChoice>
  },
): PostmanEnvironmentImportResult {
  const targetName = (options.targetName ?? document.name).trim();
  if (!targetName) {
    throw new TypeError('Choose a name for the imported environment.');
  }
  const exists = Object.prototype.hasOwnProperty.call(current.envs, targetName);
  if (options.mode === 'create' && exists) {
    throw new TypeError(`An environment named "${targetName}" already exists. Choose another name or merge into it.`);
  }
  if (options.mode !== 'create' && !exists) {
    throw new TypeError(`The target environment "${targetName}" no longer exists. Choose an existing environment.`);
  }

  let store: EnvStore;
  if (options.mode === 'create') {
    store = addEnv(current, targetName);
  }
  else {
    store = { ...current, active: targetName };
    if (options.mode === 'replace') {
      for (const name of Object.keys(scopeVars(store, 'environment', targetName))) {
        store = removeScopeVar(store, 'environment', name, targetName);
      }
      store = { ...store, envs: { ...store.envs, [targetName]: {} } };
    }
  }

  let added = 0;
  let updated = 0;
  let kept = 0;
  let disabled = 0;
  let secrets = 0;
  const existing = scopeVars(store, 'environment', targetName);
  for (const variable of document.variables) {
    const hasExisting = Object.prototype.hasOwnProperty.call(existing, variable.key);
    const choice = options.conflicts?.[variable.key] ?? 'keep';
    if (hasExisting && options.mode === 'merge' && choice === 'keep') {
      kept++;
      continue;
    }
    if (!hasExisting) {
      added++;
    }
    else if (options.mode === 'merge' || options.mode === 'replace') {
      updated++;
    }
    store = setScopeVar(store, 'environment', variable.key, variable.value, targetName);
    store = setVariableMetadata(store, 'environment', variable.key, {
      enabled: variable.enabled,
      type: variable.type,
    }, targetName);
    if (!variable.enabled) {
      disabled++;
    }
    if (variable.type === 'secret') {
      secrets++;
    }
  }
  return { store, targetName, added, updated, kept, disabled, secrets };
}

export function exportPostmanEnvironment(
  store: EnvStore,
  environmentName: string,
  options: { includeSecrets?: boolean; exportedAt?: string } = {},
): Record<string, unknown> {
  const values = scopeVars(store, 'environment', environmentName);
  const entries = Object.entries(values)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => {
      const metadata = getVariableMetadata(store, 'environment', key, environmentName);
      const secret = isVariableSecret(store, 'environment', key, environmentName);
      return {
        key,
        value: secret && options.includeSecrets !== true ? '' : value,
        type: secret ? 'secret' : metadata.type,
        enabled: metadata.enabled,
      };
    });
  return {
    name: environmentName,
    values: entries,
    _postman_variable_scope: 'environment',
    _postman_exported_at: options.exportedAt ?? new Date().toISOString(),
    _postman_exported_using: 'API Studio — by DigDevBox',
  };
}
