import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CRAWL_CONTROL_FILES = new Set([
  '.github/workflows/seo-production-crawl.yml',
  'scripts/seo-crawl-gate.mjs',
  'scripts/detect-seo-production-crawl.mjs',
]);

const NON_DEPLOYED_PATHS = [
  '.github/',
  'scripts/',
  'strategy/',
  'ops/',
];

const NON_DEPLOYED_FILES = new Set([
  'README.md',
  'CONTRIBUTING.md',
  'DEVELOPER_HANDOFF.md',
]);

export function isDeployableSiteFile(filename) {
  const path = String(filename ?? '');
  return !NON_DEPLOYED_FILES.has(path)
    && !NON_DEPLOYED_PATHS.some(prefix => path.startsWith(prefix));
}

export function classifyProductionCrawl({ eventName, source, changedFiles = [] }) {
  if (eventName !== 'workflow_run') {
    return {
      shouldRun: true,
      waitForDeploy: false,
      reason: 'Scheduled/manual crawl: inspect current production without waiting for a new deployment.',
      deployableFiles: [],
      crawlControlChanged: false,
    };
  }

  if (!source || source.conclusion !== 'success' || source.head_branch !== 'main') {
    return {
      shouldRun: false,
      waitForDeploy: false,
      reason: 'The exact Verify run did not complete successfully on main; skip the production crawl.',
      deployableFiles: [],
      crawlControlChanged: false,
    };
  }

  const files = changedFiles.map(file => String(file));
  const deployableFiles = files.filter(isDeployableSiteFile);
  const crawlControlChanged = files.some(file => CRAWL_CONTROL_FILES.has(file));
  const shouldRun = deployableFiles.length > 0 || crawlControlChanged;

  return {
    shouldRun,
    waitForDeploy: deployableFiles.length > 0,
    reason: shouldRun
      ? (deployableFiles.length > 0
          ? 'A production-deployable file changed in the exact Verify commit.'
          : 'Crawler control-plane files changed; crawl current production without a site deployment wait.')
      : 'Only project-control documentation or non-deployed scripts changed; skip the production crawl.',
    deployableFiles,
    crawlControlChanged,
  };
}

async function main() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!eventName || !eventPath || !outputPath) {
    throw new Error('GITHUB_EVENT_NAME, GITHUB_EVENT_PATH and GITHUB_OUTPUT are required.');
  }

  const event = JSON.parse(readFileSync(eventPath, 'utf8'));
  const source = event.workflow_run ?? null;
  let changedFiles = [];

  if (eventName === 'workflow_run'
      && source?.conclusion === 'success'
      && source?.head_branch === 'main') {
    if (!source.head_sha) {
      throw new Error('The completed Verify event did not contain a head SHA.');
    }
    const repository = process.env.GITHUB_REPOSITORY;
    const token = process.env.GITHUB_TOKEN;
    if (!repository || !token) {
      throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required for exact-commit classification.');
    }

    const response = await fetch(
      'https://api.github.com/repos/' + repository + '/commits/' + source.head_sha,
      {
        headers: {
          authorization: 'Bearer ' + token,
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
        },
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok) {
      throw new Error('GitHub commit API returned HTTP ' + response.status + ' for ' + source.head_sha + '.');
    }
    const commit = await response.json();
    changedFiles = (commit.files ?? []).map(file => file.filename);
    if (changedFiles.length >= 300) {
      throw new Error('The commit file list reached the GitHub API 300-file limit; refusing to classify an incomplete file set.');
    }
    console.log('Inspecting exact Verify commit ' + source.head_sha + '.');
    console.log('Changed files: ' + changedFiles.join(', '));
  }

  const decision = classifyProductionCrawl({ eventName, source, changedFiles });
  console.log(decision.reason);
  console.log('Deployable production files: ' + decision.deployableFiles.join(', '));
  console.log('Crawler control-plane changed: ' + decision.crawlControlChanged);
  appendFileSync(
    outputPath,
    'should_run=' + String(decision.shouldRun) + '\n'
      + 'wait_for_deploy=' + String(decision.waitForDeploy) + '\n',
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
