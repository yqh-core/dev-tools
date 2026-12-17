/**
 * Shared deployability classifier for the Main post-deploy gate and nine-site crawl.
 *
 * This does not configure Cloudflare Pages Git preview/build triggers. It decides
 * whether the post-deploy gate waits for a new deployment. Unknown files are
 * deployable by default so new site code cannot silently skip release verification.
 */
const NON_DEPLOYABLE_PREFIXES = [
  '.github/',
  'docs/seo/',
  'strategy/',
  'ops/',
  'product-api-studio/',
  'src/api-studio-product/',
];

const NON_DEPLOYABLE_FILES = new Set([
  'README.md',
  'CONTRIBUTING.md',
  'DEVELOPER_HANDOFF.md',
  'START_HERE.md',
  'scripts/build-api-studio.mjs',
  'scripts/api-studio-seo.mjs',
  'src/pages/homepage-visual-baseline.e2e.spec.ts',
  'src/tools/crontab-generator/cron-schedule.test.ts',
  'src/tools/crontab-generator/crontab-generator.e2e.spec.ts',
  // Type declaration used only by the PDF Playwright fixture adapter.
  'src/tools/pdf-merge/pdf-lib-test-adapter.fixture.mjs',
  'src/tools/pdf-merge/pdf-lib-test-adapter.fixture.d.mts',
  'scripts/detect-seo-production-crawl.mjs',
  'scripts/detect-seo-production-crawl.test.mjs',
  // GitHub Actions-only wait helper; it does not participate in the site build.
  'scripts/wait-for-seo-production-deploy.mjs',
  'scripts/detect-post-deploy-release.mjs',
  'scripts/detect-post-deploy-release.test.mjs',
  'scripts/lib/deployment-identity.mjs',
  'scripts/lib/deployment-identity.test.mjs',
  'scripts/post-deploy-workflow.test.mjs',
  'scripts/detect-api-studio-smoke.mjs',
  'scripts/detect-api-studio-smoke.test.mjs',
  'scripts/seo-crawl-gate.mjs',
  'scripts/seo-crawl-gate.test.mjs',
  // Shared HTML start-tag scanner used by SEO build/crawl validation only.
  'scripts/html-href-attributes.mjs',
  'scripts/lib/site-file-classifier.mjs',
  'scripts/lib/site-file-classifier.test.mjs',
  'scripts/lib/deployment-polling.mjs',
  'scripts/lib/http-status-checker-production-smoke.mjs',
  'scripts/lib/http-status-checker-production-smoke.test.mjs',
  'scripts/lib/unit-converter-production-smoke.mjs',
  'scripts/lib/crontab-generator-production-smoke.mjs',
  'scripts/smoke-crontab-generator-production.mjs',
  'scripts/smoke-unit-converter-production.mjs',
  'scripts/unit-converter-production-smoke.node-check.mjs',
  'scripts/workflow-validation-ownership.check.mjs',
  'scripts/lib/deployment-polling.test.mjs',
  'scripts/detect-main-merge-reuse.mjs',
  'scripts/detect-main-merge-reuse.node-check.mjs',
  'scripts/seo-crawl-gate-selection.node-check.mjs',
]);

const CRAWL_CONTROL_FILES = new Set([
  '.github/workflows/seo-production-crawl.yml',
  '.github/workflows/post-deploy-seo-smoke.yml',
  'scripts/seo-crawl-gate.mjs',
]);

export function isCrawlControlFile(filename) {
  return CRAWL_CONTROL_FILES.has(String(filename ?? ''));
}

const TEST_ONLY_SOURCE_SUFFIX = /\.(?:test|spec|e2e(?:\.spec)?|node-check)\.[cm]?[jt]sx?$/i;

function isTestOnlySourceFile(path) {
  // These paths are inputs to Vitest/Playwright or repository self-checks, not
  // the prerendered site. Keep unknown non-test files deployable by default.
  const codeArea = path.startsWith('src/') || path.startsWith('scripts/');
  return codeArea && TEST_ONLY_SOURCE_SUFFIX.test(path);
}

export function isDeployableSiteFile(filename) {
  const path = String(filename ?? '');
  return !NON_DEPLOYABLE_PREFIXES.some(prefix => path.startsWith(prefix))
    && !NON_DEPLOYABLE_FILES.has(path)
    && !isTestOnlySourceFile(path);
}
