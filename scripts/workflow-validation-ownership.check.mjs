import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { inspectCrontabGeneratorProductionPage } from './lib/crontab-generator-production-smoke.mjs';

const ci = await readFile(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
const verify = await readFile(new URL('../.github/workflows/verify.yml', import.meta.url), 'utf8');
const localesEn = await readFile(new URL('../locales/en.yml', import.meta.url), 'utf8');
const buildSeoSource = await readFile(new URL('./build-seo.mjs', import.meta.url), 'utf8');
const homepageDiscoverySource = await readFile(new URL('./homepage-discovery.mjs', import.meta.url), 'utf8');
const homepageDiscoveryNodeCheck = await readFile(new URL('./homepage-discovery.node-check.mjs', import.meta.url), 'utf8');
const postDeploySmoke = await readFile(new URL('../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url), 'utf8');
const releaseDetector = await readFile(new URL('./detect-post-deploy-release.mjs', import.meta.url), 'utf8');
const unitConverterSmoke = await readFile(new URL('./lib/unit-converter-production-smoke.mjs', import.meta.url), 'utf8');
const crontabSmoke = await readFile(new URL('./smoke-crontab-generator-production.mjs', import.meta.url), 'utf8');
const randomPortE2E = await readFile(new URL('../src/tools/random-port-generator/random-port-generator.e2e.spec.ts', import.meta.url), 'utf8');
const ipv4SubnetE2E = await readFile(new URL('../src/tools/ipv4-subnet-calculator/ipv4-subnet-calculator.e2e.spec.ts', import.meta.url), 'utf8');
const phoneParserE2E = await readFile(new URL('../src/tools/phone-parser-and-formatter/phone-parser-and-formatter.e2e.spec.ts', import.meta.url), 'utf8');
const aggregate = await readFile(new URL('./verify-gate-aggregation.mjs', import.meta.url), 'utf8');
const classifier = await readFile(new URL('./classify-docs-only.mjs', import.meta.url), 'utf8');
const ciWorkflow = await readFile(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');

const mainSpecs = [
  'src/tools/json-workspace/json-workspace.e2e.spec.ts',
  'src/tools/json-diff/json-diff.e2e.spec.ts',
  'src/tools/json-viewer/json-viewer.e2e.spec.ts',
  'src/tools/password-generator/password-generator.e2e.spec.ts',
  'src/tools/uuid-generator/uuid-generator.e2e.spec.ts',
  'src/tools/random-port-generator/random-port-generator.e2e.spec.ts',
  'src/tools/ulid-generator/ulid-generator.e2e.spec.ts',
  'src/tools/math-evaluator/math-evaluator.e2e.spec.ts',
  'src/tools/base64-string-converter/base64-string-converter.e2e.spec.ts',
  'src/tools/url-encoder/url-encoder.e2e.spec.ts',
  'src/tools/url-parser/url-parser.e2e.spec.ts',
  'src/tools/chmod-calculator/chmod-calculator.e2e.spec.ts',
  'src/tools/nanoid-generator/nanoid-generator.e2e.spec.ts',
  'src/tools/hmac-generator/hmac-generator.e2e.spec.ts',
  'src/tools/color-contrast-checker/color-contrast-checker.e2e.spec.ts',
  'src/tools/docker-run-to-docker-compose-converter/docker-run-to-docker-compose-converter.e2e.spec.ts',
  'src/tools/prepare-deployment/prepare-deployment.e2e.spec.ts',
  'src/tools/regex-memo/regex-memo.e2e.spec.ts',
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
  'src/tools/unix-timestamp-converter/unix-timestamp-converter.e2e.spec.ts',
  'src/tools/pdf-signature-checker/pdf-signature-checker.e2e.spec.ts',
  'src/tools/color-converter/color-converter.e2e.spec.ts',
  'src/tools/date-time-converter/date-time-converter.e2e.spec.ts',
  'src/tools/json-to-csv/json-to-csv.e2e.spec.ts',
  'src/tools/json-to-yaml-converter/json-to-yaml.e2e.spec.ts',
  'src/tools/list-converter/list-converter.e2e.spec.ts',
  'src/tools/text-to-binary/text-to-binary.e2e.spec.ts',
  'src/tools/text-to-unicode/text-to-unicode.e2e.spec.ts',
  'src/tools/morse-code-converter/morse-code-converter.e2e.spec.ts',
  'src/tools/token-generator/token-generator.e2e.spec.ts',
  'src/tools/roman-numeral-converter/roman-numeral-converter.e2e.spec.ts',
  'src/tools/hash-text/hash-text.e2e.spec.ts',
  'src/tools/json-minify/json-minify.e2e.spec.ts',
  'src/tools/json-to-xml/json-to-xml.e2e.spec.ts',
  'src/tools/json-to-code/json-to-code.e2e.spec.ts',
  'src/tools/api-debugger/api-debugger.e2e.spec.ts',
  'src/tools/rmb-uppercase/rmb-uppercase.e2e.spec.ts',
  'src/tools/crontab-generator/crontab-generator.e2e.spec.ts',
  'src/tools/yaml-to-toml/yaml-to-toml.e2e.spec.ts',
  'src/tools/toml-to-yaml/toml-to-yaml.e2e.spec.ts',
  'src/tools/json-to-toml/json-to-toml.e2e.spec.ts',
  'src/tools/toml-to-json/toml-to-json.e2e.spec.ts',
  'src/tools/yaml-to-json-converter/yaml-to-json.e2e.spec.ts',
  'src/tools/yaml-viewer/yaml-viewer.e2e.spec.ts',
  'src/tools/csv-to-json/csv-to-json.e2e.spec.ts',
  'src/tools/sql-prettify/sql-prettify.e2e.spec.ts',
  'src/tools/base64-file-converter/base64-file-converter.e2e.spec.ts',
  'src/tools/pdf-merge/pdf-tools.e2e.spec.ts',
  'src/tools/ipv4-subnet-calculator/ipv4-subnet-calculator.e2e.spec.ts',
  'src/tools/ipv4-range-expander/ipv4-range-expander.e2e.spec.ts',
  'src/tools/xml-formatter/xml-formatter.e2e.spec.ts',
  'src/tools/xml-to-json/xml-to-json.e2e.spec.ts',
  'src/tools/markdown-to-html/markdown-to-html.e2e.spec.ts',
  'src/tools/case-converter/case-converter.e2e.spec.ts',
  'src/tools/user-agent-parser/user-agent-parser.e2e.spec.ts',
  'src/tools/otp-code-generator-and-validator/otp-code-generator.e2e.spec.ts',
  'src/tools/password-strength-analyser/password-strength-analyser.e2e.spec.ts',
  'src/tools/iban-validator-and-parser/iban-validator-and-parser.e2e.spec.ts',
  'src/tools/favicon-generator/favicon-generator.e2e.spec.ts',
  'src/tools/qr-code-generator/qr-code-generator.e2e.spec.ts',
  'src/tools/wifi-qr-code-generator/wifi-qr-code-generator.e2e.spec.ts',
  'src/tools/html-entities/html-entities.e2e.spec.ts',
  'src/tools/integer-base-converter/integer-base-converter.e2e.spec.ts',
  'src/tools/html-wysiwyg-editor/html-wysiwyg-editor.e2e.spec.ts',
  'src/tools/bcrypt/bcrypt.e2e.spec.ts',
  'src/tools/json-to-get-params/json-to-get-params.e2e.spec.ts',
  'src/tools/git-memo/git-memo.e2e.spec.ts',
  'src/tools/text-replacer/text-replacer.e2e.spec.ts',
  'src/tools/mime-types/mime-types.e2e.spec.ts',
  'src/tools/phone-parser-and-formatter/phone-parser-and-formatter.e2e.spec.ts',
  'src/tools/image-resize/image-resize.e2e.spec.ts',
  'src/tools/image-crop/image-crop.e2e.spec.ts',
  'src/tools/image-color-picker/image-color-picker.e2e.spec.ts',
  'src/tools/image-compress/image-compress.e2e.spec.ts',
  'src/tools/image-to-pdf/image-to-pdf.e2e.spec.ts',
  'src/tools/text-diff/text-diff.e2e.spec.ts',
  'src/tools/rsa-key-pair-generator/rsa-key-pair-generator.e2e.spec.ts',
  'src/tools/whois-lookup/whois-lookup.e2e.spec.ts',
  'src/tools/meta-tag-generator/meta-tag-generator.e2e.spec.ts',
  'src/tools/ipv4-address-converter/ipv4-address-converter.e2e.spec.ts',
  'src/tools/mac-address-generator/mac-address-generator.e2e.spec.ts',
  'src/tools/camera-recorder/camera-recorder.e2e.spec.ts',
  'src/tools/mac-address-lookup/mac-address-lookup.e2e.spec.ts',
  'src/tools/svg-placeholder-generator/svg-placeholder-generator.e2e.spec.ts',
  'src/tools/temperature-converter/temperature-converter.e2e.spec.ts',
  'src/tools/px-rem-converter/px-rem-converter.e2e.spec.ts',
  'src/pages/home-task-discovery.e2e.spec.ts',
  'src/pages/static-html-discovery.e2e.spec.ts',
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
  'p0-seo-tool-responsive',
  'percentage-calculator-responsive',
  'eta-calculator-responsive',
  'jwt-parser-responsive',
  'unit-converter-responsive',
  'crontab-generator-responsive',
  'config-converter-responsive',
  'otp-password-iban-responsive',
  'favicon-qr-wifi-generators-responsive',
  'html-entities-base-wysiwyg-responsive',
  'bcrypt-json-query-git-memo-responsive',
  'text-mime-phone-responsive',
  'image-tools-svg-placeholder-responsive',
  'p1-existing-route-workflows-responsive',
  'csv-to-json-sql-prettify-responsive',
  'ipv4-network-tools-responsive',
  'pdf-tools-responsive',
  'xml-to-json-markdown-to-html-responsive',
  'case-converter-user-agent-parser-responsive',
  'xml-formatter-yaml-prettify-responsive',
  'json-toml-yaml-converters-responsive',
  'temperature-px-rem-responsive',
  'eight-existing-routes-responsive',
  'hash-json-converters-responsive',
  'json-to-code-generation-responsive',
  'morse-code-converter-responsive',
  'roman-numeral-converter-responsive',
  'random-port-generator-responsive',
];

function jobSection(name, nextName) {
  const start = verify.indexOf(`  ${name}:\n`);
  assert.notEqual(start, -1, 'Verify must retain the ' + name + ' job');
  const end = nextName ? verify.indexOf(`  ${nextName}:\n`, start + 1) : -1;
  return verify.slice(start, end === -1 ? verify.length : end);
}

const mainValidation = jobSection('main-validation', 'api-studio-validation');
const apiStudioValidation = jobSection('api-studio-validation', 'build');
const buildGate = jobSection('build');

test('homepage discovery is asserted against the actual prerendered HTML in both validation classifiers', () => {
  assert.ok(buildSeoSource.includes("import { assertHomepageDiscovery } from './homepage-discovery.mjs';"));
  assert.ok(buildSeoSource.includes("const homepageDiscovery = assertHomepageDiscovery(homepage.html);"));
  assert.ok(homepageDiscoveryNodeCheck.includes("assertHomepageDiscovery"));
  assert.ok(homepageDiscoverySource.includes('const MIN_FEATURED_TASK_CARDS = 5;'));
  assert.ok(homepageDiscoverySource.includes('const MIN_CATEGORY_TOOL_LINKS = 20;'));
  assert.ok(ci.includes('scripts/homepage-discovery.node-check.mjs'));
  assert.ok(verify.includes('scripts/homepage-discovery.node-check.mjs'));
});

test('CI keeps the quality gates and does not launch browser suites on PR/push', () => {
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
  assert.equal(ci.split('pnpm run build').length - 1, 1, 'CI build must remain manual-dispatch only');
  assert.doesNotMatch(ci, /pnpm exec playwright test|pnpm exec playwright install chromium/);
});

test('Main validation keeps its Cloudflare build and runs all Main browser specs on the same output', () => {
  const mainBuild = mainValidation.indexOf('name: 类型检查 + 构建');
  const fonts = mainValidation.indexOf('name: Install Noto CJK fonts for readable multilingual screenshots');
  const chromium = mainValidation.indexOf('name: Install Chromium for targeted E2E');
  const e2e = mainValidation.indexOf('name: E2E — JSON Workspace privacy');
  const outputCheck = mainValidation.indexOf('name: 校验产物');
  for (const index of [mainBuild, fonts, chromium, e2e, outputCheck]) {
    assert.notEqual(index, -1, 'Main validation is missing a required step');
  }
  assert.ok(mainBuild < fonts && fonts < chromium && chromium < e2e && e2e < outputCheck);
  assert.equal((mainValidation.match(/pnpm exec playwright install chromium/g) || []).length, 1);
  for (const spec of mainSpecs) {
    assert.equal(mainValidation.split(spec).length - 1, 1, 'Main spec must appear exactly once: ' + spec);
    assert.ok(!apiStudioValidation.includes(spec), 'Main spec must not move to API Studio lane: ' + spec);
  }
});

test('Production browser regression uses current Main test harness after the Production deploy SHA is independently proven', () => {
  const productionJob = postDeploySmoke.split('\n  production-smoke:\n')[1] ?? '';
  const browserJob = postDeploySmoke.split('\n  production-homepage-visual:\n')[1] ?? '';

  assert.match(
    productionJob,
    /TARGET_SHA: \$\{\{ needs\.detect-site-changes\.outputs\.deploy_sha \}\}/,
    'Production smoke must independently validate the exact deployable site SHA',
  );
  assert.match(
    browserJob,
    /ref: \$\{\{ needs\.detect-site-changes\.outputs\.current_main_sha \}\}/,
    'Production browser tests must check out the exact current Main test harness',
  );
  assert.doesNotMatch(
    browserJob,
    /ref: \$\{\{ needs\.detect-site-changes\.outputs\.deploy_sha \}\}/,
    'Test-only E2E files may be newer than the last site-deployable SHA',
  );
  assert.ok(browserJob.includes('src/tools/ipv4-subnet-calculator/ipv4-subnet-calculator.e2e.spec.ts'));
  assert.ok(ipv4SubnetE2E.includes('loads every first-party JavaScript and CSS resource successfully'));
  assert.ok(ipv4SubnetE2E.includes('status !== 304'), 'Valid cache revalidation must not be treated as an asset failure');
  assert.ok(browserJob.includes('src/tools/phone-parser-and-formatter/phone-parser-and-formatter.e2e.spec.ts'));
  assert.ok(phoneParserE2E.includes('offers spreadsheet-safe and raw CSV exports without silently changing raw values'));
});

test('Main route-asset regression is exercised against the explicit production-mode build', () => {
  assert.ok(mainValidation.includes('VITE_VERCEL_ENV: production'));
  assert.ok(mainValidation.includes('src/tools/random-port-generator/random-port-generator.e2e.spec.ts'));
  assert.ok(mainValidation.includes('name: Upload Random Port Generator responsive screenshot'));
  assert.ok(mainValidation.includes('test-results/**/random-port-generator-320.png'));
});

test('API Studio lane is path-gated and fails closed when the classifier is unavailable', () => {
  assert.ok(verify.includes('api_studio_validation: ${{ steps.classify.outputs.api_studio_validation }}'));
  assert.ok(apiStudioValidation.includes("needs.classify-docs-only.result != 'success'"));
  assert.ok(apiStudioValidation.includes("needs.classify-docs-only.outputs.api_studio_validation == 'true'"));
  assert.ok(buildGate.includes('API_STUDIO_VALIDATION_REQUIRED: ${{ needs.classify-docs-only.outputs.api_studio_validation }}'));
  assert.ok(aggregate.includes('apiStudioValidationRequired'));
  assert.ok(classifier.includes("'api_studio_validation=' + String(apiStudioValidation)"));
  assert.match(
    ciWorkflow,
    /if: \$\{\{\s*github\.event_name == 'workflow_dispatch'\s*\}\}\s*run: pnpm run build/,
    'CI may keep a Main build only behind the explicit workflow_dispatch recovery trigger',
  );
  assert.equal(
    ciWorkflow.split('run: pnpm run build').length - 1,
    1,
    'CI must contain only the one manual-dispatch Main build; Verify owns PR/push builds',
  );
  assert.ok(verify.includes('run: pnpm run build'), 'Verify owns the Main production build used by browser E2E');
});

test('API Studio validates its separate build and browser suite on its own runner', () => {
  const install = apiStudioValidation.indexOf('pnpm install --frozen-lockfile');
  const fonts = apiStudioValidation.indexOf('name: Install Noto CJK fonts for readable multilingual screenshots');
  const chromium = apiStudioValidation.indexOf('name: Install Chromium for API Studio E2E');
  const build = apiStudioValidation.indexOf('name: 构建独立 API Studio 产品站');
  const e2e = apiStudioValidation.indexOf('name: API Studio 独立站浏览器验收');
  assert.ok(install !== -1 && fonts > install && chromium > fonts && build > chromium && e2e > build);
  assert.ok(apiStudioValidation.includes('API_STUDIO_SITE_URL: https://apistudio.digdevbox.com'));
  assert.ok(apiStudioValidation.includes('name: api-studio-product-dist'));
  assert.ok(apiStudioValidation.includes('name: api-studio-product-visual'));
  assert.equal((apiStudioValidation.match(/pnpm exec playwright install chromium/g) || []).length, 1);
  assert.ok(!apiStudioValidation.includes('name: E2E — JSON Workspace privacy'));
});

test('All original Main screenshot and trace artifacts remain in the Main lane', () => {
  for (const artifact of mainArtifacts) {
    const expected = 'name: ' + artifact + '-${{ github.sha }}';
    assert.ok(mainValidation.includes(expected), 'Main lane is missing artifact ' + artifact);
    assert.ok(!apiStudioValidation.includes(expected), 'Main artifact must not move to API Studio lane: ' + artifact);
    assert.ok(!ci.includes(expected), 'Main artifact must not move into CI: ' + artifact);
  }
  assert.ok(mainValidation.includes('name: Upload Unit Converter responsive screenshots'));
  assert.ok(mainValidation.includes('name: Upload Crontab Generator responsive screenshots'));
  assert.ok(mainValidation.includes('name: Upload Image tools and SVG Placeholder responsive screenshots'));
  assert.ok(mainValidation.includes('name: Upload Hash Text and JSON converters responsive screenshots'));
  assert.ok(mainValidation.includes('name: 上传产物（便于人工核对）'));
});

test('Stable required build context aggregates both independently validated products', () => {
  assert.match(ci, /^name: ci/m);
  assert.match(verify, /^name: verify/m);
  assert.ok(verify.includes('  classify-docs-only:'));
  assert.ok(verify.includes('  main-validation:'));
  assert.ok(verify.includes('  api-studio-validation:'));
  assert.ok(verify.includes('  build:'));
  assert.ok(buildGate.includes('needs: [classify-docs-only, main-validation, api-studio-validation]'));
  assert.ok(buildGate.includes('if: ${{ !cancelled() }}'));
  assert.ok(buildGate.includes('run: node scripts/verify-gate-aggregation.mjs'));
  for (const name of ['CLASSIFIER_RESULT', 'DOCS_ONLY', 'REUSE_MAIN_CHECKS', 'MAIN_VALIDATION_RESULT', 'API_STUDIO_VALIDATION_RESULT']) {
    assert.ok(buildGate.includes(name), 'Aggregator must receive ' + name);
  }
  assert.ok(!aggregate.includes('always()'));
});

test('Both product lanes preserve the fail-open classifier fallback and cancellation semantics', () => {
  for (const [name, section] of [['Main', mainValidation], ['API Studio', apiStudioValidation]]) {
    assert.ok(section.includes('needs: classify-docs-only'));
    assert.ok(section.includes("if: ${{ !cancelled() && (needs.classify-docs-only.result != 'success'"));
    assert.ok(section.includes('needs.classify-docs-only.result != \'success\' ||'));
  }
});

test('Both classifier jobs run the ownership and aggregate-gate tests', () => {
  const command = 'run: node --test scripts/workflow-validation-ownership.check.mjs scripts/verify-gate-aggregation.node-check.mjs';
  assert.ok(ci.includes(command));
  assert.ok(verify.includes(command));
});

test('Post-deploy detector allocates a runner only for successful Main push Verify or manual dispatch', () => {
  const detectorJob = postDeploySmoke.split('\n  detect-site-changes:\n')[1]?.split('\n  production-smoke:\n')[0] ?? '';
  assert.ok(detectorJob, 'Production detector job must exist');
  assert.ok(detectorJob.includes("    if: ${{ github.event_name == 'workflow_dispatch' || (github.event_name == 'workflow_run' && github.event.workflow_run.event == 'push' && github.event.workflow_run.head_branch == 'main' && github.event.workflow_run.conclusion == 'success') }}\n"), 'Only manual dispatch or successful Main push Verify may allocate the detector runner');
  assert.ok(postDeploySmoke.includes('\n  production-smoke:\n    needs: detect-site-changes\n'), 'Production smoke must remain downstream of detector classification');
});

test('Post-deploy SEO smoke description stays synchronized with the JSON Workspace feature copy', () => {
  const description = 'Format and validate JSON, search an interactive tree, copy JSONPath and node values, query with JSONPath, infer JSON Schema, and convert to YAML or CSV in your browser.';
  assert.ok(localesEn.includes(description), 'English JSON Workspace locale copy changed; review its smoke baseline');
  assert.ok(postDeploySmoke.includes("description: '" + description + "'"), 'Post-deploy smoke must assert the exact current JSON Workspace description');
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


test('Post-deploy Production smoke verifies the Crontab Generator route and its five-field promise', () => {
  assert.ok(postDeploySmoke.includes('name: Verify Crontab Generator production route and five-field Unix contract'));
  assert.ok(postDeploySmoke.includes('run: node scripts/smoke-crontab-generator-production.mjs'));
  assert.ok(crontabSmoke.includes("new URL('/crontab-generator/', origin)"));
  assert.ok(crontabSmoke.includes('inspectCrontabGeneratorProductionPage'));
  const validHtml = '<!doctype html><html><head><title>Crontab Generator — Unix Cron Schedule</title><meta name="description" content="Validate five-field Unix cron expressions, understand their meaning and preview upcoming runs in an IANA time zone."><link rel="canonical" href="https://www.digdevbox.com/crontab-generator/"></head><body><h1>Crontab Generator</h1><p>Standard five-field Unix cron with next five scheduled times.</p></body></html>';
  const accepted = inspectCrontabGeneratorProductionPage({
    status: 200,
    finalUrl: 'https://www.digdevbox.com/crontab-generator/',
    body: validHtml,
    origin: 'https://www.digdevbox.com',
  });
  assert.equal(accepted.ok, true);
  const rejected = inspectCrontabGeneratorProductionPage({
    status: 200,
    finalUrl: 'https://www.digdevbox.com/',
    body: validHtml,
    origin: 'https://www.digdevbox.com',
  });
  assert.equal(rejected.ok, false);
});

test('Post-deploy Production smoke verifies Random Port Generator assets and its real task journey', () => {
  assert.ok(postDeploySmoke.includes('name: Verify Random Port Generator production assets and Generate/Refresh/Copy at desktop and 320px'));
  assert.ok(postDeploySmoke.includes('run: pnpm exec playwright test src/tools/random-port-generator/random-port-generator.e2e.spec.ts --project=chromium --reporter=line'));
  assert.ok(randomPortE2E.includes("test('loads all route assets, refreshes a valid port and copies the exact result'"));
  assert.ok(randomPortE2E.includes("test('keeps the port and actions inside a 320px viewport'"));
  assert.ok(randomPortE2E.includes('failedAssets'));
  assert.ok(randomPortE2E.includes("grantPermissions(['clipboard-read', 'clipboard-write'])"));
  assert.ok(releaseDetector.includes("controlFiles.includes('.github/workflows/post-deploy-seo-smoke.yml')"));
});
