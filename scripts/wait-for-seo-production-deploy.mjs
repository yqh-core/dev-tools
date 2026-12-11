import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const API_VERSION = '2022-11-28';
const CLOUDFLARE_MAIN_CHECK = 'Cloudflare Pages: coderkit';

export async function waitForExactProductionDeployment({
  eventName,
  targetSha,
  repository,
  token,
  waitForDeploy,
  fetchImpl = fetch,
  sleepImpl = ms => new Promise(resolve => setTimeout(resolve, ms)),
  maxAttempts = 90,
  pollIntervalMs = 10000,
  onProgress = () => {},
}) {
  if (eventName !== 'workflow_run') {
    return {
      targetIsCurrent: true,
      deploymentCompleted: false,
      reason: 'No workflow_run Verify SHA is being awaited; preserve the scheduled/manual Main-only crawl behavior.',
    };
  }

  if (!/^[0-9a-f]{40}$/i.test(targetSha || '')) {
    throw new Error('A valid exact Verify target SHA is required for workflow_run deployment checks.');
  }
  if (!repository || !token) {
    throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required for current-Main deployment checks.');
  }

  const normalizedTarget = targetSha.toLowerCase();
  const headers = {
    authorization: 'Bearer ' + token,
    accept: 'application/vnd.github+json',
    'x-github-api-version': API_VERSION,
  };

  async function getJson(url, label) {
    const response = await fetchImpl(url, {
      headers,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      throw new Error(label + ' API HTTP ' + response.status);
    }
    return response.json();
  }

  async function getCurrentMainSha() {
    const payload = await getJson(
      'https://api.github.com/repos/' + repository + '/commits/main',
      'GitHub current Main',
    );
    const sha = String(payload.sha || '').toLowerCase();
    if (!/^[0-9a-f]{40}$/.test(sha)) {
      throw new Error('GitHub did not return a valid current Main commit SHA.');
    }
    return sha;
  }

  async function isTargetCurrent() {
    return (await getCurrentMainSha()) === normalizedTarget;
  }

  // Catch a superseded Verify event before performing any deployment wait.
  if (!(await isTargetCurrent())) {
    return {
      targetIsCurrent: false,
      deploymentCompleted: false,
      reason: 'The completed Verify SHA is no longer current Main; skip this superseded event.',
    };
  }

  if (waitForDeploy !== true) {
    // Crawler-control-only changes still need a final re-check immediately
    // before they are allowed to unlock the production crawl.
    const targetIsCurrent = await isTargetCurrent();
    return {
      targetIsCurrent,
      deploymentCompleted: false,
      reason: targetIsCurrent
        ? 'Current Main still matches the successful Verify SHA.'
        : 'Main advanced after the initial detector check; skip this superseded event.',
    };
  }

  const checksUrl = 'https://api.github.com/repos/' + repository
    + '/commits/' + normalizedTarget + '/check-runs';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    // Main can advance after detect-site-changes has completed. Re-check it
    // on every poll before waiting for a deployment belonging to the old SHA.
    if (!(await isTargetCurrent())) {
      return {
        targetIsCurrent: false,
        deploymentCompleted: false,
        reason: 'Main advanced while waiting for the deployment; skip this superseded event.',
      };
    }

    const payload = await getJson(checksUrl, 'GitHub check-run');
    const deployment = (payload.check_runs || []).find(item =>
      item.head_sha?.toLowerCase() === normalizedTarget
      && item.name === CLOUDFLARE_MAIN_CHECK,
    );

    if (deployment?.status === 'completed') {
      if (deployment.conclusion !== 'success') {
        throw new Error('Cloudflare Pages deployment concluded ' + deployment.conclusion
          + ': ' + (deployment.details_url || 'no details URL'));
      }

      // Close the race between the final deployment check and unlocking the
      // crawl job. The crawl job also requires this explicit output to be true.
      const targetIsCurrent = await isTargetCurrent();
      return {
        targetIsCurrent,
        deploymentCompleted: true,
        reason: targetIsCurrent
          ? 'Exact Cloudflare Main deployment succeeded and the Verify SHA remains current Main.'
          : 'Main advanced after the exact deployment completed; skip this superseded event.',
      };
    }

    onProgress({
      attempt,
      maxAttempts,
      status: deployment?.status || 'check not created',
    });

    if (attempt < maxAttempts) {
      await sleepImpl(pollIntervalMs);
    }
  }

  throw new Error('dev-tools Cloudflare deployment did not complete within the configured polling window.');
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
  const targetSha = eventName === 'workflow_run'
    ? source?.head_sha
    : process.env.TARGET_SHA;

  const result = await waitForExactProductionDeployment({
    eventName,
    targetSha,
    repository: process.env.GITHUB_REPOSITORY,
    token: process.env.GITHUB_TOKEN,
    waitForDeploy: process.env.WAIT_FOR_DEPLOY === 'true',
    onProgress: ({ attempt, maxAttempts, status }) => {
      console.log('Waiting for the exact Main Pages deployment (' + attempt + '/' + maxAttempts + '): ' + status);
    },
  });

  appendFileSync(outputPath, 'target_is_current=' + String(result.targetIsCurrent) + '\n');
  if (result.targetIsCurrent) {
    console.log(result.reason);
  }
  else {
    console.log('::notice::' + result.reason);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
