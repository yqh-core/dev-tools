import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const ci = await readFile(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
const verify = await readFile(new URL('../.github/workflows/verify.yml', import.meta.url), 'utf8');
const localesEn = await readFile(new URL('../locales/en.yml', import.meta.url), 'utf8');
const postDeploySmoke = await readFile(new URL('../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url), 'utf8');

const mainSpecs = [
  'src/tools/json-workspace/json-workspace.e2e.spec.ts',
  'src/tools/json-diff/json-diff.e2e.spec.ts',
  'src/tools/percentage-calculator/percentage-calculator.e2e.spec.ts',
  'src/tools/numeronym-generator/numeronym-generator.e2e.spec.ts',
  'src/tools/eta-calculator/eta-calculator.e2e.spec.ts',
  'src/tools/ipv6-ula-generator/ipv6-ula-generator.e2e.spec.ts',
  'src/tools/text-statistics/text-statistics.e2e.spec.ts',
  'src/tools/http-headers/http-headers.e2e.spec.ts',
  'src/tools/http-status-codes/http-status-codes.e2e.spec.ts',
  'src/tools/http-status-checker/http-status-checker.e2e.spec.ts',
  'src/tools/slugify-string/slugify-string.e2e.spec.ts',
  'src/tools/redirect-generator/redirect-generator.e2e.spec.ts',
  'src/tools/basic-auth-generator/basic-auth-generator.e2e.spec.ts',
  'src/tools/htpasswd-generator/htpasswd-generator.e2e.spec.ts',
  'src/tools/regex-tester/regex-tester.e2e.spec.ts',
  'src/tools/safelink-decoder/safelink-decoder.e2e.spec.ts',
  'src/pages/home-task-discovery.e2e.spec.ts',
  'src/pages/homepage-visual-baseline.e2e.spec.ts',
  'src/components/CollapsibleToolMenu.e2e.spec.ts',
  'src/tools/api-debugger/api-studio.e2e.ts',
  'src/tools/jwt-parser/jwt-parser.e2e.spec.ts',
  'src/analytics-consent.e2e.spec.ts',
];
const mainArtifacts = [
  'privacy-consent-responsive',
  'http-status-codes-diagnostics',
  'http-tools-responsive',
  'api-studio-retry-state',
  'tool-category-disclosures',
  'homepage-first-fold',
  'json-workspace-responsive',
  'percentage-calculator-responsive',
  'eta-calculator-responsive',
  'jwt-parser-responsive',
];

test('CI retains fast quality gates and owns the single Main build', () => {
  for (const step of [
    'name: Lint',
    'name: Lint API relay and Durable Object Worker',
    'name: Bundle API relay Durable Object Worker (no deploy)',
    'name: 单元测试',
    'name: 类型检查',
  ]) {
    assert.ok(ci.includes(step), 'CI must retain ' + step);
  }
  assert.ok(ci.includes('name: 构建 Main（供本工作流 Chromium 回归共用 dist）'));
  assert.equal((ci.match(/run: pnpm run build\n/g) ?? []).length, 1,
    'CI must compile Main exactly once before its browser suite');
  assert.ok(!verify.includes('run: pnpm run build\n'),
    'Verify must not perform a duplicate Main build');
});

test('CI runs the full selected Main browser suite against its own built dist', () => {
  const mainBuild = ci.indexOf('name: 构建 Main（供本工作流 Chromium 回归共用 dist）');
  const fonts = ci.indexOf('name: Install Noto CJK fonts for readable multilingual screenshots');
  const chromium = ci.indexOf('name: Install Chromium for targeted E2E');
  const mainE2E = ci.indexOf('name: E2E — JSON Workspace privacy');
  for (const index of [mainBuild, fonts, chromium, mainE2E]) {
    assert.notEqual(index, -1, 'CI is missing a required Main validation step');
  }
  assert.ok(mainBuild < fonts && fonts < chromium && chromium < mainE2E);
  assert.match(ci, /run:\s*>-\s*\n\s+pnpm exec playwright test/,
    'CI must run the Main Playwright command as a folded YAML block');
  for (const spec of mainSpecs) {
    assert.ok(ci.includes(spec), 'CI is missing Main E2E spec ' + spec);
    assert.equal(ci.split(spec).length - 1, 1, 'Main E2E spec must appear exactly once: ' + spec);
    assert.ok(!verify.includes(spec), 'Verify must not repeat Main E2E spec ' + spec);
  }
});

test('All original Main screenshot and trace artifacts remain in CI', () => {
  const mainE2E = ci.indexOf('name: E2E — JSON Workspace privacy');
  for (const artifact of mainArtifacts) {
    const expected = 'name: ' + artifact + '-${{ github.sha }}';
    assert.ok(ci.includes(expected), 'CI is missing artifact ' + artifact);
    assert.ok(!verify.includes(expected), 'Verify must not upload Main artifact ' + artifact);
  }
  assert.ok(ci.indexOf('name: Upload JWT Parser responsive screenshots') > mainE2E);
});

test('Verify owns the independent API Studio build and browser acceptance only', () => {
  const apiBuild = verify.indexOf('name: 构建独立 API Studio 产品站');
  const fonts = verify.indexOf('name: Install Noto CJK fonts for readable multilingual screenshots');
  const chromium = verify.indexOf('name: Install Chromium for API Studio E2E');
  const apiE2E = verify.indexOf('name: API Studio 独立站浏览器验收');
  const artifactCheck = verify.indexOf('name: 校验 API Studio 产品产物');
  for (const index of [apiBuild, fonts, chromium, apiE2E, artifactCheck]) {
    assert.notEqual(index, -1, 'Verify is missing API Studio acceptance step');
  }
  assert.ok(apiBuild < fonts && fonts < chromium && chromium < apiE2E && apiE2E < artifactCheck,
    'API Studio output must be built before installing browsers and running its E2E suite');
  assert.ok(verify.includes('run: pnpm run build:api-studio'));
  assert.ok(verify.includes('run: pnpm run test:e2e:api-studio'));
  assert.ok(verify.includes('test -f dist-api-studio/index.html'));
  assert.doesNotMatch(verify, /name: 类型检查 \+ 构建|name: E2E — JSON Workspace privacy/);
  assert.doesNotMatch(verify, /pnpm exec playwright test\s+src\/tools\//);
});

test('Required workflow/job identities and PR cancellation remain stable', () => {
  assert.match(ci, /^name: ci/m);
  assert.match(verify, /^name: verify/m);
  assert.ok(ci.includes('  classify-docs-only:') && ci.includes('  ci:'));
  assert.ok(verify.includes('  classify-docs-only:') && verify.includes('  build:'));
  assert.ok(ci.includes("cancel-in-progress: ${{ github.event_name == 'pull_request' }}"));
  assert.ok(verify.includes("cancel-in-progress: ${{ github.event_name == 'pull_request' }}"));
});

test('Both PR/push classifiers execute the workflow ownership contract', () => {
  const command = 'run: node --test scripts/workflow-validation-ownership.check.mjs';
  assert.ok(ci.includes(command));
  assert.ok(verify.includes(command));
});

test('Post-deploy SEO smoke description stays synchronized with JSON Workspace copy', () => {
  const description = 'Format and validate JSON, search an interactive tree, copy JSONPath and node values, query with JSONPath, infer JSON Schema, and convert to YAML or CSV in your browser.';
  assert.ok(localesEn.includes(description), 'English JSON Workspace copy changed; review its smoke baseline');
  assert.ok(postDeploySmoke.includes("description: '" + description + "'"),
    'Post-deploy smoke must assert the exact current JSON Workspace description');
});

test('Cancelled stale PR workflows stop expensive downstream validation', () => {
  for (const [label, workflow] of [['CI', ci], ['Verify', verify]]) {
    assert.ok(workflow.includes("if: ${{ !cancelled() && (needs.classify-docs-only.result != 'success'"),
      label + ' must stop downstream work when the workflow is cancelled');
    assert.ok(workflow.includes("needs.classify-docs-only.result != 'success' ||"),
      label + ' must still fail open to full validation when classification fails without cancellation');
    assert.doesNotMatch(workflow, /if: \$\{\{ always\(\) && \(needs\.classify-docs-only\.result/);
  }
});
