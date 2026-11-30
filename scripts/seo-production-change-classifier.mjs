import { appendFileSync } from 'node:fs';

/**
 * Shared path policy for the nine-site production crawl.
 * Product sources, deployed content, build scripts and runtime configuration
 * remain deployable by default. Only known project-control material is excluded.
 */
const NON_DEPLOYABLE_PREFIXES = ['.github/', 'strategy/', 'ops/'];

const NON_DEPLOYABLE_FILES = new Set([
  'README.md',
  'CONTRIBUTING.md',
  'DEVELOPER_HANDOFF.md',
  'scripts/seo-crawl-gate.mjs',
  'scripts/seo-production-change-classifier.mjs',
  'src/pages/homepage-visual-baseline.e2e.spec.ts',
]);

const CRAWL_CONTROL_FILES = new Set([
  '.github/workflows/seo-production-crawl.yml',
  'scripts/seo-crawl-gate.mjs',
  'scripts/seo-production-change-classifier.mjs',
]);

export function classifyProductionCrawlChanges(
  changedFiles,
  { eventName = 'workflow_run', sourceValid = true } = {},
) {
  if (eventName !== 'workflow_run') {
    const runCurrentProduction = ['push', 'workflow_dispatch', 'schedule'].includes(eventName);
    return {
      shouldRun: runCurrentProduction,
      waitForDeploy: false,
      deployableFiles: [],
      crawlControlFiles: [],
      reason: runCurrentProduction
        ? 'manual, scheduled or crawler-control push scans current production'
        : 'unsupported event',
    };
  }

  if (!sourceValid) {
    return {
      shouldRun: false,
      waitForDeploy: false,
      deployableFiles: [],
      crawlControlFiles: [],
      reason: 'source Verify did not succeed on main',
    };
  }

  const normalized = [...new Set((changedFiles ?? [])
    .map(file => String(file).replaceAll('\\\\', '/').replace(/^\\.\\//, ''))
    .filter(Boolean))];

  const isNonDeployable = file =>
    NON_DEPLOYABLE_PREFIXES.some(prefix => file.startsWith(prefix))
    || NON_DEPLOYABLE_FILES.has(file);

  const deployableFiles = normalized.filter(file => !isNonDeployable(file));
  const crawlControlFiles = normalized.filter(file => CRAWL_CONTROL_FILES.has(file));
  const shouldRun = deployableFiles.length > 0 || crawlControlFiles.length > 0;
  const waitForDeploy = deployableFiles.length > 0;

  return {
    shouldRun,
    waitForDeploy,
    deployableFiles,
    crawlControlFiles,
    reason: !shouldRun
      ? 'project-control documentation or unrelated CI change; skip crawl'
      : waitForDeploy
        ? 'production files changed; wait for exact Main deployment'
        : 'crawler control changed; crawl current production without a deployment wait',
  };
}

function selfTest() {
  const cases = [
    { name: 'project handoff and portfolio docs do not deploy', files: ['DEVELOPER_HANDOFF.md', 'strategy/ROADMAP.md', 'ops/engineering-sessions/today.md', 'README.md'], expected: [false, false] },
    { name: 'Main source waits for deployment', files: ['src/pages/Home.page.vue'], expected: [true, true] },
    { name: 'locale content waits for deployment', files: ['locales/en.yml'], expected: [true, true] },
    { name: 'independent API Studio docs/build output remains deployable', files: ['product-api-studio/docs/first-request/index.html'], expected: [true, true] },
    { name: 'build scripts remain deployable', files: ['scripts/build-seo.mjs'], expected: [true, true] },
    { name: 'crawler workflow alone scans current production', files: ['.github/workflows/seo-production-crawl.yml'], expected: [true, false] },
    { name: 'crawl evaluator alone scans current production', files: ['scripts/seo-crawl-gate.mjs'], expected: [true, false] },
    { name: 'change classifier alone scans current production', files: ['scripts/seo-production-change-classifier.mjs'], expected: [true, false] },
    { name: 'unrelated CI workflow change skips crawl', files: ['.github/workflows/verify.yml'], expected: [false, false] },
    { name: 'control docs plus product source waits for deployment', files: ['strategy/ROADMAP.md', 'src/pages/Home.page.vue'], expected: [true, true] },
    { name: 'crawler control plus project docs scans current production', files: ['ops/session.md', '.github/workflows/seo-production-crawl.yml'], expected: [true, false] },
  ];

  for (const testCase of cases) {
    const actual = classifyProductionCrawlChanges(testCase.files);
    const actualPair = [actual.shouldRun, actual.waitForDeploy];
    if (JSON.stringify(actualPair) !== JSON.stringify(testCase.expected)) {
      throw new Error(
        'self-test failed: ' + testCase.name
        + '; expected ' + JSON.stringify(testCase.expected)
        + ', received ' + JSON.stringify(actualPair),
      );
    }
  }

  const failedSource = classifyProductionCrawlChanges(['src/pages/Home.page.vue'], {
    eventName: 'workflow_run',
    sourceValid: false,
  });
  if (failedSource.shouldRun || failedSource.waitForDeploy) {
    throw new Error('self-test failed: unsuccessful Verify must skip the crawl');
  }

  for (const eventName of ['workflow_dispatch', 'schedule', 'push']) {
    const currentProduction = classifyProductionCrawlChanges([], { eventName });
    if (!currentProduction.shouldRun || currentProduction.waitForDeploy) {
      throw new Error('self-test failed: ' + eventName + ' must scan current production without deploy wait');
    }
  }

  console.log('PASS: SEO production change classifier self-tests (docs-only, product files, build scripts, crawler controls and current-production events)');
}

if (process.argv.includes('--self-test')) {
  selfTest();
} else if (process.argv.includes('--github-output')) {
  const changedFiles = JSON.parse(process.env.CHANGED_FILES_JSON || '[]');
  const sourceValid = process.env.EVENT_NAME !== 'workflow_run'
    || process.env.SOURCE_VALID === 'true';
  const result = classifyProductionCrawlChanges(changedFiles, {
    eventName: process.env.EVENT_NAME,
    sourceValid,
  });
  if (!process.env.GITHUB_OUTPUT) {
    throw new Error('GITHUB_OUTPUT is required when using --github-output');
  }
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    'should_run=' + String(result.shouldRun) + '\n'
      + 'wait_for_deploy=' + String(result.waitForDeploy) + '\n',
  );
  console.log('SEO production change classification');
  console.log('  should_run=' + result.shouldRun);
  console.log('  wait_for_deploy=' + result.waitForDeploy);
  console.log('  reason=' + result.reason);
  console.log('  deployable=' + result.deployableFiles.join(', '));
  console.log('  crawl_controls=' + result.crawlControlFiles.join(', '));
} else {
  throw new Error('Use --self-test or --github-output');
}
