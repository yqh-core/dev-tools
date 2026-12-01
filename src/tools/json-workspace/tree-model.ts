export type JsonTreeKind = 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';

export interface JsonTreeChild {
  keyName: string
  path: string
  parentPath: string
  value: unknown
  depth: number
}

export interface JsonTreePath {
  path: string
  depth: number
}

export interface JsonTreeVisibleRow extends JsonTreePath {
  parentPath: string | null
  expandable: boolean
}

export interface JsonTreeMatch extends JsonTreePath {
  type: 'key' | 'value'
  label: string
  ancestors: string[]
}

/** Use dot notation only for simple identifiers; quote every other object key. */
export function jsonTreeChildPath(parentPath: string, key: string, parentIsArray = false): string {
  if (parentIsArray && /^\d+$/.test(key)) {
    return `${parentPath}[${key}]`;
  }
  if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)) {
    return `${parentPath}.${key}`;
  }
  return `${parentPath}[${JSON.stringify(key)}]`;
}

export function jsonTreeKind(value: unknown): JsonTreeKind {
  if (value === null) {
    return 'null';
  }
  if (Array.isArray(value)) {
    return 'array';
  }
  return typeof value as JsonTreeKind;
}

export function jsonTreeIsContainer(value: unknown): boolean {
  return Array.isArray(value) || (value !== null && typeof value === 'object');
}

export function jsonTreePreview(value: unknown, maxLength = 140): string {
  let preview: string;

  if (Array.isArray(value)) {
    preview = `Array(${value.length})`;
  }
  else if (value !== null && typeof value === 'object') {
    preview = `Object(${Object.keys(value as Record<string, unknown>).length})`;
  }
  else if (typeof value === 'string') {
    preview = JSON.stringify(value);
  }
  else {
    preview = String(value);
  }

  return preview.length > maxLength ? `${preview.slice(0, maxLength - 1)}…` : preview;
}

export function jsonTreeChildren(value: unknown, parentPath: string, depth: number): JsonTreeChild[] {
  if (Array.isArray(value)) {
    return value.map((child, index) => {
      const key = String(index);
      return {
        keyName: key,
        path: jsonTreeChildPath(parentPath, key, true),
        parentPath,
        value: child,
        depth,
      };
    });
  }

  if (value !== null && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).map(([key, child]) => ({
      keyName: key,
      path: jsonTreeChildPath(parentPath, key),
      parentPath,
      value: child,
      depth,
    }));
  }

  return [];
}

/** Collect expandable branches iteratively without rendering hidden descendants. */
export function collectJsonTreeExpandablePaths(value: unknown): JsonTreePath[] {
  const result: JsonTreePath[] = [];
  const stack: Array<{ value: unknown; path: string; depth: number }> = [
    { value, path: '$', depth: 0 },
  ];

  while (stack.length) {
    const current = stack.pop()!;
    const children = jsonTreeChildren(current.value, current.path, current.depth + 1);

    if (!children.length) {
      continue;
    }

    result.push({ path: current.path, depth: current.depth });

    for (let index = children.length - 1; index >= 0; index--) {
      const child = children[index];
      stack.push({ value: child.value, path: child.path, depth: child.depth });
    }
  }

  return result;
}

/** Search object keys and primitive values; every result includes its collapsed ancestor path. */
export function collectJsonTreeMatches(value: unknown, query: string): JsonTreeMatch[] {
  const needle = query.trim().toLocaleLowerCase();

  if (!needle) {
    return [];
  }

  const matches: JsonTreeMatch[] = [];
  const stack: Array<{ value: unknown; keyName?: string; path: string; depth: number; ancestors: string[] }> = [
    { value, path: '$', depth: 0, ancestors: [] },
  ];

  while (stack.length) {
    const current = stack.pop()!;

    if (current.keyName !== undefined && current.keyName.toLocaleLowerCase().includes(needle)) {
      matches.push({
        path: current.path,
        depth: current.depth,
        type: 'key',
        label: current.keyName,
        ancestors: current.ancestors,
      });
    }

    if (!jsonTreeIsContainer(current.value)) {
      const text = current.value === null ? 'null' : String(current.value);

      if (text.toLocaleLowerCase().includes(needle)) {
        matches.push({
          path: current.path,
          depth: current.depth,
          type: 'value',
          label: text,
          ancestors: current.ancestors,
        });
      }
    }

    const children = jsonTreeChildren(current.value, current.path, current.depth + 1);

    for (let index = children.length - 1; index >= 0; index--) {
      const child = children[index];
      stack.push({
        value: child.value,
        keyName: child.keyName,
        path: child.path,
        depth: child.depth,
        ancestors: [...current.ancestors, current.path],
      });
    }
  }

  return matches;
}

/** Flatten only currently expanded branches for stable depth-first keyboard navigation. */
export function flattenVisibleJsonTree(value: unknown, expandedPaths: ReadonlySet<string>): JsonTreeVisibleRow[] {
  const rows: JsonTreeVisibleRow[] = [];
  const stack: Array<{ value: unknown; path: string; depth: number; parentPath: string | null }> = [
    { value, path: '$', depth: 0, parentPath: null },
  ];

  while (stack.length) {
    const current = stack.pop()!;
    const children = jsonTreeChildren(current.value, current.path, current.depth + 1);
    rows.push({
      path: current.path,
      depth: current.depth,
      parentPath: current.parentPath,
      expandable: children.length > 0,
    });

    if (expandedPaths.has(current.path)) {
      for (let index = children.length - 1; index >= 0; index--) {
        const child = children[index];
        stack.push({
          value: child.value,
          path: child.path,
          depth: child.depth,
          parentPath: current.path,
        });
      }
    }
  }

  return rows;
}

/** Default to the root and its first level; descendants remain lazy until opened. */
export function initialJsonTreeExpandedPaths(value: unknown, maxExpandedDepth = 1): Set<string> {
  const expanded = new Set<string>();
  const stack: Array<{ value: unknown; path: string; depth: number }> = [
    { value, path: '$', depth: 0 },
  ];

  while (stack.length) {
    const current = stack.pop()!;
    const children = jsonTreeChildren(current.value, current.path, current.depth + 1);

    if (!children.length || current.depth > maxExpandedDepth) {
      continue;
    }

    expanded.add(current.path);

    for (let index = children.length - 1; index >= 0; index--) {
      const child = children[index];
      stack.push({ value: child.value, path: child.path, depth: child.depth });
    }
  }

  return expanded;
}
