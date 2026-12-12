import { describe, expect, it, vi } from 'vitest';
import { type Assertion, makeAssertion } from './assertions';
import { type RunnerPayload, type RunnerResponse, type SendFn, formatCollectionReportText, runCollection, runCollectionTree } from './runner';
import type { SavedRequest } from './store';
import { addFolder, addRequest, findRequestNode, updateFolderAuth } from './collection-tree';
import type { CollectionNode } from './collection-tree';

function resp(patch: Partial<RunnerResponse> = {}): RunnerResponse {
  return { url: 'https://x.test/', status: 200, statusText: 'OK', headers: { 'content-type': 'application/json' }, body: '{"ok":true,"id":42}', elapsedMs: 100, ...patch };
}

let seq = 0;
function saved(name: string, patch: Partial<SavedRequest['request']> = {}, assertions?: Assertion[]): SavedRequest {
  seq += 1;
  return {
    id: `s-${seq}`,
    name,
    request: { method: 'GET', url: `https://x.test/${name}`, headers: [], body: '', ...patch },
    createdAt: 1,
    updatedAt: 1,
    ...(assertions === undefined ? {} : { assertions }),
  };
}
function req() {
  return { method: 'GET', url: 'https://x.test/', headers: [], body: '' };
}

function statusAssertion(expected: string): Assertion {
  return { ...makeAssertion(`a-${seq}-${expected}`, 'status'), operator: 'eq', expected };
}

type RelayFailureMeta = { kind: 'network' } | { kind: 'http'; status: number } | { kind: 'unreadable' };
function relayError(message: string, failure: RelayFailureMeta, retryable: boolean): Error {
  const error = new Error(message) as Error & { retryable?: boolean; relayFailure?: RelayFailureMeta };
  error.retryable = retryable;
  error.relayFailure = failure;
  return error;
}

function tick() {
  let t = 1000;
  return () => (t += 10);
}

describe('runCollection core', () => {
  it('runs requests in order, substitutes vars, and runs each request assertions', async () => {
    const calls: string[] = [];
    const send: SendFn = async (p) => {
      calls.push(p.url);
      return resp({ url: p.url });
    };
    const list = [
      saved('first', { url: 'https://{{host}}/a' }, [statusAssertion('200')]),
      saved('second', {}, [{ ...makeAssertion('j', 'json'), target: '$.id', operator: 'eq', expected: '42' }]),
    ];
    const sum = await runCollection(list, { host: 'x.test' }, send, { now: tick() });
    expect(calls).toEqual(['https://x.test/a', 'https://x.test/second']);
    expect(sum.total).toBe(2);
    expect(sum.sent).toBe(2);
    expect(sum.failed).toBe(0);
    expect(sum.allPassed).toBe(true);
    expect(sum.assertionsTotal).toBe(2);
    expect(sum.assertionsPassed).toBe(2);
    expect(sum.results[1].report?.results[0].passed).toBe(true);
  });

  it('request with no assertions passes when sent (Postman semantics)', async () => {
    const send: SendFn = async () => resp({ status: 404 });
    const sum = await runCollection([saved('no-tests')], {}, send, { now: tick() });
    expect(sum.results[0].passed).toBe(true);
    expect(sum.results[0].report?.total).toBe(0);
    expect(sum.allPassed).toBe(true);
  });

  it('failed assertion marks request failed and aggregates', async () => {
    const send: SendFn = async () => resp({ status: 200 });
    const sum = await runCollection([saved('bad', {}, [statusAssertion('500')])], {}, send, { now: tick() });
    expect(sum.results[0].passed).toBe(false);
    expect(sum.results[0].errorOrigin).toBe('assertion');
    expect(sum.results[0].retryable).toBe(false);
    expect(sum.failed).toBe(1);
    expect(sum.assertionsPassed).toBe(0);
    expect(sum.allPassed).toBe(false);
  });

  it('does not send collection requests while an auth field collides with a manual header', async () => {
    const send = vi.fn(async (_payload: RunnerPayload): Promise<RunnerResponse> => resp());
    const request = saved('manual-auth-collision', {
      headers: [{ name: 'Authorization', value: 'Manual credential' }],
      auth: { type: 'bearer', token: '{{API_TOKEN}}' },
    });
    const summary = await runCollection([request], { API_TOKEN: 'secret' }, send, { now: tick(), stopOnError: false });
    expect(send).not.toHaveBeenCalled();
    expect(summary.results[0].sent).toBe(false);
    expect(summary.results[0].error).toContain('conflicts with a manually configured field');
    expect(summary.results[0].errorOrigin).toBe('local-preflight');
    expect(summary.results[0].retryable).toBe(false);
  });

  it('missing variables → not sent, failed, readable error (negative control)', async () => {
    const send = vi.fn(async (_p: RunnerPayload): Promise<RunnerResponse> => resp());
    const sum = await runCollection([saved('missing', { url: 'https://{{nope}}/x' })], {}, send, { now: tick(), stopOnError: false });
    expect(send).not.toHaveBeenCalled();
    expect(sum.results[0].sent).toBe(false);
    expect(sum.results[0].passed).toBe(false);
    expect(sum.results[0].error).toContain('Missing variables: nope');
    expect(sum.results[0].errorOrigin).toBe('local-preflight');
    expect(sum.results[0].retryable).toBe(false);
  });

  it('masks generated API-key query values in progress callbacks but sends the real payload', async () => {
    const starts: string[] = [];
    const sent: string[] = [];
    const request = saved('query-auth', {
      url: 'https://api.example.test/items?lang=en',
      auth: { type: 'api-key-query', key: 'client_key', value: '{{CLIENT_KEY}}' },
    });
    const sum = await runCollection([request], { CLIENT_KEY: 'real-secret' }, async (payload) => {
      sent.push(payload.url);
      return resp({ url: payload.url });
    }, {
      now: tick(),
      onRequestStart: entry => starts.push(entry.url),
    });
    expect(starts[0]).toBe('https://api.example.test/items?lang=en&client_key=[REDACTED]');
    expect(starts[0]).not.toContain('real-secret');
    expect(sent[0]).toBe('https://api.example.test/items?lang=en&client_key=real-secret');
    expect(sum.sent).toBe(1);
  });

  it('redacts literal auth credentials from collection assertion values and visible reports', async () => {
    const secret = 'literal-auth-secret';
    const request = saved('echo-auth', {
      auth: { type: 'bearer', token: secret },
    }, [{ ...makeAssertion('echo', 'json'), target: '$.token', operator: 'eq', expected: 'not-the-secret' }]);
    const summary = await runCollection([request], {}, async payload => resp({
      url: payload.url,
      body: JSON.stringify({ token: secret }),
    }), { now: tick() });
    const result = summary.results[0];
    expect(result.report?.results[0].passed).toBe(false);
    expect(result.report?.results[0].actual).toBe('[REDACTED]');
    expect(result.report?.results[0].message).not.toContain(secret);
    expect(formatCollectionReportText(summary)).not.toContain(secret);
  });

  it('redacts literal auth credentials from collection send errors', async () => {
    const secret = 'literal-error-secret';
    const request = saved('error-auth', {
      auth: { type: 'bearer', token: secret },
    });
    const summary = await runCollection([request], {}, async () => {
      throw new Error(`Upstream rejected Bearer ${secret}`);
    }, { now: tick(), stopOnError: false });
    expect(summary.results[0].error).toBe('Upstream rejected Bearer [REDACTED]');
    expect(summary.results[0].errorOrigin).toBe('execution');
    expect(summary.results[0].retryable).toBe(false);
  });

  it('send rejection is captured as error, not a crash (negative control)', async () => {
    const send: SendFn = async () => {
      throw new Error('network down');
    };
    const sum = await runCollection([saved('boom')], {}, send, { now: tick(), stopOnError: false });
    expect(sum.results[0].sent).toBe(false);
    expect(sum.results[0].error).toBe('network down');
    expect(sum.failed).toBe(1);
  });

  it('classifies API relay failures using safe metadata and never retries automatically', async () => {
    const network = await runCollection([saved('network')], {}, async () => {
      throw relayError('relay unavailable', { kind: 'network' }, true);
    }, { now: tick(), stopOnError: false });
    expect(network.results[0]).toMatchObject({ sent: false, errorOrigin: 'browser-network', retryable: true });

    const rateLimited = await runCollection([saved('rate-limited')], {}, async () => {
      throw relayError('relay returned 429', { kind: 'http', status: 429 }, true);
    }, { now: tick(), stopOnError: false });
    expect(rateLimited.results[0]).toMatchObject({ sent: false, errorOrigin: 'relay-http', errorStatus: 429, retryable: true });

    const unreadable = await runCollection([saved('unreadable')], {}, async () => {
      throw relayError('unreadable relay response', { kind: 'unreadable' }, false);
    }, { now: tick(), stopOnError: false });
    expect(unreadable.results[0]).toMatchObject({ sent: false, errorOrigin: 'relay-unreadable', retryable: false });

    const upstream503 = await runCollection([saved('upstream-503')], {}, async () => resp({ status: 503, statusText: 'Service Unavailable' }), { now: tick() });
    expect(upstream503.results[0]).toMatchObject({ sent: true, status: 503, passed: true });
    expect(upstream503.results[0].errorOrigin).toBeUndefined();
    expect(upstream503.results[0].retryable).toBeUndefined();
  });

  it('empty collection yields vacuous pass with zero stats', async () => {
    const sum = await runCollection([], {}, async () => resp(), { now: tick() });
    expect(sum.total).toBe(0);
    expect(sum.allPassed).toBe(true);
    expect(sum.avgResponseMs).toBeNull();
  });
});

describe('runCollection control flow', () => {
  it('stopOnError default true halts after a send failure', async () => {
    const send = vi.fn(async (_p: RunnerPayload): Promise<RunnerResponse> => {
      throw new Error('down');
    });
    const sum = await runCollection([saved('a'), saved('b'), saved('c')], {}, send, { now: tick() });
    expect(send).toHaveBeenCalledTimes(1);
    expect(sum.results.length).toBe(1);
    expect(sum.stoppedEarly).toBe(true);
    expect(sum.total).toBe(3);
  });

  it('stopOnError false continues past send failure', async () => {
    let n = 0;
    const send: SendFn = async () => {
      n += 1;
      if (n === 1) {
        throw new Error('down');
      }
      return resp();
    };
    const sum = await runCollection([saved('a'), saved('b')], {}, send, { now: tick(), stopOnError: false });
    expect(sum.results.length).toBe(2);
    expect(sum.sent).toBe(1);
    expect(sum.stoppedEarly).toBe(false);
  });

  it('stopOnFailure halts after an assertion failure but not by default', async () => {
    const send: SendFn = async () => resp({ status: 200 });
    const list = [saved('a', {}, [statusAssertion('500')]), saved('b')];
    const cont = await runCollection(list, {}, send, { now: tick() });
    expect(cont.results.length).toBe(2);
    const halt = await runCollection(list, {}, send, { now: tick(), stopOnFailure: true });
    expect(halt.results.length).toBe(1);
    expect(halt.stoppedEarly).toBe(true);
  });

  it('does not mark the run stopped early when the final planned request fails', async () => {
    const send: SendFn = async () => resp({ status: 200 });
    const missingLast = await runCollection([
      saved('first'),
      saved('last-missing', { url: 'https://{{missing}}/endpoint' }),
    ], {}, send, { now: tick() });
    expect(missingLast.results).toHaveLength(2);
    expect(missingLast.results[1].sent).toBe(false);
    expect(missingLast.stoppedEarly).toBe(false);

    const assertionFailureLast = await runCollection([
      saved('first'),
      saved('last-assertion-failure', {}, [statusAssertion('500')]),
    ], {}, send, { now: tick(), stopOnFailure: true });
    expect(assertionFailureLast.results).toHaveLength(2);
    expect(assertionFailureLast.results[1].sent).toBe(true);
    expect(assertionFailureLast.results[1].passed).toBe(false);
    expect(assertionFailureLast.stoppedEarly).toBe(false);
  });

  it('delay sleeps between requests but not after the last', async () => {
    const sleeps: number[] = [];
    const send: SendFn = async () => resp();
    await runCollection([saved('a'), saved('b'), saved('c')], {}, send, {
      now: tick(),
      delayMs: 250,
      sleep: async (ms) => {
        sleeps.push(ms);
      },
    });
    expect(sleeps).toEqual([250, 250]);
  });

  it('cancel signal stops before next request and flags cancelled', async () => {
    const signal = { aborted: false };
    const send: SendFn = async () => {
      signal.aborted = true;
      return resp();
    };
    const sum = await runCollection([saved('a'), saved('b')], {}, send, { now: tick(), signal });
    expect(sum.results.length).toBe(1);
    expect(sum.cancelled).toBe(true);
    expect(sum.allPassed).toBe(false);
  });

  it('onProgress fires once per executed request with index/total', async () => {
    const seen: [number, number][] = [];
    const send: SendFn = async () => resp();
    await runCollection([saved('a'), saved('b')], {}, send, { now: tick(), onProgress: (_r, i, t) => seen.push([i, t]) });
    expect(seen).toEqual([[0, 2], [1, 2]]);
  });

  it('announces each request after substitution and before sending it', async () => {
    const events: string[] = [];
    const send: SendFn = async (payload) => {
      events.push(`send:${payload.method}:${payload.url}`);
      return resp({ url: payload.url });
    };
    await runCollection([saved('first'), saved('second')], {}, send, {
      now: tick(),
      onRequestStart: (request, index, total) => {
        events.push(`start:${index + 1}/${total}:${request.name}:${request.method}:${request.url}`);
      },
    });
    expect(events).toEqual([
      'start:1/2:first:GET:https://x.test/first',
      'send:GET:https://x.test/first',
      'start:2/2:second:GET:https://x.test/second',
      'send:GET:https://x.test/second',
    ]);
  });

  it('computes duration and average response time', async () => {
    let t = 1000;
    const now = () => t;
    const send: SendFn = async () => {
      t += 50;
      return resp({ elapsedMs: t === 1050 ? 100 : 300 });
    };
    const sum = await runCollection([saved('a'), saved('b')], {}, send, { now });
    expect(sum.totalDurationMs).toBe(100);
    expect(sum.avgResponseMs).toBe(200);
  });
});

describe('runCollectionTree authentication inheritance', () => {
  it('sends the nearest parent profile without mutating the saved request', async () => {
    let tree: CollectionNode = { id: 'root', name: 'API', auth: { type: 'bearer', token: 'root-token' }, items: [] };
    tree = addFolder(tree, null, 'Admin', 'admin').tree!;
    tree = updateFolderAuth(tree, 'admin', { type: 'basic', username: 'svc', password: 'folder-pass' }).tree;
    tree = addRequest(tree, 'admin', { id: 'health', name: 'Health', request: { method: 'GET', url: 'https://api.example.test/health', headers: [], body: '' } }).tree!;
    const sent: RunnerPayload[] = [];
    const send: SendFn = async (payload) => {
      sent.push(payload);
      return resp();
    };
    const summary = await runCollectionTree(tree, {}, send);
    expect(summary.sent).toBe(1);
    expect(sent).toHaveLength(1);
    expect(sent[0].headers).toContainEqual({ name: 'Authorization', value: 'Basic c3ZjOmZvbGRlci1wYXNz' });
    expect(findRequestNode(tree, 'health')?.request.auth).toBeUndefined();
  });

  it('fails closed on an unsupported inherited auth profile without calling Relay', async () => {
    let tree: CollectionNode = { id: 'root', name: 'API', auth: { type: 'bearer', token: 'root-token' }, items: [] };
    tree = addFolder(tree, null, 'OAuth', 'oauth').tree!;
    tree = updateFolderAuth(tree, 'oauth', undefined, 'Unsupported OAuth2 authentication.').tree;
    tree = addRequest(tree, 'oauth', { id: 'protected', name: 'Protected', request: req() }).tree!;
    const sent: RunnerPayload[] = [];
    const send: SendFn = async (payload) => {
      sent.push(payload);
      return resp();
    };
    const summary = await runCollectionTree(tree, {}, send);
    expect(summary.sent).toBe(0);
    expect(summary.results[0].sent).toBe(false);
    expect(summary.results[0].error).toContain('Unsupported OAuth2');
    expect(sent).toHaveLength(0);
  });
});

describe('formatCollectionReportText', () => {
  it('renders summary, per-request and per-assertion lines without credentials', async () => {
    const send: SendFn = async () => resp({ status: 200 });
    const sum = await runCollection([
      saved('ok', {}, [statusAssertion('200')]),
      saved('bad', {}, [statusAssertion('500')]),
    ], {}, send, { now: tick(), stopOnError: false });
    const text = formatCollectionReportText(sum);
    expect(text).toContain('Requests: 2/2 sent, 1 failed');
    expect(text).toContain('Assertions: 1/2 passed');
    expect(text).toContain('FAILURES PRESENT');
    expect(text).toContain('[1] PASS ok');
    expect(text).toContain('[2] FAIL bad');
    expect(text).toContain('[FAIL] Status equals 500');
    expect(text).not.toContain('content-type');
  });

  it('labels the marked-secret redaction boundary even when the secret is not otherwise present in report fields', async () => {
    const sum = await runCollection([saved('safe', { url: 'https://x.test/safe' })], {}, async () => resp(), { now: tick() });
    const report = formatCollectionReportText(sum, { secretValues: ['marked-secret-value'] });

    expect(report).toContain('[REDACTED-Secret]');
    expect(report).not.toContain('marked-secret-value');
    expect(report).toContain('matching text is replaced');
  });

  it('replaces a marked secret when it appears in a reported URL', async () => {
    const secret = 'marked-secret-value';
    const sum = await runCollection([saved('secret', { url: `https://x.test/items?token=${secret}` })], {}, async payload => resp({ url: payload.url }), { now: tick() });
    const report = formatCollectionReportText(sum, { secretValues: [secret] });

    expect(report).not.toContain(secret);
    expect(report).toContain('[REDACTED-Secret]');
  });

  it('empty collection report says so', async () => {
    const sum = await runCollection([], {}, async () => resp(), { now: tick() });
    expect(formatCollectionReportText(sum)).toContain('(collection is empty)');
  });
});
