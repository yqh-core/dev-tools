import { describe, expect, it } from 'vitest';
import { inspectSeoRouteInventory } from './route-inventory';

describe('inspectSeoRouteInventory', () => {
  it('accepts distinct static, tool, guide and app-shell routes', () => {
    const result = inspectSeoRouteInventory([
      { kind: 'static', routes: [{ path: '/' }, { path: '/about' }] },
      { kind: 'tool', routes: [{ path: '/json-prettify' }] },
      { kind: 'guide', routes: [{ path: '/guides/json-prettify' }] },
      { kind: 'app', routes: [{ path: '/api-studio', robots: 'noindex,follow' }] },
    ]);

    expect(result).toEqual({ total: 5, invalid: [], collisions: [] });
  });

  it('detects a collision between different output registries', () => {
    const result = inspectSeoRouteInventory([
      { kind: 'tool', routes: [{ path: '/api-studio' }] },
      { kind: 'app', routes: [{ path: '/api-studio', robots: 'noindex,follow' }] },
    ]);

    expect(result.invalid).toEqual([]);
    expect(result.collisions).toEqual([
      {
        path: '/api-studio/',
        owners: [
          { kind: 'tool', path: '/api-studio' },
          { kind: 'app', path: '/api-studio' },
        ],
      },
    ]);
  });

  it('detects canonical slash aliases before they can write the same output path', () => {
    const result = inspectSeoRouteInventory([
      { kind: 'static', routes: [{ path: '/about' }] },
      { kind: 'tool', routes: [{ path: '/about/' }] },
    ]);

    expect(result.collisions[0]?.path).toBe('/about/');
  });

  it('rejects relative, query-bearing, fragment-bearing and ambiguous paths', () => {
    const result = inspectSeoRouteInventory([
      {
        kind: 'tool',
        routes: [
          { path: 'relative' },
          { path: '/tool?mode=1' },
          { path: '/tool#example' },
          { path: '/double//slash' },
          { path: '/dot/../segment' },
        ],
      },
    ]);

    expect(result.total).toBe(0);
    expect(result.invalid).toHaveLength(5);
    expect(result.collisions).toEqual([]);
  });

  it('rejects encoded dot segments, encoded separators, backslashes and malformed escapes', () => {
    const unsafePaths = [
      '/safe/%2e/',
      '/safe/%2e%2e/admin',
      '/safe/%2Fadmin',
      '/safe/%5cadmin',
      '/safe\\admin',
      '/safe/%',
    ];
    const result = inspectSeoRouteInventory([
      { kind: 'tool', routes: unsafePaths.map(path => ({ path })) },
    ]);

    expect(result.total).toBe(0);
    expect(result.invalid.map(item => item.path)).toEqual(unsafePaths);
    expect(result.collisions).toEqual([]);
  });

  it('requires noindex,follow for client-rendered app routes', () => {
    const result = inspectSeoRouteInventory([
      {
        kind: 'app',
        routes: [
          { path: '/api-studio', robots: 'index,follow' },
          { path: '/private-workspace', robots: 'noindex,nofollow' },
        ],
      },
    ]);

    expect(result.total).toBe(2);
    expect(result.invalid).toEqual([
      {
        kind: 'app',
        path: '/api-studio',
        reason: 'app routes must declare both noindex and follow robots directives',
      },
      {
        kind: 'app',
        path: '/private-workspace',
        reason: 'app routes must declare both noindex and follow robots directives',
      },
    ]);
  });

  it('accepts the root route as the unique canonical root', () => {
    const result = inspectSeoRouteInventory([
      { kind: 'static', routes: [{ path: '/' }] },
    ]);

    expect(result).toEqual({ total: 1, invalid: [], collisions: [] });
  });
});
