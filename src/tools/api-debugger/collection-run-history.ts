import { redactMarkedSecrets } from './request-history';
import type { CollectionRunSummary, RunnerErrorOrigin } from './runner';

export const COLLECTION_RUN_HISTORY_KEY = ['api-studio', 'collection-run-history'].join(':');
export const COLLECTION_RUN_HISTORY_VERSION = 1;
export const COLLECTION_RUN_HISTORY_CAP = 25;
export const COLLECTION_RUN_HISTORY_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
export const COLLECTION_RUN_HISTORY_RESULT_CAP = 100;
export const COLLECTION_RUN_HISTORY_MAX_BYTES = 512 * 1024;

export interface CollectionRunHistoryResult {
  id: string
  name: string
  method: string
  status: number | null
  elapsedMs: number | null
  sent: boolean
  passed: boolean
  errorOrigin: RunnerErrorOrigin | null
}

export interface CollectionRunHistoryEntry {
  id: string
  startedAt: number
  finishedAt: number
  durationMs: number
  collectionName: string
  environmentName: string
  total: number
  sent: number
  passed: number
  failed: number
  notSent: number
  assertionsPassed: number
  assertionsTotal: number
  scriptTestsPassed: number
  scriptTestsTotal: number
  stoppedEarly: boolean
  cancelled: boolean
  resultsTruncated: boolean
  results: CollectionRunHistoryResult[]
}

const METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);
const ERROR_ORIGINS = new Set<RunnerErrorOrigin>([
  'local-preflight',
  'browser-network',
  'relay-http',
  'relay-unreadable',
  'execution',
  'script',
  'assertion',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 100_000;
}

function safeLabel(value: unknown, secretValues: string[] = []): string {
  if (typeof value !== 'string') {
    return '';
  }
  return redactMarkedSecrets(value, secretValues)
    .replace(/https?:\/\/[^\s"'<>]+/gi, '[URL omitted]')
    .replace(/([?&][A-Za-z0-9_.~-]+)=([^&#\s]*)/g, '$1=[REDACTED]')
    .replace(/\b(Bearer\s+)[^\s,;]+/gi, '$1[REDACTED]')
    .replace(/\b((?:authorization|api[-_ ]?key|access[-_ ]?key|token|secret|password|passwd|credential)\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi, '$1[REDACTED]')
    .replace(/([?&](?:access_token|api_key|token|secret|password|signature)=)[^&#\s]*/gi, '$1[REDACTED]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

function safeRequestId(value: unknown, index: number): string {
  if (typeof value !== 'string') {
    return `request-${index + 1}`;
  }
  const id = value.trim();
  return /^[A-Za-z0-9_-]{1,128}$/.test(id) ? id : `request-${index + 1}`;
}

function safeStatus(value: unknown): number | null {
  return Number.isInteger(value) && typeof value === 'number' && value >= 100 && value <= 599
    ? value
    : null;
}

function safeElapsed(value: unknown): number | null {
  return isFiniteNumber(value) && value >= 0 && value <= 60 * 60 * 1000
    ? Math.round(value)
    : null;
}

function safeMethod(value: unknown): string {
  if (typeof value !== 'string') {
    return 'OTHER';
  }
  const method = value.toUpperCase();
  return METHODS.has(method) ? method : 'OTHER';
}

function safeOrigin(value: unknown): RunnerErrorOrigin | null {
  return typeof value === 'string' && ERROR_ORIGINS.has(value as RunnerErrorOrigin)
    ? value as RunnerErrorOrigin
    : null;
}

function makeResult(
  result: CollectionRunSummary['results'][number],
  index: number,
  secretValues: string[] = [],
): CollectionRunHistoryResult {
  return {
    id: safeRequestId(result.id, index),
    name: safeLabel(result.name, secretValues) || 'Unnamed request',
    method: safeMethod(result.method),
    status: safeStatus(result.status),
    elapsedMs: safeElapsed(result.elapsedMs),
    sent: result.sent === true,
    passed: result.sent === true && result.passed === true,
    errorOrigin: safeOrigin(result.errorOrigin),
  };
}

/**
 * Create a deliberately small, allow-listed record. URLs, headers, bodies,
 * response data, raw errors, scripts and environment values are never copied.
 */
export function createCollectionRunHistoryEntry(input: {
  id: string
  summary: CollectionRunSummary
  collectionName: string
  environmentName: string
  secretValues?: string[]
}): CollectionRunHistoryEntry {
  const { summary } = input;
  const allResults = summary.results;
  const results = allResults
    .slice(0, COLLECTION_RUN_HISTORY_RESULT_CAP)
    .map((result, index) => makeResult(result, index, input.secretValues ?? []));
  const sent = allResults.filter(result => result.sent).length;

  return {
    id: /^[A-Za-z0-9_-]{1,128}$/.test(input.id) ? input.id : `run-${summary.startedAt}-${summary.finishedAt}`,
    startedAt: summary.startedAt,
    finishedAt: summary.finishedAt,
    durationMs: Math.max(0, Math.round(summary.totalDurationMs)),
    collectionName: safeLabel(input.collectionName, input.secretValues) || 'Collection',
    environmentName: safeLabel(input.environmentName, input.secretValues) || 'Default',
    total: Math.max(0, Math.floor(summary.total)),
    sent,
    passed: allResults.filter(result => result.sent && result.passed).length,
    failed: allResults.filter(result => result.sent && !result.passed).length,
    notSent: allResults.filter(result => !result.sent).length,
    assertionsPassed: Math.max(0, Math.floor(summary.assertionsPassed)),
    assertionsTotal: Math.max(0, Math.floor(summary.assertionsTotal)),
    scriptTestsPassed: Math.max(0, Math.floor(summary.scriptTestsPassed)),
    scriptTestsTotal: Math.max(0, Math.floor(summary.scriptTestsTotal)),
    stoppedEarly: summary.stoppedEarly,
    cancelled: summary.cancelled,
    resultsTruncated: allResults.length > COLLECTION_RUN_HISTORY_RESULT_CAP,
    results,
  };
}

function parseResult(value: unknown, index: number): CollectionRunHistoryResult | null {
  if (!isRecord(value)
    || typeof value.id !== 'string'
    || value.id.length === 0
    || value.id.length > 128
    || !/^[A-Za-z0-9_-]{1,128}$/.test(value.id)
    || typeof value.name !== 'string'
    || value.name.length > 500
    || typeof value.sent !== 'boolean'
    || typeof value.passed !== 'boolean'
    || (value.passed && !value.sent)
    || !(value.status === null || safeStatus(value.status) !== null)
    || !(value.elapsedMs === null || safeElapsed(value.elapsedMs) !== null)
    || !(value.errorOrigin === null || safeOrigin(value.errorOrigin) !== null)) {
    return null;
  }

  return {
    id: value.id.slice(0, 128) || `request-${index + 1}`,
    name: safeLabel(value.name) || 'Unnamed request',
    method: safeMethod(value.method),
    status: safeStatus(value.status),
    elapsedMs: safeElapsed(value.elapsedMs),
    sent: value.sent,
    passed: value.sent && value.passed,
    errorOrigin: safeOrigin(value.errorOrigin),
  };
}

/** Versioned parser rejects malformed, duplicated, expired and future-dated runs. */
export function parseCollectionRunHistory(raw: unknown, now = Date.now()): CollectionRunHistoryEntry[] {
  if (!isRecord(raw) || raw.version !== COLLECTION_RUN_HISTORY_VERSION || !Array.isArray(raw.entries)) {
    return [];
  }

  const seen = new Set<string>();
  const entries: CollectionRunHistoryEntry[] = [];
  for (const candidate of raw.entries) {
    if (!isRecord(candidate)
      || typeof candidate.id !== 'string'
      || candidate.id.length === 0
      || candidate.id.length > 128
      || !/^[A-Za-z0-9_-]{1,128}$/.test(candidate.id)
      || !isFiniteNumber(candidate.startedAt)
      || !isFiniteNumber(candidate.finishedAt)
      || candidate.startedAt > now + 5 * 60 * 1000
      || candidate.finishedAt > now + 5 * 60 * 1000
      || candidate.finishedAt < candidate.startedAt
      || now - candidate.finishedAt > COLLECTION_RUN_HISTORY_RETENTION_MS
      || !isFiniteNumber(candidate.durationMs)
      || candidate.durationMs < 0
      || candidate.durationMs > 24 * 60 * 60 * 1000
      || typeof candidate.collectionName !== 'string'
      || candidate.collectionName.length > 500
      || typeof candidate.environmentName !== 'string'
      || candidate.environmentName.length > 500
      || !isCount(candidate.total)
      || !isCount(candidate.sent)
      || !isCount(candidate.passed)
      || !isCount(candidate.failed)
      || !isCount(candidate.notSent)
      || !isCount(candidate.assertionsPassed)
      || !isCount(candidate.assertionsTotal)
      || !isCount(candidate.scriptTestsPassed)
      || !isCount(candidate.scriptTestsTotal)
      || candidate.passed + candidate.failed > candidate.sent
      || candidate.sent + candidate.notSent > candidate.total
      || candidate.sent > candidate.total
      || candidate.notSent > candidate.total
      || candidate.assertionsPassed > candidate.assertionsTotal
      || candidate.scriptTestsPassed > candidate.scriptTestsTotal
      || typeof candidate.stoppedEarly !== 'boolean'
      || typeof candidate.cancelled !== 'boolean'
      || typeof candidate.resultsTruncated !== 'boolean'
      || !Array.isArray(candidate.results)
      || candidate.results.length > 10_000
      || seen.has(candidate.id)) {
      continue;
    }

    const parsedResults = candidate.results.map((result, index) => parseResult(result, index));
    if (parsedResults.includes(null)) {
      continue;
    }
    const results = (parsedResults as CollectionRunHistoryResult[]).slice(0, COLLECTION_RUN_HISTORY_RESULT_CAP);
    const resultsTruncated = candidate.resultsTruncated || candidate.results.length > COLLECTION_RUN_HISTORY_RESULT_CAP;
    if (results.length > candidate.total) {
      continue;
    }

    seen.add(candidate.id);
    entries.push({
      id: candidate.id,
      startedAt: candidate.startedAt,
      finishedAt: candidate.finishedAt,
      durationMs: Math.round(candidate.durationMs),
      collectionName: safeLabel(candidate.collectionName) || 'Collection',
      environmentName: safeLabel(candidate.environmentName) || 'Default',
      total: candidate.total,
      sent: candidate.sent,
      passed: candidate.passed,
      failed: candidate.failed,
      notSent: candidate.notSent,
      assertionsPassed: candidate.assertionsPassed,
      assertionsTotal: candidate.assertionsTotal,
      scriptTestsPassed: candidate.scriptTestsPassed,
      scriptTestsTotal: candidate.scriptTestsTotal,
      stoppedEarly: candidate.stoppedEarly,
      cancelled: candidate.cancelled,
      resultsTruncated,
      results,
    });
  }

  return entries.sort((a, b) => b.startedAt - a.startedAt).slice(0, COLLECTION_RUN_HISTORY_CAP);
}

export function pushCollectionRunHistory(
  entries: CollectionRunHistoryEntry[],
  entry: CollectionRunHistoryEntry,
): CollectionRunHistoryEntry[] {
  return [entry, ...entries.filter(existing => existing.id !== entry.id)].slice(0, COLLECTION_RUN_HISTORY_CAP);
}

export function removeCollectionRunHistoryEntry(
  entries: CollectionRunHistoryEntry[],
  id: string,
): CollectionRunHistoryEntry[] {
  return entries.filter(entry => entry.id !== id);
}

export function clearCollectionRunHistory(): CollectionRunHistoryEntry[] {
  return [];
}

function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

/** Keep storage bounded even when collections contain many long request labels. */
export function serializeCollectionRunHistory(entries: CollectionRunHistoryEntry[]): string {
  let retained = entries.slice(0, COLLECTION_RUN_HISTORY_CAP);
  let serialized = JSON.stringify({ version: COLLECTION_RUN_HISTORY_VERSION, entries: retained });
  while (retained.length && byteLength(serialized) > COLLECTION_RUN_HISTORY_MAX_BYTES) {
    retained = retained.slice(0, -1);
    serialized = JSON.stringify({ version: COLLECTION_RUN_HISTORY_VERSION, entries: retained });
  }
  return serialized;
}

/** Export uses only retained safe metadata; it cannot reconstruct a request or resend it. */
export function formatCollectionRunHistoryReportText(entry: CollectionRunHistoryEntry): string {
  const lines = [
    'API Studio · Collection run history',
    `Run ID: ${entry.id}`,
    `Collection: ${entry.collectionName}`,
    `Environment: ${entry.environmentName}`,
    `Started: ${new Date(entry.startedAt).toISOString()}`,
    `Finished: ${new Date(entry.finishedAt).toISOString()}`,
    `Duration: ${entry.durationMs} ms`,
    `Requests: ${entry.total} planned · ${entry.sent} sent · ${entry.passed} passed · ${entry.failed} failed · ${entry.notSent} not sent`,
    `Assertions: ${entry.assertionsPassed}/${entry.assertionsTotal} passed`,
    `Script tests: ${entry.scriptTestsPassed}/${entry.scriptTestsTotal} passed`,
    `Stopped early: ${entry.stoppedEarly}`,
    `Cancelled: ${entry.cancelled}`,
    '',
    'Request results:',
  ];

  entry.results.forEach((result, index) => {
    const outcome = !result.sent ? 'NOT SENT' : result.passed ? 'PASS' : 'FAIL';
    const status = result.status === null ? '—' : String(result.status);
    const elapsed = result.elapsedMs === null ? '—' : `${result.elapsedMs} ms`;
    lines.push(`${index + 1}. ${outcome} · ${result.method} · ${result.name} · ${status} · ${elapsed}`);
    if (result.errorOrigin) {
      lines.push(`   Diagnostic category: ${result.errorOrigin}`);
    }
  });

  if (entry.resultsTruncated) {
    lines.push(`Only the first ${COLLECTION_RUN_HISTORY_RESULT_CAP} request results are retained.`);
  }
  lines.push('', 'Privacy note: request URLs, query values, headers, request/response bodies, scripts and environment values are not retained in run history.');
  lines.push('This is a read-only historical summary. Running the collection again requires a separate Run action.');

  return lines.join('\n');
}
