import { describe, expect, it } from 'vitest';
import { inspectHttpStatusCheckerProductionPage } from './http-status-checker-production-smoke.mjs';

const SHA = 'a'.repeat(40);
const ORIGIN = 'https://www.digdevbox.com';
const URL = ORIGIN + '/http-status-checker/';

function html({
  description = "Check a public URL from DigDevBox's Cloudflare edge. Trace redirect statuses and hop timing, inspect the final HTTP response and selected headers.",
  routeSha = SHA,
} = {}) {
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '<meta name="digdevbox-build-sha" content="' + routeSha + '">',
    '<link rel="canonical" href="' + URL + '">',
    '<meta name="description" content="' + description + '">',
    '<title>HTTP status checker - DigDevBox</title>',
    '</head>',
    '<body>',
    '<h1>HTTP status checker</h1>',
    '<p>Redirect trace</p>',
    '<p>Edge check time measures response headers, not browser page-load time.</p>',
    '<p>The response body is not downloaded.</p>',
    '</body>',
    '</html>',
  ].join('');
}

describe('HTTP Status Checker Production HTML contract', () => {
  it('accepts a current indexable route and parses apostrophes inside double-quoted metadata', () => {
    const result = inspectHttpStatusCheckerProductionPage({
      status: 200,
      finalUrl: URL,
      body: html(),
      origin: ORIGIN,
      expectedBuildSha: SHA,
    });

    expect(result).toEqual({ ok: true, failures: [], buildSha: SHA });
  });

  it('rejects a tool route built from a different release than the homepage', () => {
    const result = inspectHttpStatusCheckerProductionPage({
      status: 200,
      finalUrl: URL,
      body: html({ routeSha: 'b'.repeat(40) }),
      origin: ORIGIN,
      expectedBuildSha: SHA,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join(' ')).toContain('differs from homepage build SHA');
  });

  it('rejects a non-canonical or non-indexable route', () => {
    const nonCanonical = html().replace(URL, ORIGIN + '/');
    const result = inspectHttpStatusCheckerProductionPage({
      status: 200,
      finalUrl: URL,
      body: nonCanonical.replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"'),
      origin: ORIGIN,
      expectedBuildSha: SHA,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join(' ')).toContain('canonical');
    expect(result.failures.join(' ')).toContain('indexable');
  });

  it('rejects inaccurate timing copy or missing redirect details', () => {
    const result = inspectHttpStatusCheckerProductionPage({
      status: 200,
      finalUrl: URL,
      body: html().replace('not browser page-load time', 'browser page-load time').replace('Redirect trace', 'Redirect details'),
      origin: ORIGIN,
      expectedBuildSha: SHA,
    });

    expect(result.ok).toBe(false);
    expect(result.failures.join(' ')).toContain('redirect trace');
    expect(result.failures.join(' ')).toContain('browser page-load time');
  });
});
