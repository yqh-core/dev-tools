import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { waitForExactProductionDeployment } from './wait-for-seo-production-deploy.mjs';

const targetSha = 'a'.repeat(40);
const newerSha = 'b'.repeat(40);
const repository = 'yqh-core/dev-tools';
const token = 'test-token';

function response(payload, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    json: async () => payload,
  };
}

function queuedFetch(steps) {
  const requests = [];
  const pending = [...steps];

  const fetchImpl = async (url) => {
    requests.push(url);
    const step = pending.shift();
    assert.ok(step, 'unexpected request: ' + url);
    assert.ok(url.includes(step.path), 'expected ' + step.path + ' in ' + url);
    if (step.error) {
      throw step.error;
    }
    return response(step.payload, step.response);
  };

  return { fetchImpl, requests, pending };
}

const main = sha => ({ path: '/commits/main', payload: { sha } });
function compare(baseSha, headSha, files = [{ filename: 'docs/seo/current-checkpoint.md', status: 'modified' }]) {
  return {
    path: '/compare/' + baseSha + '...' + headSha,
    payload: {
      status: 'ahead',
      base_commit: { sha: baseSha },
      merge_base_commit: { sha: baseSha },
      total_commits: 1,
      commits: [{ sha: headSha }],
      files,
    },
  };
}

const checks = (status, conclusion) => ({
  path: '/commits/' + targetSha + '/check-runs',
  payload: {
    check_runs: [{
      head_sha: targetSha,
      name: 'Cloudflare Pages: coderkit',
      status,
      conclusion,
      details_url: 'https://example.invalid/cloudflare-check',
    }],
  },
});

test('skips a superseded Verify event when later Main contains deployable changes', async () => {
  const queue = queuedFetch([
    main(newerSha),
    compare(targetSha, newerSha, [{ filename: 'src/pages/Home.page.vue', status: 'modified' }]),
  ]);
  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: true,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, false);
  assert.equal(result.deploymentCompleted, false);
  assert.equal(queue.requests.length, 2);
  assert.equal(queue.requests[1].includes('/compare/'), true);
});

test('re-checks current Main on every wait cycle and exits when Main advances with deployable files', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    checks('in_progress'),
    main(newerSha),
    compare(targetSha, newerSha, [{ filename: 'src/pages/Home.page.vue', status: 'modified' }]),
  ]);
  const sleeps = [];

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: true,
    fetchImpl: queue.fetchImpl,
    sleepImpl: async ms => sleeps.push(ms),
    pollIntervalMs: 5000,
  });

  assert.equal(result.targetIsCurrent, false);
  assert.equal(result.deploymentCompleted, false);
  assert.equal(queue.requests.length, 5);
  assert.deepEqual(sleeps, [5000]);
});

test('re-checks Main after exact deployment succeeds and rejects deployable descendants', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    checks('completed', 'success'),
    main(newerSha),
    compare(targetSha, newerSha, [{ filename: 'src/pages/Home.page.vue', status: 'modified' }]),
  ]);

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: true,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, false);
  assert.equal(result.deploymentCompleted, true);
});

test('accepts the exact deployment when later Main commits are fully proven docs-only', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    checks('completed', 'success'),
    main(newerSha),
    compare(targetSha, newerSha),
  ]);

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: true,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, true);
  assert.equal(result.deploymentCompleted, true);
  assert.match(result.reason, /non-deployable/);
});

test('permits the crawl only when exact deployment succeeds and Main remains on that SHA', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    checks('completed', 'success'),
    main(targetSha),
  ]);

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: true,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, true);
  assert.equal(result.deploymentCompleted, true);
  assert.match(result.reason, /remains current Main/);
});

test('fails closed when the exact Cloudflare deployment does not succeed', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    checks('completed', 'failure'),
  ]);

  await assert.rejects(
    waitForExactProductionDeployment({
      eventName: 'workflow_run',
      targetSha,
      repository,
      token,
      waitForDeploy: true,
      fetchImpl: queue.fetchImpl,
    }),
    /Cloudflare Pages deployment concluded failure/,
  );
});

test('fails closed when the exact deployment does not appear before the poll limit', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(targetSha),
    { path: '/commits/' + targetSha + '/check-runs', payload: { check_runs: [] } },
    main(targetSha),
    { path: '/commits/' + targetSha + '/check-runs', payload: { check_runs: [] } },
  ]);

  await assert.rejects(
    waitForExactProductionDeployment({
      eventName: 'workflow_run',
      targetSha,
      repository,
      token,
      waitForDeploy: true,
      fetchImpl: queue.fetchImpl,
      sleepImpl: async () => {},
      maxAttempts: 2,
    }),
    /did not complete within the configured polling window/,
  );
});

test('allows a no-wait crawl only when a Main advance is proven docs-only', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(newerSha),
    compare(targetSha, newerSha),
  ]);

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: false,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, true);
  assert.equal(result.deploymentCompleted, false);
  assert.match(result.reason, /non-deployable/);
});

test('blocks a no-wait crawl when later Main contains deployable files', async () => {
  const queue = queuedFetch([
    main(targetSha),
    main(newerSha),
    compare(targetSha, newerSha, [{ filename: 'src/pages/Home.page.vue', status: 'modified' }]),
  ]);

  const result = await waitForExactProductionDeployment({
    eventName: 'workflow_run',
    targetSha,
    repository,
    token,
    waitForDeploy: false,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, false);
  assert.equal(result.deploymentCompleted, false);
});

test('preserves scheduled/manual crawl behavior without GitHub API calls', async () => {
  const queue = queuedFetch([]);

  const result = await waitForExactProductionDeployment({
    eventName: 'schedule',
    targetSha,
    repository,
    token,
    waitForDeploy: false,
    fetchImpl: queue.fetchImpl,
  });

  assert.equal(result.targetIsCurrent, true);
  assert.equal(queue.requests.length, 0);
  assert.equal(queue.pending.length, 0);
});

test('the workflow requires the current-SHA output before crawl and crawl-quality-gate', () => {
  const workflow = readFileSync(
    new URL('../.github/workflows/seo-production-crawl.yml', import.meta.url),
    'utf8',
  );

  assert.match(workflow, /target_is_current: \$\{\{ steps\.wait\.outputs\.target_is_current \}\}/);
  const waitStart = workflow.indexOf('  wait-for-deploy:');
  const crawlStart = workflow.indexOf('  crawl:', waitStart);
  const qualityGateStart = workflow.indexOf('  crawl-quality-gate:', crawlStart);
  const waitJob = workflow.slice(waitStart, crawlStart);
  const crawlJob = workflow.slice(crawlStart, qualityGateStart);
  const qualityGateJob = workflow.slice(qualityGateStart);

  assert.equal(waitJob.includes('needs.wait-for-deploy.outputs.target_is_current'), false);
  assert.ok(waitJob.includes('uses: actions/checkout@v7.0.1'));
  assert.ok(waitJob.includes('ref: main'));
  assert.ok(crawlJob.includes("needs.wait-for-deploy.outputs.target_is_current == 'true'"));
  assert.ok(qualityGateJob.includes("needs.wait-for-deploy.outputs.target_is_current == 'true'"));
  assert.match(workflow, /node scripts\/wait-for-seo-production-deploy\.mjs/);
});
