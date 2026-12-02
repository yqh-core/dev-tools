import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const ci = await readFile(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
const verify = await readFile(new URL('../.github/workflows/verify.yml', import.meta.url), 'utf8');
const localesEn = await readFile(new URL('../locales/en.yml', import.meta.url), 'utf8');
const postDeploySmoke = await readFile(new URL('../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url), 'utf8');
const releaseDetector = await readFile(new URL('./detect-post-deploy-release.mjs', import.meta.url), 'utf8');
const unitConverterSmoke = await readFile(new URL('./lib/unit-converter-production-smoke.mjs', import.meta.url), 'utf8');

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
  'src/tools/unit-converter/unit-converter.e2e.spec.ts',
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
  'unit-converter-responsive',
];

test('CI keeps quality gates and does not launch the Main browser suite on PR/push', () => {
  for (const step of [
    'name: Lint',
    'name: Lint API relay and Durable Object Worker',
    'name: Bundle API relay Durable Object Worker (no deploy)',
    'name: 单元测试',
    'name: 类型检查',
  ]) {
    assert.ok(ci.includes(step), 'CI must retain ' + step);
  }
  assert.ok(ci.includes("if: ${{ github.event_name == 'workflow_dispatch' }}\n        run: pnpm run build"));
  assert.equal(ci.split('pnpm run build').length - 1, 1, 'CI build must be manual-dispatch only');
  assert.doesNotMatch(ci, /pnpm exec playwright test|pnpm exec playwright install chromium/);
});

test('Verify builds Main before running every selected Main Chromium regression spec', () => {
  const mainBuild = verify.indexOf('name: 类型检查 + 构建');
  const fonts = verify.indexOf('name: Install Noto CJK fonts for readable multilingual screenshots');
  const chromium = verify.indexOf('name: Install Chromium for targeted E2E');
  const mainE2E = verify.indexOf('name: E2E — JSON Workspace privacy');
  const apiBuild = verify.indexOf('name: 构建独立 API Studio 产品站');
  const apiE2E = verify.indexOf('name: API Studio 独立站浏览器验收');
  for (const index of [mainBuild, fonts, chromium, mainE2E, apiBuild, apiE2E]) {
    assert.notEqual(index, -1, 'Verify is missing a required build or browser-validation step');
  }
  assert.ok(mainBuild < fonts && fonts < chromium && chromium < mainE2E);
  assert.ok(mainE2E < apiBuild && apiBuild < apiE2E);
  assert.equal(verify.split('pnpm exec playwright install chromium').length - 1, 1,
    'One Chromium install must be reused for both browser suites');
  assert.match(verify, /run:\s*>-\s*\n\s+pnpm exec playwright test/,
    'Verify must run the Main Playwright command as a folded YAML block');
  assert.ok(verify.includes('run: pnpm run test:e2e:api-studio'));
  for (const spec of mainSpecs) {
    assert.ok(verify.includes(spec), 'Verify is missing Main E2E spec ' + spec);
    assert.equal(verify.split(spec).length - 1, 1, 'Main E2E spec must appear exactly once: ' + spec);
  }
});

test('All original Main screenshot and trace artifacts remain in Verify', () => {
  const mainE2E = verify.indexOf('name: E2E — JSON Workspace privacy');
  const apiBuild = verify.indexOf('name: 构建独立 API Studio 产品站');
  assert.ok(mainE2E !== -1 && apiBuild > mainE2E);
  for (const artifact of mainArtifacts) {
    const expected = 'name: ' + artifact + '-${{ github.sha }}';
    assert.ok(verify.includes(expected), 'Verify is missing artifact ' + artifact);
    assert.ok(!ci.includes(expected), 'CI must not upload moved artifact ' + artifact);
  }
  assert.ok(verify.indexOf('name: Upload JWT Parser responsive screenshots') < apiBuild);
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


test('Post-deploy SEO smoke description stays synchronized with the JSON Workspace feature copy', () => {
  const description = 'Format and validate JSON, search an interactive tree, copy JSONPath and node values, query with JSONPath, infer JSON Schema, and convert to YAML or CSV in your browser.';
  assert.ok(localesEn.includes(description), 'English JSON Workspace locale copy changed; review its smoke baseline');
  assert.ok(postDeploySmoke.includes("description: '" + description + "'"),
    'Post-deploy smoke must assert the exact current JSON Workspace description');
});

test('Cancelled stale PR workflows do not continue into expensive validation jobs', () => {
  for (const [label, workflow] of [['CI', ci], ['Verify', verify]]) {
    assert.ok(workflow.includes("if: ${{ !cancelled() && (needs.classify-docs-only.result != 'success'"),
      label + ' must stop downstream work when the workflow is cancelled');
    assert.ok(workflow.includes("needs.classify-docs-only.result != 'success' ||"),
      label + ' must still fail open to full validation when classification fails without cancellation');
    assert.doesNotMatch(workflow, /if: \$\{\{ always\(\) && \(needs\.classify-docs-only\.result/);
  }
});


test('Post-deploy Production smoke verifies Unit Converter guide copy and SI/IEC storage notation', () => {
  assert.ok(postDeploySmoke.includes('name: Verify Unit Converter production content and SI / IEC storage notation'));
  assert.ok(postDeploySmoke.includes('run: node scripts/smoke-unit-converter-production.mjs'));
  for (const phrase of [
    'fourteen measurement categories',
    'Convert 14 categories of measurement',
    '1 kB = 1,000 B',
    '1 MB = 1,000,000 B',
    '1 KiB = 1,024 B',
    '1 MiB = 1,048,576 B',
    'Mass and force are different physical quantities',
  ]) {
    assert.ok(unitConverterSmoke.includes(phrase), 'Production smoke contract is missing ' + phrase);
  }
  assert.ok(unitConverterSmoke.includes('11 categories'));
  assert.ok(unitConverterSmoke.includes('KB = 1024 bytes'));
  assert.ok(postDeploySmoke.includes('name: Verify Unit Converter Production interactions in EN/ZH at 320–1440px'));
  assert.ok(postDeploySmoke.includes('run: pnpm exec playwright test src/tools/unit-converter/unit-converter.e2e.spec.ts --project=chromium --reporter=line'));
  assert.ok(releaseDetector.includes("controlFiles.includes('.github/workflows/post-deploy-seo-smoke.yml')"));
});
