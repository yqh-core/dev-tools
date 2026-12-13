/**
 * Shared JSON model inference and code rendering for the standalone tool and JSON Workspace.
 * The generator keeps original JSON keys separate from target-language identifiers so
 * normalization can never silently change the wire/property name.
 */

export type JsonValue = null | boolean | number | string | JsonValue[] | { [k: string]: JsonValue };
export type Lang = 'ts' | 'cs' | 'java' | 'go';
export type PrimitiveType = 'any' | 'null' | 'boolean' | 'number' | 'string';

export type InferredType =
  | { kind: 'primitive'; name: PrimitiveType }
  | { kind: 'model'; name: string }
  | { kind: 'array'; item: InferredType }
  | { kind: 'union'; types: InferredType[] };

export interface Field { key: string; type: InferredType; optional: boolean }
export interface Model { name: string; fields: Field[] }

export const LANGS: { label: string; value: Lang }[] = [
  { label: 'TypeScript', value: 'ts' },
  { label: 'C#', value: 'cs' },
  { label: 'Java', value: 'java' },
  { label: 'Go', value: 'go' },
];

const JAVA_RESERVED = new Set([
  'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class', 'const',
  'continue', 'default', 'do', 'double', 'else', 'enum', 'extends', 'final', 'finally', 'float',
  'for', 'goto', 'if', 'implements', 'import', 'instanceof', 'int', 'interface', 'long', 'native',
  'new', 'package', 'private', 'protected', 'public', 'return', 'short', 'static', 'strictfp',
  'super', 'switch', 'synchronized', 'this', 'throw', 'throws', 'transient', 'try', 'void',
  'volatile', 'while', 'true', 'false', 'null', '_', 'exports', 'module', 'open', 'opens',
  'provides', 'requires', 'to', 'transitive', 'uses', 'with', 'var', 'yield', 'record', 'sealed',
  'permits',
]);

const TS_RESERVED = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do',
  'else', 'enum', 'export', 'extends', 'false', 'finally', 'for', 'function', 'if', 'import',
  'in', 'instanceof', 'new', 'null', 'return', 'super', 'switch', 'this', 'throw', 'true', 'try',
  'typeof', 'var', 'void', 'while', 'with', 'as', 'implements', 'interface', 'let', 'package',
  'private', 'protected', 'public', 'static', 'yield', 'any', 'boolean', 'number', 'string',
  'symbol', 'type', 'from', 'of',
]);

const NO_RESERVED = new Set<string>();

export function pascal(value: string): string {
  const parts = value.match(/[A-Za-z0-9]+/g) ?? [];
  let result = parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  if (!result) {
    result = 'Field';
  }
  if (/^[0-9]/.test(result)) {
    result = 'Model' + result;
  }
  return result;
}

export function safeIdent(value: string): string {
  const normalized = pascal(value);
  let result = normalized.charAt(0).toLowerCase() + normalized.slice(1);
  if (/^[0-9]/.test(result)) {
    result = 'field' + result;
  }
  if (JAVA_RESERVED.has(result)) {
    result += '_';
  }
  return result || 'field';
}

function allocateIdentifier(preferred: string, used: Set<string>, reserved: Set<string>): string {
  const initial = preferred || 'Field';
  const base = reserved.has(initial) ? initial + '_' : initial;
  let candidate = base;
  let suffix = 2;
  while (used.has(candidate) || reserved.has(candidate)) {
    candidate = base + suffix;
    suffix++;
  }
  used.add(candidate);
  return candidate;
}

function primitive(name: PrimitiveType): InferredType {
  return { kind: 'primitive', name };
}

function modelType(name: string): InferredType {
  return { kind: 'model', name };
}

function arrayType(item: InferredType): InferredType {
  return { kind: 'array', item };
}

function typeSignature(type: InferredType): string {
  switch (type.kind) {
    case 'primitive':
      return 'primitive:' + type.name;
    case 'model':
      return 'model:' + type.name;
    case 'array':
      return 'array:' + typeSignature(type.item);
    case 'union':
      return 'union:' + type.types.map(typeSignature).sort().join('|');
  }
}

function unionTypes(values: InferredType[]): InferredType {
  const flattened: InferredType[] = [];
  const append = (value: InferredType): void => {
    if (value.kind === 'union') {
      value.types.forEach(append);
    }
    else {
      flattened.push(value);
    }
  };
  values.forEach(append);

  const unique = new Map<string, InferredType>();
  flattened.forEach((value) => unique.set(typeSignature(value), value));
  const types = [...unique.values()];
  if (types.some((value) => value.kind === 'primitive' && value.name === 'any')) {
    return primitive('any');
  }
  if (types.length === 0) {
    return primitive('any');
  }
  if (types.length === 1) {
    return types[0];
  }
  return { kind: 'union', types };
}

export function isPlainObject(value: JsonValue): value is { [k: string]: JsonValue } {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Infer every observed array item. Object items at the same property path are merged into
 * one model; primitive, array and null item types are retained as a deterministic union.
 */
export function inferModels(raw: string, rootName: string): { models: Model[]; error: string } {
  const models: Model[] = [];
  const usedModelNames = new Set<string>();

  function inferFieldValues(values: JsonValue[], key: string, parent: string): InferredType {
    const types: InferredType[] = [];
    const objects = values.filter(isPlainObject);
    if (objects.length > 0) {
      const nestedName = mergeModel(objects, parent + pascal(key));
      types.push(modelType(nestedName));
    }

    const arrays = values.filter((value): value is JsonValue[] => Array.isArray(value));
    if (arrays.length > 0) {
      const items: JsonValue[] = [];
      for (const array of arrays) {
        items.push(...array);
      }
      types.push(arrayType(inferArrayItems(items, key, parent)));
    }

    for (const value of values) {
      if (value === null) {
        types.push(primitive('null'));
      }
      else if (!isPlainObject(value) && !Array.isArray(value)) {
        if (typeof value === 'boolean') {
          types.push(primitive('boolean'));
        }
        else if (typeof value === 'number') {
          types.push(primitive('number'));
        }
        else if (typeof value === 'string') {
          types.push(primitive('string'));
        }
      }
    }

    return unionTypes(types);
  }

  function inferArrayItems(values: JsonValue[], key: string, parent: string): InferredType {
    return values.length === 0 ? primitive('any') : inferFieldValues(values, key, parent);
  }

  function buildModel(obj: { [k: string]: JsonValue }, requestedName: string): string {
    const name = allocateIdentifier(requestedName, usedModelNames, NO_RESERVED);
    const model: Model = { name, fields: [] };
    models.push(model);

    for (const [key, value] of Object.entries(obj)) {
      model.fields.push({
        key,
        type: value === null ? primitive('any') : inferFieldValues([value], key, name),
        optional: value === null,
      });
    }
    return name;
  }

  function mergeModel(elements: { [k: string]: JsonValue }[], requestedName: string): string {
    const name = allocateIdentifier(requestedName, usedModelNames, NO_RESERVED);
    const model: Model = { name, fields: [] };
    models.push(model);

    const keys: string[] = [];
    for (const element of elements) {
      for (const key of Object.keys(element)) {
        if (!keys.includes(key)) {
          keys.push(key);
        }
      }
    }

    for (const key of keys) {
      const present = elements
        .filter((element) => Object.prototype.hasOwnProperty.call(element, key))
        .map((element) => element[key]);
      const nonNull = present.filter((value): value is JsonValue => value !== null);
      const optional = present.length < elements.length || present.some((value) => value === null);
      model.fields.push({
        key,
        type: nonNull.length > 0 ? inferFieldValues(nonNull, key, name) : primitive('any'),
        optional,
      });
    }
    return name;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return { models: [], error: '' };
  }

  try {
    const parsed = JSON.parse(trimmed) as JsonValue;
    const root = pascal(rootName || 'Root');
    if (Array.isArray(parsed)) {
      if (parsed.length > 0 && parsed.every(isPlainObject)) {
        mergeModel(parsed as { [k: string]: JsonValue }[], root);
      }
      else {
        return {
          models: [],
          error: 'The top-level array must contain only objects so a root class can be generated.',
        };
      }
    }
    else if (isPlainObject(parsed)) {
      buildModel(parsed, root);
    }
    else {
      return { models: [], error: 'The top level must be a JSON object or an array of objects.' };
    }
  }
  catch (error) {
    return { models: [], error: 'JSON parse failed: ' + (error instanceof Error ? error.message : String(error)) };
  }

  return { models, error: '' };
}

function mapPrimitive(name: PrimitiveType, target: Lang): string {
  if (name === 'any' || name === 'null') {
    return target === 'cs' ? 'object' : target === 'java' ? 'Object' : target === 'go' ? 'interface{}' : name;
  }
  if (target === 'ts') {
    return name;
  }
  if (target === 'cs') {
    return name === 'string' ? 'string' : name === 'number' ? 'double' : 'bool';
  }
  if (target === 'java') {
    return name === 'string' ? 'String' : name === 'number' ? 'Double' : 'Boolean';
  }
  return name === 'string' ? 'string' : name === 'number' ? 'float64' : 'bool';
}

export function mapType(type: InferredType, target: Lang): string {
  if (type.kind === 'primitive') {
    return mapPrimitive(type.name, target);
  }
  if (type.kind === 'model') {
    return type.name;
  }
  if (type.kind === 'union') {
    if (target === 'ts') {
      return type.types.map((value) => mapType(value, target)).join(' | ');
    }
    return target === 'cs' ? 'object' : target === 'java' ? 'Object' : 'interface{}';
  }

  const itemType = mapType(type.item, target);
  if (target === 'ts') {
    return (type.item.kind === 'union' ? '(' + itemType + ')' : itemType) + '[]';
  }
  if (target === 'go') {
    return '[]' + itemType;
  }
  return 'List<' + itemType + '>';
}

function isSafeTsIdentifier(value: string): boolean {
  return /^[$A-Z_a-z][$0-9A-Z_a-z]*$/.test(value) && !TS_RESERVED.has(value);
}

function tsPropertyName(value: string): string {
  return isSafeTsIdentifier(value) ? value : JSON.stringify(value);
}

function csharpStringLiteral(value: string): string {
  let escaped = '';
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (character === '\\') {
      escaped += '\\\\';
    }
    else if (character === '"') {
      escaped += '\\"';
    }
    else if (character === '\0') {
      escaped += '\\0';
    }
    else if (character === '\b') {
      escaped += '\\b';
    }
    else if (character === '\f') {
      escaped += '\\f';
    }
    else if (character === '\n') {
      escaped += '\\n';
    }
    else if (character === '\r') {
      escaped += '\\r';
    }
    else if (character === '\t') {
      escaped += '\\t';
    }
    else if (character === '\v') {
      escaped += '\\v';
    }
    else if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) {
      escaped += '\\u' + code.toString(16).padStart(4, '0');
    }
    else escaped += character;
  }
  return '"' + escaped + '"';
}

function javaStringLiteral(value: string): string {
  let escaped = '';
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (character === '\\') {
      escaped += '\\\\';
    }
    else if (character === '"') {
      escaped += '\\"';
    }
    else if (character === '\b') {
      escaped += '\\b';
    }
    else if (character === '\f') {
      escaped += '\\f';
    }
    else if (character === '\n') {
      escaped += '\\n';
    }
    else if (character === '\r') {
      escaped += '\\r';
    }
    else if (character === '\t') {
      escaped += '\\t';
    }
    else if (code <= 0x1f || (code >= 0x7f && code <= 0x9f)) {
      escaped += '\\' + code.toString(8).padStart(3, '0');
    }
    else escaped += character;
  }
  return '"' + escaped + '"';
}

function fieldNames(fields: Field[], target: Lang): string[] {
  const used = new Set<string>();
  return fields.map((field) => {
    const preferred = target === 'java' ? safeIdent(field.key) : pascal(field.key);
    return allocateIdentifier(preferred, used, target === 'java' ? JAVA_RESERVED : NO_RESERVED);
  });
}

/** Render target code without ever using a JSON key as a target-language identifier. */
export function renderCode(models: Model[], lang: Lang): string {
  if (!models.length) {
    return '';
  }

  const out: string[] = [];
  if (lang === 'ts') {
    for (const model of models) {
      out.push('export interface ' + model.name + ' {');
      for (const field of model.fields) {
        out.push('  ' + tsPropertyName(field.key) + (field.optional ? '?' : '') + ': ' + mapType(field.type, 'ts'));
      }
      out.push('}', '');
    }
  }
  else if (lang === 'cs') {
    out.push('using System.Collections.Generic;', 'using System.Text.Json.Serialization;', '');
    for (const model of models) {
      const names = fieldNames(model.fields, 'cs');
      out.push('public class ' + model.name, '{');
      model.fields.forEach((field, index) => {
        out.push('    [JsonPropertyName(' + csharpStringLiteral(field.key) + ')]');
        out.push('    public ' + mapType(field.type, 'cs') + ' ' + names[index] + ' { get; set; }');
      });
      out.push('}', '');
    }
  }
  else if (lang === 'java') {
    out.push('import com.fasterxml.jackson.annotation.JsonProperty;', 'import java.util.List;', '');
    for (const model of models) {
      const names = fieldNames(model.fields, 'java');
      out.push('public class ' + model.name + ' {');
      model.fields.forEach((field, index) => {
        out.push('    @JsonProperty(' + javaStringLiteral(field.key) + ')');
        out.push('    private ' + mapType(field.type, 'java') + ' ' + names[index] + ';');
      });
      out.push('');
      model.fields.forEach((field, index) => {
        const type = mapType(field.type, 'java');
        const name = names[index];
        const capitalized = pascal(name);
        out.push('    public ' + type + ' get' + capitalized + '() { return ' + name + '; }');
        out.push('    public void set' + capitalized + '(' + type + ' ' + name + ') { this.' + name + ' = ' + name + '; }');
        out.push('');
      });
      out.push('}', '');
    }
  }
  else {
    for (const model of models) {
      const names = fieldNames(model.fields, 'go');
      out.push('type ' + model.name + ' struct {');
      model.fields.forEach((field, index) => {
        const tag = 'json:' + JSON.stringify(field.key);
        out.push('\t' + names[index] + ' ' + mapType(field.type, 'go') + ' ' + JSON.stringify(tag));
      });
      out.push('}', '');
    }
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
