import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export const CSP_REPORT_ONLY_PREVIEW_BRANCH = 'csp-observe';

export const CSP_REPORT_ONLY_SCRIPT_POLICY = [
  "script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com",
  'https://static.cloudflareinsights.com https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com',
  'https://*.gstatic.com https://*.amplitude.com',
].join(' ');

export const CSP_REPORT_ONLY_WORKER_PATH = '/assets/script-worker-*.js';

export const CSP_REPORT_ONLY_WORKER_POLICY = [
  "default-src 'none'; script-src 'unsafe-eval';",
  "connect-src 'none'; worker-src 'none';",
  "object-src 'none'; base-uri 'none'",
].join(' ');

export function isCspReportOnlyPreviewBuild(env = process.env) {
  return env.CF_PAGES === '1'
    && env.CF_PAGES_BRANCH === CSP_REPORT_ONLY_PREVIEW_BRANCH;
}

/**
 * Add the Worker-only enforcing CSP to generated Pages output.
 * This rule must remain after the broader /* and /assets/* rules so its
 * detach removes the inherited policy before applying the narrow replacement.
 */
export function addCspWorkerResponsePolicy(headersText) {
  const newline = headersText.includes('\r\n') ? '\r\n' : '\n';
  const lines = headersText.split(/\r?\n/);
  const workerIndexes = lines
    .map((line, index) => line.trim() === CSP_REPORT_ONLY_WORKER_PATH ? index : -1)
    .filter(index => index !== -1);

  if (workerIndexes.length > 1) {
    throw new Error('Expected exactly one Worker response-policy path rule.');
  }

  const rootIndex = lines.findIndex(line => line.trim() === '/*');
  const assetsIndex = lines.findIndex(line => line.trim() === '/assets/*');
  if (rootIndex < 0 || assetsIndex <= rootIndex) {
    throw new Error('Worker response-policy must follow the broad root and asset rules.');
  }
  if (!lines.slice(rootIndex, assetsIndex).some(line => /^\s*Content-Security-Policy:/i.test(line))) {
    throw new Error('Cannot detach the Worker policy without an inherited enforcing CSP.');
  }

  const expectedBlock = [
    CSP_REPORT_ONLY_WORKER_PATH,
    '! Content-Security-Policy',
    'Content-Security-Policy: ' + CSP_REPORT_ONLY_WORKER_POLICY,
  ];

  if (workerIndexes.length === 1) {
    const index = workerIndexes[0];
    const actualBlock = lines.slice(index, index + expectedBlock.length).map(line => line.trim());
    if (index <= assetsIndex || JSON.stringify(actualBlock) !== JSON.stringify(expectedBlock)) {
      throw new Error('Existing Worker response-policy rule does not match the expected isolated policy.');
    }
    return headersText;
  }

  const trimmed = headersText.replace(/(?:\r?\n)+$/, '');
  return [
    trimmed,
    '',
    expectedBlock[0],
    '\t' + expectedBlock[1],
    '\t' + expectedBlock[2],
    '',
  ].join(newline);
}

/**
 * Add the script-only Report-Only observation and a narrowly scoped Worker
 * enforcing policy. The general Report-Only rule intentionally remains on the
 * Worker response so the candidate can report dynamic evaluation without
 * blocking the Worker; only the inherited enforcing CSP is detached.
 */
export function addCspReportOnlyHeader(headersText) {
  const lines = headersText.split(/\r?\n/);
  const existing = lines.filter(line => /^\s*Content-Security-Policy-Report-Only:/i.test(line));

  if (existing.length > 1) {
    throw new Error('Expected at most one Content-Security-Policy-Report-Only header.');
  }

  let updated = headersText;
  if (existing.length === 0) {
    const enforcingIndex = lines.findIndex(line => /^\s*Content-Security-Policy:/i.test(line));
    if (enforcingIndex < 0) {
      throw new Error('Cannot add Report-Only policy without an existing enforcing CSP baseline.');
    }

    lines.splice(
      enforcingIndex + 1,
      0,
      '\t# Preview-only CSP observation. Never copy this line into the production source header.',
      '\tContent-Security-Policy-Report-Only: ' + CSP_REPORT_ONLY_SCRIPT_POLICY,
    );

    const newline = headersText.includes('\r\n') ? '\r\n' : '\n';
    updated = lines.join(newline);
  }

  return addCspWorkerResponsePolicy(updated);
}

/**
 * No-op for local builds, GitHub Actions, Production (main), API Studio's
 * independent product builds and every other preview branch.
 */
export async function applyCspReportOnlyHeaderForPreview(
  env = process.env,
  outputDir = resolve(process.cwd(), 'dist'),
) {
  if (!isCspReportOnlyPreviewBuild(env)) {
    return { applied: false, reason: 'not-the-csp-preview-branch' };
  }

  const headersPath = resolve(outputDir, '_headers');
  const original = await readFile(headersPath, 'utf8');
  const updated = addCspReportOnlyHeader(original);

  if (updated !== original) {
    await writeFile(headersPath, updated, 'utf8');
  }

  return { applied: true, headersPath, changed: updated !== original };
}
