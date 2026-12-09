import assert from 'node:assert/strict';
import test from 'node:test';
import { classifyDocsOnlyFiles, classifyDocsOnlyPushEvent, isDocsOnlyPath, shouldRunApiStudioValidation } from './classify-docs-only.mjs';

test('accepts root handoff and strategy / engineering-session Markdown', () => {
  for (const path of ['AGENTS.md', 'START_HERE.md', 'DEVELOPER_HANDOFF.md', 'strategy/roadmap.md', 'ops/engineering-sessions/session.md']) assert.equal(isDocsOnlyPath(path), true, path);
  for (const path of ['docs/api-studio/AUTHENTICATION.md', 'docs/api-studio/IMPORT_FIELD_MATRIX.md', 'docs/api-studio/POSTMAN_ENVIRONMENT_INTEROP_PLAN_2026-12-03.md']) assert.equal(isDocsOnlyPath(path), true, path);
  for (const path of ['docs/seo/PROFILE.md', 'docs/seo/CONSTRAINTS.md', 'docs/seo/skill/SKILL.md', 'docs/seo/methodology/operating-model.md']) assert.equal(isDocsOnlyPath(path), true, path);
});

test('rejects source, package, workflow, product-guide and security documentation', () => {
  for (const path of ['src/app.ts', 'package.json', 'pnpm-lock.yaml', '.github/workflows/ci.yml', 'product-api-studio/docs/first-request/index.html', 'docs/security/API_RELAY.md', 'docs/api-studio/credentials.json', 'docs/api-studio/assets/preview.png', 'docs/seo/keyword-export.csv', 'docs/seo/assets/preview.png', 'docs/seo/metadata.json', 'scripts/release.mjs', 'public/logo.svg']) assert.equal(isDocsOnlyPath(path), false, path);
});

test('classifies SEO knowledge-base Markdown as docs-only without exempting data or assets', () => {
  assert.equal(classifyDocsOnlyFiles([
    'docs/seo/PROFILE.md',
    'docs/seo/CONSTRAINTS.md',
    'docs/seo/README.md',
    'docs/seo/skill/SKILL.md',
  ]).docsOnly, true);
  assert.equal(classifyDocsOnlyFiles(['docs/seo/PROFILE.md', 'docs/seo/metadata.json']).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles(['docs/seo/PROFILE.md', 'src/seo/site.ts']).docsOnly, false);
});

test('mixed changes, renames, empty and truncated lists run full checks', () => {
  assert.equal(classifyDocsOnlyFiles(['START_HERE.md', 'src/app.ts']).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles(['docs/api-studio/AUTHENTICATION.md', 'docs/api-studio/credentials.json']).docsOnly, false);
  assert.equal(classifyDocsOnlyFiles([{ filename: 'docs/api-studio/renamed.md', previous_filename: 'src/runtime.ts', status: 'renamed' }]).docsOnly, false);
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

test('Main-only page, tool, locale, guide and release-script changes skip the independent API Studio lane', () => {
  for (const path of [
    'src/tools/crontab-generator/crontab-generator.vue',
    'src/pages/Home.page.vue',
    'src/pages/home-task-discovery.e2e.spec.ts',
    'src/pages/homepage-visual-baseline.e2e.spec.ts',
    'src/pages/static-html-discovery.e2e.spec.ts',
    'src/tools/crontab-generator/cron-schedule.test.ts',
    'src/tools/guides.en.ts',
    'locales/en.yml',
    'src/seo/keyword-map.ts',
    'scripts/smoke-crontab-generator-production.mjs',
    'scripts/workflow-validation-ownership.check.mjs',
    '.github/workflows/verify.yml',
    'START_HERE.md',
    'DEVELOPER_HANDOFF.md',
    'strategy/roadmap.md',
    'docs/seo/PROFILE.md',
  ]) {
    assert.equal(shouldRunApiStudioValidation([path]), false, path);
  }
});

test('only exact Main homepage files skip API Studio; unknown and API Studio pages fail closed', () => {
  assert.equal(shouldRunApiStudioValidation([
    'src/pages/Home.page.vue',
    'src/pages/home-task-discovery.e2e.spec.ts',
    'src/pages/homepage-visual-baseline.e2e.spec.ts',
  ]), false);
  assert.equal(shouldRunApiStudioValidation(['src/pages/ApiStudio.page.vue']), true);
  assert.equal(shouldRunApiStudioValidation(['src/pages/UnclassifiedProduct.page.vue']), true);
});

test('API Studio product, its E2E, shared runtime and build dependencies require the independent lane', () => {
  for (const path of [
    'product-api-studio/app/index.html',
    'src/api-studio-product/WorkspaceShell.vue',
    'src/tools/api-debugger/api-studio.e2e.ts',
    'src/layouts/api-studio.layout.vue',
    'src/components/shared-button.vue',
    'src/composables/use-shared-state.ts',
    'src/router/index.ts',
    'package.json',
    'pnpm-lock.yaml',
    'vite.config.ts',
    'scripts/build-api-studio.mjs',
    'scripts/detect-api-studio-smoke.mjs',
    'scripts/detect-api-studio-smoke.test.mjs',
    'scripts/preview-api-studio.mjs',
  ]) {
    assert.equal(shouldRunApiStudioValidation([path]), true, path);
  }
});

test('unknown, renamed, empty and potentially truncated change lists fail closed to API Studio validation', () => {
  assert.equal(shouldRunApiStudioValidation(['unknown-root-config.toml']), true);
  assert.equal(shouldRunApiStudioValidation([{ filename: 'src/tools/renamed.vue', previous_filename: 'src/shared.vue', status: 'renamed' }]), true);
  assert.equal(shouldRunApiStudioValidation([]), true);
  assert.equal(shouldRunApiStudioValidation(Array.from({ length: 300 }, (_, i) => 'src/tools/tool-' + i + '/index.ts')), true);
});
