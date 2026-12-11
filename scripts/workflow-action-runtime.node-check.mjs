import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

const workflowDirectory = new URL('../.github/workflows/', import.meta.url);
const workflows = [
  'ci.yml',
  'csp-report-only-preview.yml',
  'e2e-tests.yml',
  'gsc-redirect-audit.yml',
  'mobile-nav-preview-check.yml',
  'post-deploy-api-studio-smoke.yml',
  'post-deploy-seo-smoke.yml',
  'seo-production-crawl.yml',
  'verify.yml',
].sort();

const expectedActions = {
  'actions/checkout': { version: 'v7.0.1', count: 17 },
  'pnpm/action-setup': { version: 'v6.1.0', count: 7 },
  'actions/setup-node': { version: 'v7.1.0', count: 14 },
  'actions/upload-artifact': { version: 'v7.0.0', count: 38 },
  'actions/cache': { version: 'v5', count: 1 },
  'actions/download-artifact': { version: 'v7.0.0', count: 1 },
};

test('the nine audited workflow files remain explicit and complete', async () => {
  const actual = (await readdir(workflowDirectory)).filter(name => name.endsWith('.yml')).sort();
  assert.deepEqual(actual, workflows, 'A new or removed workflow must be deliberately included in the runtime audit');
});

test('all workflow action references match the approved Node 24 version inventory', async () => {
  const counts = new Map();
  for (const workflow of workflows) {
    const source = await readFile(new URL('../.github/workflows/' + workflow, import.meta.url), 'utf8');
    for (const match of source.matchAll(/^\s*(?:-\s*)?uses:\s*([^\s#]+)/gm)) {
      const reference = match[1];
      const separator = reference.lastIndexOf('@');
      assert.notEqual(separator, -1, 'Action references must pin an explicit version: ' + reference);
      const action = reference.slice(0, separator);
      const version = reference.slice(separator + 1);
      const approved = expectedActions[action];
      assert.ok(approved, 'Unexpected action requires an explicit runtime and compatibility review: ' + reference);
      assert.equal(version, approved.version, 'Unexpected action version in ' + workflow + ': ' + reference);
      counts.set(action, (counts.get(action) ?? 0) + 1);
    }
  }

  assert.deepEqual(
    Object.fromEntries([...counts.entries()].sort(([a], [b]) => a.localeCompare(b))),
    Object.fromEntries(Object.entries(expectedActions).map(([name, value]) => [name, value.count]).sort(([a], [b]) => a.localeCompare(b))),
  );
});

test('the application runtime remains independent of the Node 24 action runtime', async () => {
  const nodeVersion = (await readFile(new URL('../.nvmrc', import.meta.url), 'utf8')).trim();
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(nodeVersion, '22.16.0');
  assert.equal(packageJson.packageManager, 'pnpm@9.11.0');
});


test('CSP Preview runs only for changes that can affect its application build or browser observation', async () => {
  const source = await readFile(new URL('../.github/workflows/csp-report-only-preview.yml', import.meta.url), 'utf8');
  assert.ok(source.includes("- 'public/_headers'"), 'CSP source header changes must run the Preview observation');
  assert.ok(source.includes("- 'src/csp-report-only.e2e.spec.ts'"), 'CSP browser test changes must run the Preview observation');
  assert.ok(source.includes("- 'scripts/apply-preview-csp-report-only.mjs'"), 'Preview policy injection changes must run the Preview observation');
  assert.ok(!source.includes("- '.github/workflows/csp-report-only-preview.yml'"),
    'Editing orchestration alone must not wait on the fixed Pages Preview; workflow contracts run in CI instead');
});


test('GSC redirect audit runs only when its audit implementation or URL fixture changes', async () => {
  const source = await readFile(new URL('../.github/workflows/gsc-redirect-audit.yml', import.meta.url), 'utf8');
  assert.ok(source.includes('scripts/audit-gsc-redirects.mjs'));
  assert.ok(source.includes('scripts/fixtures/gsc-redirect-urls-2026-11-21.json'));
  assert.ok(!source.includes('.github/workflows/gsc-redirect-audit.yml'),
    'Workflow orchestration changes are covered by static workflow tests, not a live redirect crawl');
});
