import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import {
  addCspReportOnlyHeader,
  addCspWorkerResponsePolicy,
  applyCspReportOnlyHeaderForPreview,
  CSP_REPORT_ONLY_PREVIEW_BRANCH,
  CSP_REPORT_ONLY_SCRIPT_POLICY,
  CSP_REPORT_ONLY_WORKER_PATH,
  CSP_REPORT_ONLY_WORKER_POLICY,
  isCspReportOnlyPreviewBuild,
} from './apply-preview-csp-report-only.mjs';

const enforcingHeaders = [
  '/*',
  '  Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\' https:',
  '/assets/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
].join('\n');

const tempDirs = [];

afterEach(async () => {
  await Promise.all(tempDirs.splice(0).map(path => rm(path, { recursive: true, force: true })));
});

describe('preview-only CSP build isolation', () => {
  it('matches only the dedicated Cloudflare Pages preview branch', () => {
    expect(isCspReportOnlyPreviewBuild({ CF_PAGES: '1', CF_PAGES_BRANCH: CSP_REPORT_ONLY_PREVIEW_BRANCH })).toBe(true);
    expect(isCspReportOnlyPreviewBuild({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main' })).toBe(false);
    expect(isCspReportOnlyPreviewBuild({ CF_PAGES: '1', CF_PAGES_BRANCH: 'feature/other' })).toBe(false);
    expect(isCspReportOnlyPreviewBuild({ CF_PAGES_BRANCH: CSP_REPORT_ONLY_PREVIEW_BRANCH })).toBe(false);
    expect(isCspReportOnlyPreviewBuild({ CF_PAGES: '0', CF_PAGES_BRANCH: CSP_REPORT_ONLY_PREVIEW_BRANCH })).toBe(false);
  });

  it('adds a script-only Report-Only header while preserving the enforcing baseline', () => {
    const result = addCspReportOnlyHeader(enforcingHeaders);
    const reportOnlyLine = result.split('\n').find(line => line.includes('Content-Security-Policy-Report-Only:'));
    const enforcingLine = result.split('\n').find(line => line.trim().startsWith('Content-Security-Policy:'));

    expect(enforcingLine).toContain('Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\' https:');
    expect(enforcingLine).not.toContain("'unsafe-eval'");
    expect(reportOnlyLine).toContain("script-src 'self'");
    expect(reportOnlyLine).not.toContain("'unsafe-inline'");
    expect(reportOnlyLine).not.toContain("'unsafe-eval'");
    expect(reportOnlyLine).not.toContain('style-src');
    expect(reportOnlyLine).not.toContain('default-src');
  });

  it('detaches only the inherited enforcing CSP for the script Worker path', () => {
    const result = addCspReportOnlyHeader(enforcingHeaders);
    const lines = result.split('\n');
    const rootIndex = lines.findIndex(line => line.trim() === '/*');
    const assetsIndex = lines.findIndex(line => line.trim() === '/assets/*');
    const workerIndex = lines.findIndex(line => line.trim() === CSP_REPORT_ONLY_WORKER_PATH);
    const workerBlock = lines.slice(workerIndex, workerIndex + 3).map(line => line.trim());

    expect(rootIndex).toBeGreaterThanOrEqual(0);
    expect(assetsIndex).toBeGreaterThan(rootIndex);
    expect(workerIndex).toBeGreaterThan(assetsIndex);
    expect(workerBlock).toEqual([
      CSP_REPORT_ONLY_WORKER_PATH,
      '! Content-Security-Policy',
      'Content-Security-Policy: ' + CSP_REPORT_ONLY_WORKER_POLICY,
    ]);
    expect(CSP_REPORT_ONLY_WORKER_POLICY).toContain("default-src 'none'");
    expect(CSP_REPORT_ONLY_WORKER_POLICY).toContain("script-src 'unsafe-eval'");
    expect(CSP_REPORT_ONLY_WORKER_POLICY).toContain("connect-src 'none'");
    expect(CSP_REPORT_ONLY_WORKER_POLICY).toContain("worker-src 'none'");
    expect(result).toContain('Content-Security-Policy-Report-Only: ' + CSP_REPORT_ONLY_SCRIPT_POLICY);
    expect(result).not.toContain('! Content-Security-Policy-Report-Only');
  });

  it('is idempotent and refuses ambiguous or ungrounded policy rules', () => {
    const first = addCspReportOnlyHeader(enforcingHeaders);
    expect(addCspReportOnlyHeader(first)).toBe(first);
    expect(() => addCspReportOnlyHeader('/assets/*\n  Cache-Control: immutable')).toThrow(
      'Cannot add Report-Only policy without an existing enforcing CSP baseline.',
    );

    const duplicateReportOnly = first + '\n  Content-Security-Policy-Report-Only: script-src \'self\'';
    expect(() => addCspReportOnlyHeader(duplicateReportOnly)).toThrow(
      'Expected at most one Content-Security-Policy-Report-Only header.',
    );

    const duplicateWorkerRule = first + '\n' + CSP_REPORT_ONLY_WORKER_PATH + '\n  ! Content-Security-Policy\n  Content-Security-Policy: ' + CSP_REPORT_ONLY_WORKER_POLICY;
    expect(() => addCspWorkerResponsePolicy(duplicateWorkerRule)).toThrow(
      'Expected exactly one Worker response-policy path rule.',
    );
  });

  it('does not modify Production or ordinary build output', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'digdevbox-csp-'));
    tempDirs.push(directory);
    const headersPath = join(directory, '_headers');
    await writeFile(headersPath, enforcingHeaders, 'utf8');

    const result = await applyCspReportOnlyHeaderForPreview(
      { CF_PAGES: '1', CF_PAGES_BRANCH: 'main' },
      directory,
    );

    expect(result.applied).toBe(false);
    expect(await readFile(headersPath, 'utf8')).toBe(enforcingHeaders);
  });

  it('adds the observation and Worker policies only to the dedicated Preview build output', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'digdevbox-csp-'));
    tempDirs.push(directory);
    const headersPath = join(directory, '_headers');
    await writeFile(headersPath, enforcingHeaders, 'utf8');

    const result = await applyCspReportOnlyHeaderForPreview(
      { CF_PAGES: '1', CF_PAGES_BRANCH: CSP_REPORT_ONLY_PREVIEW_BRANCH },
      directory,
    );
    const builtHeaders = await readFile(headersPath, 'utf8');

    expect(result.applied).toBe(true);
    expect(result.changed).toBe(true);
    expect(builtHeaders).toContain('Content-Security-Policy-Report-Only:');
    expect(builtHeaders).toContain(CSP_REPORT_ONLY_WORKER_PATH);
    expect(builtHeaders).toContain('Content-Security-Policy: ' + CSP_REPORT_ONLY_WORKER_POLICY);
    expect(builtHeaders).toContain('Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\' https:');
  });
});
