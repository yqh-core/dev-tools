import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export const CSP_REPORT_ONLY_PREVIEW_BRANCH = 'csp-observe';

export const CSP_REPORT_ONLY_SCRIPT_POLICY = [
  "script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com",
  'https://static.cloudflareinsights.com https://pagead2.googlesyndication.com',
  'https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com',
  'https://*.gstatic.com https://*.amplitude.com',
].join(' ');

export function isCspReportOnlyPreviewBuild(env = process.env) {
  return env.CF_PAGES === '1'
    && env.CF_PAGES_BRANCH === CSP_REPORT_ONLY_PREVIEW_BRANCH;
}

/**
 * Add the candidate policy to a generated Pages _headers file.
 * The source public/_headers stays production-safe; only the csp-observe
 * Pages build receives this additional, non-enforcing response header.
 */
export function addCspReportOnlyHeader(headersText) {
  const lines = headersText.split(/\r?\n/);
  const existing = lines.filter(line => /^\s*Content-Security-Policy-Report-Only:/i.test(line));

  if (existing.length > 1) {
    throw new Error('Expected at most one Content-Security-Policy-Report-Only header.');
  }
  if (existing.length === 1) {
    return headersText;
  }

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
  return lines.join(newline);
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
