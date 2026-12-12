/**
 * Browser-local variable stores with Postman-compatible environment metadata.
 * Resolution order remains Environment > Collection > Global. Disabled values
 * shadow broader scopes but resolve as empty, matching Postman's unavailable-variable
 * semantics; they never fall through to a lower-scope credential.
 */
export type VarScope = 'global' | 'collection' | 'environment';
export type PostmanVariableType = 'default' | 'secret' | 'any';

export interface VariableMetadata {
  enabled: boolean
  type: PostmanVariableType
}

export interface VariableMetadataStore {
  envs?: Record<string, Record<string, VariableMetadata>>
  global?: Record<string, VariableMetadata>
  collection?: Record<string, VariableMetadata>
}

export interface EnvStore {
  active: string
  envs: Record<string, Record<string, string>>
  global?: Record<string, string>
  collection?: Record<string, string>
  /** Legacy name-wide markers are retained for backwards compatibility. */
  secrets?: string[]
  /** v5 metadata: enabled/type are stored per scope and environment. */
  variableMetadata?: VariableMetadataStore
}

export const DEFAULT_ENV = 'Default';
export const VAR_SCOPES: VarScope[] = ['environment', 'collection', 'global'];
const VARIABLE_TYPES = new Set<PostmanVariableType>(['default', 'secret', 'any']);

export function emptyStore(): EnvStore {
  return { active: DEFAULT_ENV, envs: { [DEFAULT_ENV]: {} } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function cleanStringMap(value: unknown): Record<string, string> | null {
  if (!isRecord(value)) {
    return null;
  }
  return Object.fromEntries(Object.entries(value).filter(([, item]) => typeof item === 'string')) as Record<string, string>;
}

function cleanVariableMetadataMap(value: unknown): Record<string, VariableMetadata> | null {
  if (!isRecord(value)) {
    return null;
  }
  const out: Record<string, VariableMetadata> = {};
  for (const [name, raw] of Object.entries(value)) {
    if (!isRecord(raw)) {
      continue;
    }
    if (typeof raw.enabled !== 'boolean' || typeof raw.type !== 'string' || !VARIABLE_TYPES.has(raw.type as PostmanVariableType)) {
      continue;
    }
    const metadata = { enabled: raw.enabled, type: raw.type as PostmanVariableType };
    if (!metadata.enabled || metadata.type !== 'default') {
      out[name] = metadata;
    }
  }
  return out;
}

function cleanVariableMetadata(value: unknown): VariableMetadataStore | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  const out: VariableMetadataStore = {};
  const envs = isRecord(value.envs) ? value.envs : null;
  if (envs) {
    const next: Record<string, Record<string, VariableMetadata>> = {};
    for (const [environment, raw] of Object.entries(envs)) {
      const map = cleanVariableMetadataMap(raw);
      if (map && Object.keys(map).length) {
        next[environment] = map;
      }
    }
    if (Object.keys(next).length) {
      out.envs = next;
    }
  }
  const global = cleanVariableMetadataMap(value.global);
  if (global && Object.keys(global).length) {
    out.global = global;
  }
  const collection = cleanVariableMetadataMap(value.collection);
  if (collection && Object.keys(collection).length) {
    out.collection = collection;
  }
  return Object.keys(out).length ? out : undefined;
}

/** Idempotent migration. Old string-only records remain enabled/default by default. */
export function migrateEnv(raw: unknown): EnvStore {
  if (isRecord(raw) && typeof raw.active === 'string' && isRecord(raw.envs)) {
    const envs: Record<string, Record<string, string>> = {};
    for (const [name, vars] of Object.entries(raw.envs)) {
      const cleaned = cleanStringMap(vars);
      if (cleaned) {
        envs[name] = cleaned;
      }
    }
    if (Object.keys(envs).length === 0) {
      return emptyStore();
    }
    const active = typeof envs[raw.active] !== 'undefined' ? raw.active : Object.keys(envs)[0];
    const out: EnvStore = { active, envs };
    const global = cleanStringMap(raw.global);
    if (global) {
      out.global = global;
    }
    const collection = cleanStringMap(raw.collection);
    if (collection) {
      out.collection = collection;
    }
    if (Array.isArray(raw.secrets)) {
      const secrets = raw.secrets.filter((item): item is string => typeof item === 'string');
      if (secrets.length) {
        out.secrets = [...new Set(secrets)];
      }
    }
    const metadata = cleanVariableMetadata(raw.variableMetadata);
    if (metadata) {
      // Metadata for deleted variables is discarded, not resurrected.
      if (metadata.envs) {
        for (const [environment, map] of Object.entries(metadata.envs)) {
          const values = envs[environment] ?? {};
          metadata.envs[environment] = Object.fromEntries(Object.entries(map).filter(([name]) => Object.prototype.hasOwnProperty.call(values, name)));
          if (!Object.keys(metadata.envs[environment]).length) {
            delete metadata.envs[environment];
          }
        }
        if (!Object.keys(metadata.envs).length) {
          delete metadata.envs;
        }
      }
      if (metadata.global) {
        metadata.global = Object.fromEntries(Object.entries(metadata.global).filter(([name]) => Object.prototype.hasOwnProperty.call(out.global ?? {}, name)));
        if (!Object.keys(metadata.global).length) {
          delete metadata.global;
        }
      }
      if (metadata.collection) {
        metadata.collection = Object.fromEntries(Object.entries(metadata.collection).filter(([name]) => Object.prototype.hasOwnProperty.call(out.collection ?? {}, name)));
        if (!Object.keys(metadata.collection).length) {
          delete metadata.collection;
        }
      }
      if (Object.keys(metadata).length) {
        out.variableMetadata = metadata;
      }
    }
    return out;
  }
  if (isRecord(raw)) {
    const flat = cleanStringMap(raw) ?? {};
    return { active: DEFAULT_ENV, envs: { [DEFAULT_ENV]: flat } };
  }
  return emptyStore();
}

function valuesForScope(store: EnvStore, scope: VarScope, environment = store.active): Record<string, string> {
  if (scope === 'global') {
    return store.global ?? {};
  }
  if (scope === 'collection') {
    return store.collection ?? {};
  }
  return store.envs[environment] ?? {};
}

function metadataForScope(store: EnvStore, scope: VarScope, environment = store.active): Record<string, VariableMetadata> {
  if (scope === 'global') {
    return store.variableMetadata?.global ?? {};
  }
  if (scope === 'collection') {
    return store.variableMetadata?.collection ?? {};
  }
  return store.variableMetadata?.envs?.[environment] ?? {};
}

/** Raw values for a scope. Environment can be selected without changing store.active. */
export function scopeVars(store: EnvStore, scope: VarScope, environment = store.active): Record<string, string> {
  return valuesForScope(store, scope, environment);
}

/** Variable metadata defaults to enabled/default for pre-v5 and manually-created values. */
export function getVariableMetadata(
  store: EnvStore,
  scope: VarScope,
  name: string,
  environment = store.active,
): VariableMetadata {
  const explicit = metadataForScope(store, scope, environment)[name];
  if (explicit) {
    return { ...explicit };
  }
  return {
    enabled: true,
    type: (store.secrets ?? []).includes(name) ? 'secret' : 'default',
  };
}

export function isVariableEnabled(store: EnvStore, scope: VarScope, name: string, environment = store.active): boolean {
  return getVariableMetadata(store, scope, name, environment).enabled;
}

export function isVariableSecret(store: EnvStore, scope: VarScope, name: string, environment = store.active): boolean {
  return getVariableMetadata(store, scope, name, environment).type === 'secret';
}

function withMetadataMap(
  store: EnvStore,
  scope: VarScope,
  name: string,
  metadata: VariableMetadata | null,
  environment = store.active,
): EnvStore {
  const root: VariableMetadataStore = {
    ...(store.variableMetadata ?? {}),
    ...(store.variableMetadata?.envs ? { envs: { ...store.variableMetadata.envs } } : {}),
    ...(store.variableMetadata?.global ? { global: { ...store.variableMetadata.global } } : {}),
    ...(store.variableMetadata?.collection ? { collection: { ...store.variableMetadata.collection } } : {}),
  };
  if (scope === 'global') {
    const next = { ...(root.global ?? {}) };
    if (metadata && (metadata.enabled === false || metadata.type !== 'default')) {
      next[name] = { ...metadata };
    }
    else {
      delete next[name];
    }
    if (Object.keys(next).length) {
      root.global = next;
    }
    else {
      delete root.global;
    }
  }
  else if (scope === 'collection') {
    const next = { ...(root.collection ?? {}) };
    if (metadata && (metadata.enabled === false || metadata.type !== 'default')) {
      next[name] = { ...metadata };
    }
    else {
      delete next[name];
    }
    if (Object.keys(next).length) {
      root.collection = next;
    }
    else {
      delete root.collection;
    }
  }
  else {
    const envs = { ...(root.envs ?? {}) };
    const next = { ...(envs[environment] ?? {}) };
    if (metadata && (metadata.enabled === false || metadata.type !== 'default')) {
      next[name] = { ...metadata };
    }
    else {
      delete next[name];
    }
    if (Object.keys(next).length) {
      envs[environment] = next;
    }
    else {
      delete envs[environment];
    }
    if (Object.keys(envs).length) {
      root.envs = envs;
    }
    else {
      delete root.envs;
    }
  }
  const out: EnvStore = { ...store };
  if (Object.keys(root).length) {
    out.variableMetadata = root;
  }
  else {
    delete out.variableMetadata;
  }
  return out;
}

/** Set metadata for one scope. Legacy name-wide secret markers are materialized first. */
export function setVariableMetadata(
  store: EnvStore,
  scope: VarScope,
  name: string,
  metadata: VariableMetadata,
  environment = store.active,
): EnvStore {
  let next = store;
  if ((store.secrets ?? []).includes(name)) {
    // A legacy secret marker applied to every matching scope and every saved environment.
    // Materialize that meaning before converting this one scope to an explicit type.
    for (const candidateScope of VAR_SCOPES) {
      const environments = candidateScope === 'environment' ? Object.keys(store.envs) : [environment];
      for (const candidateEnvironment of environments) {
        if (Object.prototype.hasOwnProperty.call(valuesForScope(store, candidateScope, candidateEnvironment), name)) {
          const current = getVariableMetadata(next, candidateScope, name, candidateEnvironment);
          next = withMetadataMap(next, candidateScope, name, { ...current, type: 'secret' }, candidateEnvironment);
        }
      }
    }
    next = { ...next, secrets: (next.secrets ?? []).filter(item => item !== name) };
    if (!next.secrets?.length) {
      delete next.secrets;
    }
  }
  return withMetadataMap(next, scope, name, metadata, environment);
}

/** Disabled variables resolve to an empty value and still shadow lower scopes. */
export function activeVars(store: EnvStore, environment = store.active): Record<string, string> {
  const result: Record<string, string> = {};
  for (const scope of ['global', 'collection', 'environment'] as const) {
    const values = valuesForScope(store, scope, environment);
    for (const [name, value] of Object.entries(values)) {
      result[name] = isVariableEnabled(store, scope, name, environment) ? value : '';
    }
  }
  return result;
}

export function scopeOf(store: EnvStore, name: string, environment = store.active): VarScope | null {
  if (Object.prototype.hasOwnProperty.call(valuesForScope(store, 'environment', environment), name)) {
    return 'environment';
  }
  if (Object.prototype.hasOwnProperty.call(store.collection ?? {}, name)) {
    return 'collection';
  }
  if (Object.prototype.hasOwnProperty.call(store.global ?? {}, name)) {
    return 'global';
  }
  return null;
}

export function envNames(store: EnvStore): string[] {
  return Object.keys(store.envs);
}

export function setScopeVar(store: EnvStore, scope: VarScope, name: string, value: string, environment = store.active): EnvStore {
  const cleanName = name.trim();
  if (!cleanName) {
    return store;
  }
  if (scope === 'global') {
    return { ...store, global: { ...(store.global ?? {}), [cleanName]: value } };
  }
  if (scope === 'collection') {
    return { ...store, collection: { ...(store.collection ?? {}), [cleanName]: value } };
  }
  return { ...store, envs: { ...store.envs, [environment]: { ...(store.envs[environment] ?? {}), [cleanName]: value } } };
}

export function removeScopeVar(store: EnvStore, scope: VarScope, name: string, environment = store.active): EnvStore {
  let next: EnvStore;
  if (scope === 'global') {
    const values = { ...(store.global ?? {}) };
    delete values[name];
    next = { ...store, global: values };
  }
  else if (scope === 'collection') {
    const values = { ...(store.collection ?? {}) };
    delete values[name];
    next = { ...store, collection: values };
  }
  else {
    const values = { ...(store.envs[environment] ?? {}) };
    delete values[name];
    next = { ...store, envs: { ...store.envs, [environment]: values } };
  }
  return withMetadataMap(next, scope, name, null, environment);
}

export function setEnvVar(store: EnvStore, name: string, value: string): EnvStore {
  return setScopeVar(store, 'environment', name, value);
}

export function removeEnvVar(store: EnvStore, name: string): EnvStore {
  return removeScopeVar(store, 'environment', name);
}

/** True if any stored scope for the name is secret; safe for broad redaction. */
export function isSecret(store: EnvStore, name: string): boolean {
  if ((store.secrets ?? []).includes(name)) {
    return true;
  }
  const maps = [
    store.variableMetadata?.global ?? {},
    store.variableMetadata?.collection ?? {},
    ...Object.values(store.variableMetadata?.envs ?? {}),
  ];
  return maps.some(map => map[name]?.type === 'secret');
}

export function collectSecretValues(store: EnvStore): string[] {
  const values: string[] = [];
  const collect = (scope: VarScope, environment = store.active) => {
    for (const [name, value] of Object.entries(valuesForScope(store, scope, environment))) {
      if (isVariableSecret(store, scope, name, environment) && value.length > 3 && !values.includes(value)) {
        values.push(value);
      }
    }
  };
  collect('global');
  collect('collection');
  for (const environment of Object.keys(store.envs)) {
    collect('environment', environment);
  }
  return values;
}

/** Legacy convenience API: marks/unmarks a variable name across all scopes. */
export function setSecret(store: EnvStore, name: string, secret: boolean): EnvStore {
  let next = store;
  if (secret) {
    let found = false;
    for (const scope of VAR_SCOPES) {
      const environments = scope === 'environment' ? Object.keys(next.envs) : [next.active];
      for (const environment of environments) {
        if (Object.prototype.hasOwnProperty.call(valuesForScope(next, scope, environment), name)) {
          found = true;
          const current = getVariableMetadata(next, scope, name, environment);
          next = setVariableMetadata(next, scope, name, { ...current, type: 'secret' }, environment);
        }
      }
    }
    // Preserve the legacy marker only for callers that mark a name before a value exists.
    if (!found) {
      next = { ...next, secrets: [...new Set([...(next.secrets ?? []), name])] };
    }
    return next;
  }

  next = { ...next, secrets: (next.secrets ?? []).filter(item => item !== name) };
  if (!next.secrets?.length) {
    delete next.secrets;
  }
  for (const scope of VAR_SCOPES) {
    const environments = scope === 'environment' ? Object.keys(next.envs) : [next.active];
    for (const environment of environments) {
      if (Object.prototype.hasOwnProperty.call(valuesForScope(next, scope, environment), name)
        && getVariableMetadata(next, scope, name, environment).type === 'secret') {
        const current = getVariableMetadata(next, scope, name, environment);
        next = withMetadataMap(next, scope, name, { ...current, type: 'default' }, environment);
      }
    }
  }
  return next;
}

export function exportableVars(store: EnvStore): Record<string, string> {
  const resolved = activeVars(store);
  const out: Record<string, string> = {};
  for (const [name, value] of Object.entries(resolved)) {
    out[name] = isSecret(store, name) ? '' : value;
  }
  return out;
}

export function addEnv(store: EnvStore, name: string): EnvStore {
  const cleanName = name.trim();
  if (!cleanName || Object.prototype.hasOwnProperty.call(store.envs, cleanName)) {
    return store;
  }
  return { ...store, active: cleanName, envs: { ...store.envs, [cleanName]: {} } };
}

export function renameEnv(store: EnvStore, oldName: string, newName: string): EnvStore {
  const cleanName = newName.trim();
  if (!cleanName || cleanName === oldName || !store.envs[oldName] || store.envs[cleanName]) {
    return store;
  }
  const envs: Record<string, Record<string, string>> = {};
  for (const [name, vars] of Object.entries(store.envs)) {
    envs[name === oldName ? cleanName : name] = vars;
  }
  const variableMetadata = store.variableMetadata ? { ...store.variableMetadata, ...(store.variableMetadata.envs ? { envs: { ...store.variableMetadata.envs } } : {}) } : undefined;
  if (variableMetadata?.envs?.[oldName]) {
    variableMetadata.envs[cleanName] = variableMetadata.envs[oldName];
    delete variableMetadata.envs[oldName];
  }
  return {
    ...store,
    active: store.active === oldName ? cleanName : store.active,
    envs,
    ...(variableMetadata ? { variableMetadata } : {}),
  };
}

export function deleteEnv(store: EnvStore, name: string): EnvStore {
  const names = Object.keys(store.envs);
  if (!Object.prototype.hasOwnProperty.call(store.envs, name) || names.length <= 1) {
    return store;
  }
  const envs = { ...store.envs };
  delete envs[name];
  const variableMetadata = store.variableMetadata ? { ...store.variableMetadata, ...(store.variableMetadata.envs ? { envs: { ...store.variableMetadata.envs } } : {}) } : undefined;
  if (variableMetadata?.envs) {
    delete variableMetadata.envs[name];
    if (!Object.keys(variableMetadata.envs).length) {
      delete variableMetadata.envs;
    }
  }
  const active = store.active === name ? Object.keys(envs)[0] : store.active;
  const next: EnvStore = { ...store, active, envs };
  if (variableMetadata && Object.keys(variableMetadata).length) {
    next.variableMetadata = variableMetadata;
  }
  else {
    delete next.variableMetadata;
  }
  return next;
}
