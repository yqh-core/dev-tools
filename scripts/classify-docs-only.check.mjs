import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyDocsOnlyFiles, classifyDocsOnlyPushEvent, isDocsOnlyPath } from './classify-docs-only.mjs';

test('accepts root handoff and strategy / engineering-session Markdown', () => {
  for (const path of ['AGENTS.md', 'START_HERE.md', 'DEVELOPER_HANDOFF.md', 'strategy/roadmap.md', 'ops/engineering-sessions/session.md']) assert.equal(isDocsOnlyPath(path), true, path);
});

test('rejects source, package, workflow, product-guide and security documentation', () => {
  for (const path of ['src/app.ts', 'package.json', 'pnpm-lock.yaml', '.github/workflows/ci.yml', 'product-api-studio/docs/first-request/index.html', 'docs/security/API_RELAY.md', 'scripts/release.mjs', 'public/logo.svg']) assert.equal(isDocsOnlyPath(path), false, path);
});

test('mixed changes, renames, empty and truncated lists run full checks', () => {
  assert.equal(classifyDocsOnlyFiles(['START_HERE.md', 'src/app.ts']).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles([{ filename: 'strategy/renamed.md', previous_filename: 'src/app.ts', status: 'renamed' }]).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles([]).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles(Array.from({ length: 300 }, (_, i) => 'strategy/' + i + '.md')).docsOnly, false);
});

const sha = value => value.repeat(40);
const valid = { status: 'ahead', base_commit: { sha: sha('a') }, commits: [{ sha: sha('b') }], files: [{ filename: 'strategy/roadmap.md', status: 'modified' }] };

test('classifies a complete docs-only Main push using the exact before/after compare', () => {
  const result = classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('b'), comparison: valid });
  assert.equal(result.docsOnly, true);
});

test('code, mixed or non-Main pushes run full checks', () => {
  const mixed = { ...valid, files: [...valid.files, { filename: 'src/App.vue', status: 'modified' }] };
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('b'), comparison: mixed }).docsOnly, false);
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/feature', before: sha('a'), after: sha('b'), comparison: valid }).docsOnly, false);
});

test('initial, identical or unproven push identities fail closed', () => {
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: '0'.repeat(40), after: sha('b'), comparison: valid }).docsOnly, false);
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('a'), comparison: valid }).docsOnly, false);
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('b'), comparison: { ...valid, status: 'diverged' } }).docsOnly, false);
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('b'), comparison: { ...valid, base_commit: { sha: sha('c') } } }).docsOnly, false);
  assert.equal(classifyDocsOnlyPushEvent({ ref: 'refs/heads/main', before: sha('a'), after: sha('b'), comparison: { ...valid, commits: [] } }).docsOnly, false);
});