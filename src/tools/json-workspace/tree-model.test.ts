import { describe, expect, it } from 'vitest';
import { jsonPath } from './jsonpath';
import {
  collectJsonTreeExpandablePaths,
  collectJsonTreeMatches,
  flattenVisibleJsonTree,
  initialJsonTreeExpandedPaths,
  jsonTreeChildPath,
} from './tree-model';

describe('JSON tree path generation', () => {
  it('uses dot notation for simple keys and quoted bracket notation for unusual keys', () => {
    expect(jsonTreeChildPath('$', 'users')).toBe('$.users');
    expect(jsonTreeChildPath('$.users', '0', true)).toBe('$.users[0]');
    expect(jsonTreeChildPath('$.users[0]', 'display.name')).toBe('$.users[0]["display.name"]');
    expect(jsonTreeChildPath('$', 'a key')).toBe('$["a key"]');
    expect(jsonTreeChildPath('$', 'quote"key')).toBe('$["quote\\"key"]');
    expect(jsonTreeChildPath('$', 'slash\\key')).toBe('$["slash\\\\key"]');
  });

  it('round-trips dots, whitespace, quotes, backslashes, brackets and control characters', () => {
    const nested = {
      'display.name': {
        'a key': 'Ada',
        'quote"key': 'Grace',
        'slash\\key': true,
        'line\nbreak': 42,
        'items[0]': 'brackets',
      },
    };
    for (const key of Object.keys(nested['display.name'])) {
      const path = jsonTreeChildPath('$["display.name"]', key);
      expect(jsonPath(nested, path)).toEqual([(nested['display.name'] as Record<string, unknown>)[key]]);
    }
  });
});

describe('JSON tree traversal and search', () => {
  const sample = {
    users: [
      { name: 'Ada', active: true },
      { name: 'Grace', active: false },
    ],
    metadata: { environment: 'test' },
  };

  it('finds object keys and primitive values with ancestor paths', () => {
    const keys = collectJsonTreeMatches(sample, 'name');
    expect(keys).toHaveLength(2);
    expect(keys.every(match => match.type === 'key')).toBe(true);
    expect(keys[0].ancestors).toEqual(['$', '$.users', '$.users[0]']);

    const values = collectJsonTreeMatches(sample, 'grace');
    expect(values).toHaveLength(1);
    expect(values[0]).toMatchObject({ path: '$.users[1].name', type: 'value', label: 'Grace' });
  });

  it('returns no results for empty or unmatched queries', () => {
    expect(collectJsonTreeMatches(sample, '   ')).toEqual([]);
    expect(collectJsonTreeMatches(sample, 'missing')).toEqual([]);
  });

  it('flattens only visible branches in depth-first order', () => {
    expect(flattenVisibleJsonTree(sample, new Set(['$'])).map(row => row.path))
      .toEqual(['$', '$.users', '$.metadata']);
    expect(flattenVisibleJsonTree(sample, new Set(['$', '$.users'])).map(row => row.path))
      .toEqual(['$', '$.users', '$.users[0]', '$.users[1]', '$.metadata']);
  });

  it('collects expandable paths and uses a shallow initial view', () => {
    expect(collectJsonTreeExpandablePaths(sample).map(item => item.path))
      .toEqual(['$', '$.users', '$.users[0]', '$.users[1]', '$.metadata']);
    expect([...initialJsonTreeExpandedPaths(sample)])
      .toEqual(['$', '$.users', '$.metadata']);
  });
});
