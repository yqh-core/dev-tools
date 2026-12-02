import { describe, expect, it } from 'vitest';
import type { CollectionRunSummary } from './runner';
import {
  COLLECTION_RUN_HISTORY_CAP,
  COLLECTION_RUN_HISTORY_MAX_BYTES,
  COLLECTION_RUN_HISTORY_RESULT_CAP,
  COLLECTION_RUN_HISTORY_RETENTION_MS,
  clearCollectionRunHistory,
  createCollectionRunHistoryEntry,
  formatCollectionRunHistoryReportText,
  parseCollectionRunHistory,
  pushCollectionRunHistory,
  removeCollectionRunHistoryEntry,
  serializeCollectionRunHistory,
} from './collection-run-history';

const SECRET = 'history-test-secret-value';

function makeSummary(count = 3, now = 10_000): CollectionRunSummary {
  const results = [
    {
      id: 'request-pass',
      name: 'List users',
      method: 'GET',
      url: `https://api.example.test/users?token=${SECRET}`,
      sent: true,
      status: 200,
      elapsedMs: 12,
      passed: true,
      errorOrigin: undefined,
      report: null,
    },
    {
      id: 'request-fail',
      name: `Bearer ${SECRET}`,
      method: 'POST',
      url: 'https://api.example.test/fail',
      sent: true,
      status: 503,
      elapsedMs: 25,
      passed: false,
      errorOrigin: 'assertion' as const,
      report: null,
    },
    {
      id: 'request-not-sent',
      name: 'Missing region',
      method: 'GET',
      url: 'https://api.example.test/{{region}}',
      sent: false,
      status: null,
      elapsedMs: null,
      passed: false,
      errorOrigin: 'local-preflight' as const,
      report: null,
    },
  ];
  return {
    results,
    iterations: [],
    iterationCount: 1,
    dataFile: null,
    total: count,
    sent: 2,
    failed: 2,
    assertionsPassed: 1,
    assertionsTotal: 2,
    scriptTestsPassed: 0,
    scriptTestsTotal: 0,
    scriptErrors: 0,
    totalDurationMs: 37,
    avgResponseMs: 18.5,
    allPassed: false,
    stoppedEarly: false,
    cancelled: false,
    startedAt: now - 37,
    finishedAt: now,
  };
}

function entry(id: string, now = 10_000) {
  return createCollectionRunHistoryEntry({
    id,
    summary: makeSummary(3, now),
    collectionName: `Collection ${SECRET}`,
    environmentName: `QA ${SECRET}`,
    secretValues: [SECRET],
  });
}

describe('Collection Run History', () => {
  it('stores only allow-listed metadata and redacts marked secret values in labels', () => {
    const created = entry('run-1');
    expect(created.collectionName).toBe('Collection [REDACTED]');
    expect(created.environmentName).toBe('QA [REDACTED]');
    expect(created.results[1].name).not.toContain(SECRET);

    expect(Object.keys(created).sort()).toEqual([
      'assertionsPassed', 'assertionsTotal', 'cancelled', 'collectionName', 'durationMs',
      'environmentName', 'failed', 'finishedAt', 'id', 'notSent', 'passed', 'results',
      'resultsTruncated', 'scriptTestsPassed', 'scriptTestsTotal', 'sent', 'startedAt',
      'stoppedEarly', 'total',
    ]);
    expect(Object.keys(created.results[0]).sort()).toEqual([
      'elapsedMs', 'errorOrigin', 'id', 'method', 'name', 'passed', 'sent', 'status',
    ]);

    const serialized = serializeCollectionRunHistory([created]);
    expect(serialized).not.toContain(SECRET);
    expect(serialized).not.toContain('https://');
    expect(serialized).not.toContain('token=');
    expect(serialized).not.toContain('headers');
    expect(serialized).not.toContain('response body');
    expect(serialized).not.toContain('script source');
  });

  it('removes URL and arbitrary query values from labels and rejects unsafe request IDs', () => {
    const summary = makeSummary(3, 10_000);
    summary.results[0].id = 'https://api.example.test/path?token=opaque';
    summary.results[0].name = 'Lookup https://api.example.test/path?tenant=private-value';
    const created = createCollectionRunHistoryEntry({
      id: 'safe-run-id',
      summary,
      collectionName: 'Collection https://private.example.test?account=customer-123',
      environmentName: 'QA?workspace=private-value',
    });
    expect(created.collectionName).toBe('Collection [URL omitted]');
    expect(created.environmentName).toBe('QA?workspace=[REDACTED]');
    expect(created.results[0].id).toBe('request-1');
    expect(created.results[0].name).toBe('Lookup [URL omitted]');
    const serialized = serializeCollectionRunHistory([created]);
    expect(serialized).not.toContain('api.example.test');
    expect(serialized).not.toContain('private.example.test');
    expect(serialized).not.toContain('customer-123');
    expect(serialized).not.toContain('private-value');
    expect(serialized).not.toContain('opaque');
  });

  it('distinguishes passed, failed and not-sent outcomes without storing raw messages', () => {
    const created = entry('run-2');
    expect(created).toMatchObject({ total: 3, sent: 2, passed: 1, failed: 1, notSent: 1 });
    expect(created.results.map(result => [result.sent, result.passed])).toEqual([
      [true, true],
      [true, false],
      [false, false],
    ]);
    expect(created.results[1].errorOrigin).toBe('assertion');
    expect(created.results[2].errorOrigin).toBe('local-preflight');
  });

  it('round-trips a versioned envelope and removes unknown fields on read', () => {
    const created = entry('run-3');
    const raw = JSON.parse(serializeCollectionRunHistory([created])) as Record<string, unknown>;
    const source = raw.entries as Record<string, unknown>[];
    source[0].unexpected = { rawUrl: 'https://do-not-retain.test' };
    const parsed = parseCollectionRunHistory(raw, 10_000);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]).toEqual(created);
    expect(JSON.stringify(parsed)).not.toContain('rawUrl');
  });

  it('drops duplicate, expired, future-dated and malformed entries', () => {
    const now = 50 * 24 * 60 * 60 * 1000;
    const current = entry('current', now - 10);
    const expired = entry('expired', now - COLLECTION_RUN_HISTORY_RETENTION_MS - 1);
    const future = entry('future', now + 10 * 60 * 1000);
    const malformed = { ...current, results: [{ id: 'bad', name: 'bad' }] };
    const parsed = parseCollectionRunHistory({
      version: 1,
      entries: [expired, current, current, future, malformed],
    }, now);
    expect(parsed.map(item => item.id)).toEqual(['current']);
  });

  it('caps retention at 25 newest runs and removes one or all records immutably', () => {
    let records = [entry('old', 100)];
    for (let index = 0; index < COLLECTION_RUN_HISTORY_CAP + 3; index++) {
      records = pushCollectionRunHistory(records, entry(`run-${index}`, 200 + index));
    }
    expect(records).toHaveLength(COLLECTION_RUN_HISTORY_CAP);
    expect(records[0].id).toBe(`run-${COLLECTION_RUN_HISTORY_CAP + 2}`);
    expect(removeCollectionRunHistoryEntry(records, records[0].id)).toHaveLength(COLLECTION_RUN_HISTORY_CAP - 1);
    expect(clearCollectionRunHistory()).toEqual([]);
  });

  it('caps per-run request details and keeps the serialized envelope below the byte budget', () => {
    const base = makeSummary(COLLECTION_RUN_HISTORY_RESULT_CAP + 10);
    const large = {
      ...base,
      total: COLLECTION_RUN_HISTORY_RESULT_CAP + 10,
      results: Array.from({ length: COLLECTION_RUN_HISTORY_RESULT_CAP + 10 }, (_, index) => ({
        ...base.results[0],
        id: `request-${index}`,
        name: 'Long request name '.repeat(8) + index,
      })),
    } as CollectionRunSummary;
    const created = createCollectionRunHistoryEntry({
      id: 'run-large',
      summary: large,
      collectionName: 'Collection',
      environmentName: 'QA',
    });
    expect(created.results).toHaveLength(COLLECTION_RUN_HISTORY_RESULT_CAP);
    expect(created.resultsTruncated).toBe(true);
    const serialized = serializeCollectionRunHistory(Array.from({ length: COLLECTION_RUN_HISTORY_CAP }, (_, i) => ({
      ...created,
      id: `large-${i}`,
    })));
    expect(new TextEncoder().encode(serialized).length).toBeLessThanOrEqual(COLLECTION_RUN_HISTORY_MAX_BYTES);
  });

  it('exports only safe history metadata and labels the report read-only', () => {
    const report = formatCollectionRunHistoryReportText(entry('run-export'));
    expect(report).toContain('PASS · GET · List users');
    expect(report).toContain('FAIL · POST');
    expect(report).toContain('NOT SENT · GET');
    expect(report).toContain('read-only historical summary');
    expect(report).toContain('Running the collection again requires a separate Run action');
    expect(report).not.toContain(SECRET);
    expect(report).not.toContain('https://');
    expect(report).not.toContain('token=');
  });
});
