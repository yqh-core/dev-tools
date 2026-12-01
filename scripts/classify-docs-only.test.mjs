import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyDocsOnlyFiles, isDocsOnlyPath } from './classify-docs-only.mjs';

test('accepts root handoff and strategy / engineering-session Markdown', () => {
  for (const path of ['AGENTS.md', 'START_HERE.md', 'DEVELOPER_HANDOFF.md', 'strategy/roadmap.md', 'ops/engineering-sessions/session.md']) {
    assert.equal(isDocsOnlyPath(path), true, path);
  }
});

test('rejects source, package, workflow, product-guide and security documentation', () => {
  for (const path of ['src/app.ts', 'package.json', 'pnpm-lock.yaml', '.github/workflows/ci.yml', 'product-api-studio/docs/first-request/index.html', 'docs/security/API_RELAY.md', 'scripts/release.mjs', 'public/logo.svg']) {
    assert.equal(isDocsOnlyPath(path), false, path);
  }
});

test('mixed changes always select the full pipeline', () => {
  assert.equal(classifyDocsOnlyFiles(['START_HERE.md', 'strategy/roadmap.md', 'src/app.ts']).docsOnly, false);
});

test('renames fail closed', () => {
  assert.equal(classifyDocsOnlyFiles([{ filename: 'strategy/renamed.md', previous_filename: 'src/app.ts', status: 'renamed' }]).docsOnly, false);
});

test('missing or empty file lists fail closed', () => {
  assert.equal(classifyDocsOnlyFiles([]).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles(null).docsOnly, false);
});