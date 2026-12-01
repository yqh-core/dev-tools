import { appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const API_VERSION = '2022-11-28';

function latestRun(runs, workflowPath, headSha) {
  return (runs ?? [])
    .filter(run => run.path === workflowPath
      && run.name === (workflowPath.endsWith('/ci.yml') ? 'ci' : 'verify')
      && run.event === 'pull_request'
      && run.head_sha === headSha)
    .sort((a, b) => Number(b.run_attempt ?? 1) - Number(a.run_attempt ?? 1)
      || Date.parse(b.updated_at ?? b.created_at ?? 0) - Date.parse(a.updated_at ?? a.created_at ?? 0))[0] ?? null;
}

function hasSuccessfulJob(run, jobs, requiredJobName) {
  if (!run || run.status !== 'completed' || run.conclusion !== 'success') return false;
  const job = (jobs?.[String(run.id)] ?? []).find(item => item.name === requiredJobName);
  return job?.status === 'completed' && job.conclusion === 'success';
}

/**
 * Reuse is allowed only when the exact merged PR is proven, its Git tree is
 * byte-identical to Main, and both exact-head Actions jobs have passed.
 */
export function canReuseMainMergeChecks({
  eventName,
  ref,
  mergeSha,
  pullRequests = [],
  mergeTreeSha,
  headTreeSha,
  runs = [],
  jobs = {},
}) {
  if (eventName !== 'push' || ref !== 'refs/heads/main' || !mergeSha) return false;

  const matches = pullRequests.filter(pr =>
    pr.merged_at
    && pr.base?.ref === 'main'
    && pr.merge_commit_sha === mergeSha
    && Boolean(pr.head?.sha),
  );
  if (matches.length !== 1) return false;

  const headSha = matches[0].head.sha;
  if (!mergeTreeSha || !headTreeSha || mergeTreeSha !== headTreeSha) return false;

  const ciRun = latestRun(runs, '.github/workflows/ci.yml', headSha);
  const verifyRun = latestRun(runs, '.github/workflows/verify.yml', headSha);
  if (!ciRun || !verifyRun) return false;

  return hasSuccessfulJob(ciRun, jobs, 'ci')
    && hasSuccessfulJob(verifyRun, jobs, 'build');
}

async function requestJson(url, headers) {
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error('GitHub API HTTP ' + response.status + ' for ' + url);
  }
  return response.json();
}

async function detect() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  const ref = process.env.GITHUB_REF;
  const mergeSha = process.env.GITHUB_SHA;
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  if (eventName !== 'push' || ref !== 'refs/heads/main') {
    return { reuse: false, reason: 'Not a Main push; run normal checks.' };
  }
  if (!mergeSha || !repository || !token) {
    return { reuse: false, reason: 'Required identity/token unavailable; run full Main checks.' };
  }

  const headers = {
    authorization: 'Bearer ' + token,
    accept: 'application/vnd.github+json',
    'x-github-api-version': API_VERSION,
  };
  const root = 'https://api.github.com/repos/' + repository;
  const pullRequests = await requestJson(root + '/commits/' + mergeSha + '/pulls?per_page=20', headers);
  const matchingPrs = (pullRequests ?? []).filter(pr =>
    pr.merged_at && pr.base?.ref === 'main' && pr.merge_commit_sha === mergeSha && pr.head?.sha,
  );
  if (matchingPrs.length !== 1) {
    return { reuse: false, reason: 'No single exact merged Main PR was proven; run full Main checks.' };
  }

  const headSha = matchingPrs[0].head.sha;
  const [mergeCommit, headCommit, runPayload] = await Promise.all([
    requestJson(root + '/git/commits/' + mergeSha, headers),
    requestJson(root + '/git/commits/' + headSha, headers),
    requestJson(root + '/actions/runs?head_sha=' + encodeURIComponent(headSha)
      + '&event=pull_request&per_page=100', headers),
  ]);
  const runs = runPayload.workflow_runs ?? [];
  const ciRun = latestRun(runs, '.github/workflows/ci.yml', headSha);
  const verifyRun = latestRun(runs, '.github/workflows/verify.yml', headSha);
  if (!ciRun || !verifyRun) {
    return { reuse: false, reason: 'Exact PR-head CI or Verify run was not found; run full Main checks.' };
  }

  const [ciJobs, verifyJobs] = await Promise.all([
    requestJson(root + '/actions/runs/' + ciRun.id + '/jobs?per_page=100', headers),
    requestJson(root + '/actions/runs/' + verifyRun.id + '/jobs?per_page=100', headers),
  ]);
  const reusable = canReuseMainMergeChecks({
    eventName,
    ref,
    mergeSha,
    pullRequests: matchingPrs,
    mergeTreeSha: mergeCommit.tree?.sha,
    headTreeSha: headCommit.tree?.sha,
    runs,
    jobs: {
      [String(ciRun.id)]: ciJobs.jobs ?? [],
      [String(verifyRun.id)]: verifyJobs.jobs ?? [],
    },
  });

  return reusable
    ? { reuse: true, reason: 'Exact merged PR tree matches the tested PR head; latest exact-head CI and Verify jobs both passed. Reuse those checks while Main deployment and Production smoke still run.' }
    : { reuse: false, reason: 'The exact tree or a required PR-head job was not proven successful; run full Main checks.' };
}

async function main() {
  let decision;
  try {
    decision = await detect();
  } catch (error) {
    // Never block a release because a read-only optimization lookup failed.
    // The safe fallback is always the full Main CI + Verify path.
    decision = {
      reuse: false,
      reason: 'Could not prove exact PR-head check reuse (' + error.message + '); fail open to full Main checks.',
    };
  }
  console.log(decision.reason);
  appendFileSync(process.env.GITHUB_OUTPUT, 'reuse_main_checks=' + String(decision.reuse) + '\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
