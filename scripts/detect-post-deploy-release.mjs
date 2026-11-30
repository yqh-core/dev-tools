import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isDeployableSiteFile } from './lib/site-file-classifier.mjs';

export async function findLatestDeployableCommit({
  headSha,
  maxDepth = 20,
  fetchCommit,
}) {
  if (!headSha || typeof fetchCommit !== 'function') {
    throw new TypeError('headSha and fetchCommit are required');
  }

  let cursor = headSha;
  for (let depth = 0; depth < maxDepth && cursor; depth += 1) {
    const commit = await fetchCommit(cursor);
    const files = commit.files ?? [];
    if (files.length >= 300) {
      throw new Error('GitHub returned the 300-file commit limit; refusing to classify an incomplete file list.');
    }

    const deployableFiles = files
      .map(file => typeof file === 'string' ? file : file.filename)
      .filter(Boolean)
      .filter(isDeployableSiteFile);

    if (deployableFiles.length > 0) {
      return {
        deploySha: cursor,
        waitForDeploy: true,
        deployableFiles,
      };
    }

    cursor = commit.parents?.[0]?.sha ?? '';
  }

  return {
    deploySha: headSha,
    waitForDeploy: false,
    deployableFiles: [],
  };
}

async function fetchCommit(repository, sha, token) {
  const response = await fetch(
    'https://api.github.com/repos/' + repository + '/commits/' + sha,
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
    throw new Error('GitHub commit API returned HTTP ' + response.status + ' for ' + sha + '.');
  }
  return response.json();
}

async function main() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  const outputPath = process.env.GITHUB_OUTPUT;
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  if (!eventName || !eventPath || !outputPath || !repository || !token) {
    throw new Error('GITHUB_EVENT_NAME, GITHUB_EVENT_PATH, GITHUB_OUTPUT, GITHUB_REPOSITORY and GITHUB_TOKEN are required.');
  }

  const event = JSON.parse(readFileSync(eventPath, 'utf8'));
  let deploySha = process.env.GITHUB_SHA ?? '';
  let waitForDeploy = false;
  let checkEtaRelease = false;
  let checkHomepageVisual = false;

  if (eventName === 'workflow_dispatch') {
    checkEtaRelease = true;
    checkHomepageVisual = true;
    console.log('Manual Production smoke: validate the current release and capture current homepage visuals.');
  } else if (eventName === 'workflow_run') {
    const source = event.workflow_run;
    deploySha = source?.head_sha ?? deploySha;
    if (source?.conclusion === 'success' && source?.head_branch === 'main') {
      const result = await findLatestDeployableCommit({
        headSha: source.head_sha,
        fetchCommit: sha => fetchCommit(repository, sha, token),
      });
      deploySha = result.deploySha;
      waitForDeploy = result.waitForDeploy;
      checkEtaRelease = result.deployableFiles.some(path => path.startsWith('src/tools/eta-calculator/'));
      checkHomepageVisual = result.deployableFiles.length > 0;
      console.log('Exact successful Verify SHA: ' + source.head_sha);
      console.log('Latest deployable commit: ' + deploySha);
      console.log('Deployable files: ' + result.deployableFiles.join(', '));
    } else {
      console.log('Source Verify did not succeed on main; Production smoke will skip.');
    }
  } else {
    throw new Error('Unsupported event: ' + eventName);
  }

  appendFileSync(
    outputPath,
    'deploy_sha=' + deploySha + '\n'
      + 'wait_for_deploy=' + String(waitForDeploy) + '\n'
      + 'check_eta_release=' + String(checkEtaRelease) + '\n'
      + 'check_homepage_visual=' + String(checkHomepageVisual) + '\n',
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
