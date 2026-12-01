import { appendFileSync, readFileSync } from 'node:fs';

const API_STUDIO_PATH_PREFIXES = [
  'product-api-studio/',
  'src/api-studio-product/',
  'src/tools/api-debugger/',
  'scripts/api-studio-seo',
  'scripts/build-api-studio',
  'functions/api/relay-limiter',
];

const API_STUDIO_EXACT_PATHS = new Set([
  'src/pages/ApiStudio.page.vue',
  'src/styles/api-studio-tokens.css',
  'src/themes/api-studio.ts',
  'functions/api/apiproxy.js',
]);

export function isApiStudioFile(filename) {
  return API_STUDIO_EXACT_PATHS.has(filename)
    || API_STUDIO_PATH_PREFIXES.some(prefix => filename.startsWith(prefix));
}

const API_STUDIO_TEST_FILE = /\.(?:spec|test)\.[cm]?[jt]sx?$/i;

export function isApiStudioDeployableFile(filename) {
  const path = String(filename ?? '');
  return isApiStudioFile(path) && !API_STUDIO_TEST_FILE.test(path);
}

export function classifyApiStudioSmoke({
  eventName,
  currentSha,
  source,
  changedFiles = [],
}) {
  if (eventName === 'workflow_dispatch') {
    return {
      shouldSmoke: true,
      deploySha: currentSha,
      waitForDeploy: false,
      reason: 'Manual smoke against the currently served custom host.',
    };
  }

  if (!source || source.conclusion !== 'success') {
    return {
      shouldSmoke: false,
      deploySha: source?.head_sha ?? currentSha,
      waitForDeploy: false,
      reason: 'Verify did not succeed; skip API Studio production smoke.',
    };
  }

  const shouldSmoke = changedFiles.some(isApiStudioFile);
  const waitForDeploy = changedFiles.some(isApiStudioDeployableFile);
  return {
    shouldSmoke,
    deploySha: source.head_sha,
    waitForDeploy,
    reason: !shouldSmoke
      ? 'The exact Verify commit did not change API Studio; skip the product-specific smoke.'
      : waitForDeploy
        ? 'API Studio deployable code or assets changed; wait for the exact Pages deployment before Production smoke.'
        : 'Only API Studio tests changed; run the Production smoke against the currently served host without waiting for a product deployment.',
  };
}

async function main() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  const currentSha = process.env.GITHUB_SHA;
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const source = event.workflow_run ?? null;
  let changedFiles = [];

  if (eventName === 'workflow_run' && source?.conclusion === 'success') {
    if (!source.head_sha) {
      throw new Error('The completed Verify event did not contain a head SHA.');
    }

    const repository = process.env.GITHUB_REPOSITORY;
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch(
      `https://api.github.com/repos/${repository}/commits/${source.head_sha}`,
      {
        headers: {
          authorization: `Bearer ${token}`,
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
        },
        signal: AbortSignal.timeout(15000),
      },
    );

    if (!response.ok) {
      throw new Error(`GitHub commit API returned HTTP ${response.status} for ${source.head_sha}.`);
    }

    const commit = await response.json();
    changedFiles = (commit.files ?? []).map(file => file.filename);
    console.log(`Inspecting exact Verify commit ${source.head_sha} (${changedFiles.length} files).`);
    console.log('Changed files: ' + changedFiles.join(', '));
  }

  const decision = classifyApiStudioSmoke({
    eventName,
    currentSha,
    source,
    changedFiles,
  });

  console.log(decision.reason);
  const output = [
    `should_smoke=${decision.shouldSmoke}`,
    `deploy_sha=${decision.deploySha}`,
    `wait_for_deploy=${decision.waitForDeploy}`,
  ].join('\n') + '\n';
  appendFileSync(process.env.GITHUB_OUTPUT, output);
}

const isDirectExecution = process.argv[1]
  && new URL(import.meta.url).pathname === process.argv[1];

if (isDirectExecution) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
