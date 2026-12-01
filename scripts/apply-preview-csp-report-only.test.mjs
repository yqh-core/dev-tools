import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import {
  addCspReportOnlyHeader,
  applyCspReportOnlyHeaderForPreview,
  CSP_REPORT_ONLY_PREVIEW_BRANCH,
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

    expect(result).toContain('Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\' https:');
    expect(reportOnlyLine).toContain("script-src 'self'");
    expect(reportOnlyLine).not.toContain("'unsafe-inline'");
    expect(reportOnlyLine).not.toContain('style-src');
    expect(reportOnlyLine).not.toContain('default-src');
    expect(result).toContain('/assets/*');
  });

  it('is idempotent and refuses to invent a policy baseline', () => {
    const first = addCspReportOnlyHeader(enforcingHeaders);
    expect(addCspReportOnlyHeader(first)).toBe(first);
    expect(() => addCspReportOnlyHeader('/assets/*\n  Cache-Control: immutable')).toThrow(
      'Cannot add Report-Only policy without an existing enforcing CSP baseline.',
    );
    const duplicate = first + '\n  Content-Security-Policy-Report-Only: script-src \'self\'';
    expect(() => addCspReportOnlyHeader(duplicate)).toThrow(
      'Expected at most one Content-Security-Policy-Report-Only header.',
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

  it('adds the policy only to the dedicated Preview build output', async () => {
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
    expect(builtHeaders).toContain('Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\' https:');
  });
});
