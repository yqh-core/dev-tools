import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestGet } from '../../functions/api/webstatus.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

function makeRequest(target = 'https://93.184.216.34/') {
  return new Request(`https://digdevbox.com/api/webstatus?url=${encodeURIComponent(target)}`);
}

describe('/api/webstatus redirect trace and response semantics', () => {
  it('keeps an upstream 404 as a received response and records its HEAD hop', async () => {
    const upstream = vi.fn(async () => new Response(null, {
      status: 404,
      headers: {
        'content-type': 'text/plain',
        'x-origin-result': 'not-found',
        'set-cookie': 'session=secret; HttpOnly',
      },
    }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest('https://93.184.216.34/missing') });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload).toMatchObject({
      url: 'https://93.184.216.34/missing',
      status: 404,
      headers: {
        'content-type': 'text/plain',
        'x-origin-result': 'not-found',
      },
      traceState: 'complete',
      hops: [{ url: 'https://93.184.216.34/missing', status: 404, method: 'HEAD' }],
    });
    expect(payload.hops[0].elapsedMs).toEqual(expect.any(Number));
    expect(payload.hops[0].elapsedMs).toBeGreaterThanOrEqual(0);
    expect(payload.totalElapsedMs).toEqual(expect.any(Number));
    expect(payload.headers['set-cookie']).toBeUndefined();
    expect(upstream).toHaveBeenCalledTimes(1);
    expect(upstream.mock.calls[0][1].method).toBe('HEAD');
    expect(upstream.mock.calls[0][1].redirect).toBe('manual');
    expect(upstream.mock.calls[0][1].headers).toEqual({
      'user-agent': 'DigDevBox/1.0 (+https://digdevbox.com/)',
      accept: '*/*',
    });
  });

  it('records GET as the actual method when HEAD throws before a response', async () => {
    const upstream = vi.fn()
      .mockRejectedValueOnce(new Error('HEAD transport failed'))
      .mockResolvedValueOnce(new Response('body', { status: 200, headers: { 'x-final': 'yes' } }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest() });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.status).toBe(200);
    expect(payload.hops).toHaveLength(1);
    expect(payload.hops[0]).toMatchObject({ method: 'GET', status: 200 });
    expect(upstream).toHaveBeenCalledTimes(2);
    expect(upstream.mock.calls.map(call => call[1].method)).toEqual(['HEAD', 'GET']);
  });

  it('keeps a received 405 response as HEAD and does not retry it as GET', async () => {
    const upstream = vi.fn(async () => new Response(null, { status: 405 }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest() });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.status).toBe(405);
    expect(payload.hops).toHaveLength(1);
    expect(payload.hops[0].method).toBe('HEAD');
    expect(upstream).toHaveBeenCalledTimes(1);
  });

  it('records every redirect response and the final response in order', async () => {
    const upstream = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 302, headers: { location: '/final/path' } }))
      .mockResolvedValueOnce(new Response(null, { status: 200, headers: { 'x-final': 'landed' } }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest('https://93.184.216.34/start') });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.url).toBe('https://93.184.216.34/final/path');
    expect(payload.status).toBe(200);
    expect(payload.headers).toEqual({ 'x-final': 'landed' });
    expect(payload.traceState).toBe('complete');
    expect(payload.hops).toHaveLength(2);
    expect(payload.hops[0]).toMatchObject({
      url: 'https://93.184.216.34/start',
      status: 302,
      method: 'HEAD',
      redirectTo: 'https://93.184.216.34/final/path',
    });
    expect(payload.hops[1]).toMatchObject({
      url: 'https://93.184.216.34/final/path',
      status: 200,
      method: 'HEAD',
    });
    expect(upstream).toHaveBeenCalledTimes(2);
    expect(upstream.mock.calls.every(call => call[1].redirect === 'manual')).toBe(true);
  });

  it('revalidates redirect destinations and never fetches a private target', async () => {
    const upstream = vi.fn(async () => new Response(null, {
      status: 302,
      headers: { location: 'http://127.0.0.1/admin' },
    }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest('https://93.184.216.34/start') });
    const payload = await response.json();

    expect(response.status).toBe(403);
    expect(payload.error).toContain('127.0.0.1');
    expect(payload.traceState).toBe('blocked');
    expect(payload.hops).toHaveLength(1);
    expect(upstream).toHaveBeenCalledTimes(1);
    expect(upstream.mock.calls.every(call => !String(call[0]).includes('127.0.0.1'))).toBe(true);
  });

  it('records the last redirect but does not follow beyond three redirects', async () => {
    const upstream = vi.fn(async (url) => {
      const current = new URL(String(url));
      const next = Number(current.pathname.slice(1) || '0') + 1;
      return new Response(null, { status: 302, headers: { location: `/${next}` } });
    });
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest('https://93.184.216.34/0') });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.traceState).toBe('limit');
    expect(payload.status).toBe(302);
    expect(payload.url).toBe('https://93.184.216.34/3');
    expect(payload.hops).toHaveLength(4);
    expect(payload.hops[3]).toMatchObject({
      url: 'https://93.184.216.34/3',
      status: 302,
      redirectTo: 'https://93.184.216.34/4',
    });
    expect(upstream).toHaveBeenCalledTimes(4);
    expect(upstream.mock.calls.at(-1)[0]).toBe('https://93.184.216.34/3');
  });

  it('stops before requesting a repeated normalized URL and reports the loop', async () => {
    const upstream = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 301, headers: { location: '/next#first' } }))
      .mockResolvedValueOnce(new Response(null, { status: 302, headers: { location: '/start#again' } }));
    vi.stubGlobal('fetch', upstream);

    const response = await onRequestGet({ request: makeRequest('https://93.184.216.34/start') });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.traceState).toBe('loop');
    expect(payload.hops).toHaveLength(2);
    expect(payload.hops[1].redirectTo).toBe('https://93.184.216.34/start#again');
    expect(upstream).toHaveBeenCalledTimes(2);
  });

  it('returns no more than 60 final-response headers and never returns Set-Cookie', async () => {
    const headers = new Headers({ 'set-cookie': 'token=private' });
    for (let index = 0; index < 65; index++) {
      headers.set(`x-header-${String(index).padStart(2, '0')}`, `value-${index}`);
    }
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 200, headers })));

    const response = await onRequestGet({ request: makeRequest() });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(Object.keys(payload.headers)).toHaveLength(60);
    expect(payload.headers['set-cookie']).toBeUndefined();
    expect(payload.hops).toHaveLength(1);
  });

  it('keeps partial headers and records a hop when the upstream adapter has no numeric status', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({
      status: null,
      headers: new Headers({ 'x-partial': 'visible' }),
    })));

    const response = await onRequestGet({ request: makeRequest() });
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.status).toBeNull();
    expect(payload.headers).toEqual({ 'x-partial': 'visible' });
    expect(payload.hops).toHaveLength(1);
    expect(payload.hops[0].status).toBeNull();
  });

  it('reports transport failure separately and never invents an upstream hop', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new Error('network unavailable');
    }));

    const response = await onRequestGet({ request: makeRequest() });
    const payload = await response.json();

    expect(response.status).toBe(502);
    expect(payload.status).toBeNull();
    expect(payload.hops).toEqual([]);
    expect(payload.traceState).toBe('error');
    expect(payload.totalElapsedMs).toEqual(expect.any(Number));
    expect(payload.error).toContain('无法连接');
  });
});
