import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isDeployableSiteFile } from './lib/site-file-classifier.mjs';

const PRODUCTION_SMOKE_CONTROL_FILES = new Set([
  '.github/workflows/post-deploy-seo-smoke.yml',
  'scripts/detect-post-deploy-release.mjs',
  'scripts/lib/site-file-classifier.mjs',
  'scripts/lib/deployment-identity.mjs',
  'scripts/lib/deployment-polling.mjs',
  'scripts/lib/crontab-generator-production-smoke.mjs',
  'scripts/smoke-crontab-generator-production.mjs',
  'src/pages/homepage-visual-baseline.e2e.spec.ts',
]);

export function classifyProductionSmokeChanges({ files, complete = true }) {
  if (!complete || !Array.isArray(files) || files.length === 0 || files.length >= 300) {
    return {
      shouldSmoke: true,
      waitForDeploy: true,
      checkHomepageVisual: true,
      checkEtaRelease: true,
      deployableFiles: [],
      controlFiles: [],
      reason: 'Changed-file scope is incomplete; fail open and run the full Production smoke.',
    };
  }

  const paths = files.map(file => {
    if (typeof file === 'string') return file;
    if (file && typeof file.filename === 'string' && file.filename.length > 0) return file.filename;
    return null;
  });
  if (paths.some(path => path === null)) {
    return {
      shouldSmoke: true,
      waitForDeploy: true,
      checkHomepageVisual: true,
      checkEtaRelease: true,
      deployableFiles: [],
      controlFiles: [],
      reason: 'Changed-file response contained an unknown entry; fail open and run the full Production smoke.',
    };
  }
  const deployableFiles = paths.filter(isDeployableSiteFile);
  const controlFiles = paths.filter(path => PRODUCTION_SMOKE_CONTROL_FILES.has(path));
  // Editing the homepage visual test contract must validate it against the live site,
  // even though the spec itself does not produce a deployable asset or require a deploy.
  // Workflow-contract edits also run the browser regression and crawler HTML checks.
  const homepageVisualTestChanged = controlFiles.includes('src/pages/homepage-visual-baseline.e2e.spec.ts');
  const releaseClassifierChanged = controlFiles.includes('scripts/detect-post-deploy-release.mjs');
  const checkProductionBrowserJourneys = deployableFiles.length > 0
    || homepageVisualTestChanged
    || releaseClassifierChanged
    || controlFiles.includes('.github/workflows/post-deploy-seo-smoke.yml');
  return {
    shouldSmoke: deployableFiles.length > 0 || controlFiles.length > 0,
    waitForDeploy: deployableFiles.length > 0,
    checkHomepageVisual: checkProductionBrowserJourneys,
    checkEtaRelease: deployableFiles.some(path => path.startsWith('src/tools/eta-calculator/')),
    deployableFiles,
    controlFiles,
    reason: deployableFiles.length > 0
      ? 'A Main Production-deployable file changed; run the relevant Production smoke.'
      : homepageVisualTestChanged
        ? 'The homepage visual test contract changed; validate it against the current Production release without waiting for a site deployment.'
        : releaseClassifierChanged
          ? 'The Production release classifier changed; exercise the existing live browser lane without waiting for a site deployment.'
          : controlFiles.length > 0
          ? 'Production smoke / deployment-identity controls changed; run the guard without a new site deployment.'
        : 'Only docs, API Studio-only or unrelated control-plane files changed; skip the Main Production smoke.',
  };
}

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

/**
 * Resolve the release that Production should represent when a Verify event
 * arrives after main has already advanced. The GitHub compare result is the
 * ancestry proof: only "ahead" (trigger is an ancestor of current main) or
 * "identical" is accepted. Diverged/behind/unknown states fail closed.
 */
export async function resolveCurrentMainRelease({
  triggerSha,
  currentMainSha,
  maxDepth = 20,
  fetchCommit,
  compareCommits,
}) {
  if (!triggerSha || !currentMainSha || typeof fetchCommit !== 'function'
      || typeof compareCommits !== 'function') {
    throw new TypeError('triggerSha, currentMainSha, fetchCommit and compareCommits are required');
  }

  const comparison = await compareCommits(triggerSha, currentMainSha);
  const compareStatus = comparison?.status;
  if (compareStatus !== 'identical' && compareStatus !== 'ahead') {
    throw new Error(
      'Refusing stale-trigger Production smoke: Verify SHA ' + triggerSha
        + ' is not proven as an ancestor of current Main SHA ' + currentMainSha
        + ' (GitHub compare status: ' + (compareStatus || 'unknown') + ').',
    );
  }

  const release = await findLatestDeployableCommit({
    headSha: currentMainSha,
    maxDepth,
    fetchCommit,
  });

  const triggerCommit = await fetchCommit(triggerSha);
  const triggerFiles = triggerCommit.files ?? [];
  const compareFiles = comparison.files ?? [];
  const complete = Array.isArray(triggerCommit.files)
    && triggerFiles.length < 300
    && (compareStatus === 'identical'
      || (Array.isArray(comparison.files) && compareFiles.length < 300));
  const scope = classifyProductionSmokeChanges({
    files: [...triggerFiles, ...compareFiles],
    complete,
  });

  return {
    ...release,
    ...scope,
    triggerSha,
    currentMainSha,
    supersededTrigger: triggerSha !== currentMainSha,
    ancestryProven: true,
    compareStatus,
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

async function fetchComparison(repository, baseSha, headSha, token) {
  const response = await fetch(
    'https://api.github.com/repos/' + repository + '/compare/' + baseSha + '...' + headSha,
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
    throw new Error('GitHub compare API returned HTTP ' + response.status
      + ' for ' + baseSha + '...' + headSha + '.');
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
  let shouldSmoke = false;
  let checkEtaRelease = false;
  let checkHomepageVisual = false;
  let triggerSha = '';
  let currentMainSha = '';
  let supersededTrigger = false;

  if (eventName === 'workflow_dispatch') {
    shouldSmoke = true;
    checkEtaRelease = true;
    checkHomepageVisual = true;
    console.log('Manual Production smoke: validate the current release and capture current homepage visuals.');
  } else if (eventName === 'workflow_run') {
    const source = event.workflow_run;
    triggerSha = source?.head_sha ?? deploySha;
    deploySha = triggerSha;
    if (source?.conclusion === 'success' && source?.head_branch === 'main') {
      const currentMain = await fetchCommit(repository, 'main', token);
      currentMainSha = currentMain.sha ?? '';
      if (!currentMainSha) {
        throw new Error('GitHub did not return the current Main commit SHA; refusing Production smoke.');
      }

      const result = await resolveCurrentMainRelease({
        triggerSha,
        currentMainSha,
        fetchCommit: sha => fetchCommit(repository, sha, token),
        compareCommits: (baseSha, headSha) => fetchComparison(repository, baseSha, headSha, token),
      });
      deploySha = result.deploySha;
      waitForDeploy = result.waitForDeploy;
      shouldSmoke = result.shouldSmoke;
      supersededTrigger = result.supersededTrigger;
      checkEtaRelease = result.checkEtaRelease;
      checkHomepageVisual = result.checkHomepageVisual;
      console.log('Exact successful Verify SHA: ' + triggerSha);
      console.log('Current Main SHA: ' + currentMainSha);
      console.log('Verify ancestry proof: ' + result.compareStatus);
      console.log('Superseded Verify trigger: ' + supersededTrigger);
      console.log('Production smoke decision: ' + result.reason);
      console.log('Latest deployable Main commit: ' + deploySha);
      console.log('New deployable files: ' + result.deployableFiles.join(', '));
      console.log('Production smoke control files: ' + result.controlFiles.join(', '));
    } else {
      console.log('Source Verify did not succeed on main; Production smoke will skip.');
    }
  } else {
    throw new Error('Unsupported event: ' + eventName);
  }

  appendFileSync(
    outputPath,
    'should_smoke=' + String(shouldSmoke) + '\n'
      + 'deploy_sha=' + deploySha + '\n'
      + 'wait_for_deploy=' + String(waitForDeploy) + '\n'
      + 'check_eta_release=' + String(checkEtaRelease) + '\n'
      + 'check_homepage_visual=' + String(checkHomepageVisual) + '\n'
      + 'trigger_sha=' + triggerSha + '\n'
      + 'current_main_sha=' + currentMainSha + '\n'
      + 'superseded_trigger=' + String(supersededTrigger) + '\n',
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
