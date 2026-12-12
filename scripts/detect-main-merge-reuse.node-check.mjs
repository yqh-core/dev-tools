import assert from 'node:assert/strict';
import test from 'node:test';
import { canReuseMainMergeChecks } from './detect-main-merge-reuse.mjs';

const mergeSha = 'a'.repeat(40);
const headSha = 'b'.repeat(40);
const treeSha = 'c'.repeat(40);
const pr = {
  merged_at: '2026-12-01T07:02:01Z',
  merge_commit_sha: mergeSha,
  base: { ref: 'main' },
  head: { sha: headSha },
};
const runs = [
  { id: 10, name: 'ci', path: '.github/workflows/ci.yml', event: 'pull_request', head_sha: headSha, status: 'completed', conclusion: 'success', run_attempt: 1 },
  { id: 11, name: 'verify', path: '.github/workflows/verify.yml', event: 'pull_request', head_sha: headSha, status: 'completed', conclusion: 'success', run_attempt: 1 },
];
const jobs = {
  '10': [{ name: 'ci', status: 'completed', conclusion: 'success' }],
  '11': [{ name: 'build', status: 'completed', conclusion: 'success' }],
};
const valid = overrides => canReuseMainMergeChecks({
  eventName: 'push',
  ref: 'refs/heads/main',
  mergeSha,
  pullRequests: [pr],
  mergeTreeSha: treeSha,
  headTreeSha: treeSha,
  runs,
  jobs,
  ...overrides,
});

test('reuses only a tree-identical exact merged PR with successful exact-head CI and Verify', () => {
  assert.equal(valid(), true);
});

test('direct pushes, non-Main events and missing PR association fall back to full checks', () => {
  assert.equal(valid({ eventName: 'workflow_dispatch' }), false);
  assert.equal(valid({ ref: 'refs/heads/feature' }), false);
  assert.equal(valid({ pullRequests: [] }), false);
});

test('unmerged PRs, wrong base, wrong merge SHA and ambiguous associations fail closed', () => {
  assert.equal(valid({ pullRequests: [{ ...pr, merged_at: null }] }), false);
  assert.equal(valid({ pullRequests: [{ ...pr, base: { ref: 'release' } }] }), false);
  assert.equal(valid({ pullRequests: [{ ...pr, merge_commit_sha: 'd'.repeat(40) }] }), false);
  assert.equal(valid({ pullRequests: [pr, { ...pr, head: { sha: 'e'.repeat(40) } }] }), false);
});

test('tree mismatches and missing tree identities run full Main checks', () => {
  assert.equal(valid({ headTreeSha: 'd'.repeat(40) }), false);
  assert.equal(valid({ mergeTreeSha: null }), false);
});

test('missing, stale, skipped, cancelled or failed CI/Verify jobs never get reused', () => {
  assert.equal(valid({ runs: runs.slice(0, 1) }), false);
  assert.equal(valid({ jobs: { ...jobs, '11': [{ name: 'build', status: 'completed', conclusion: 'skipped' }] } }), false);
  assert.equal(valid({ jobs: { ...jobs, '10': [{ name: 'ci', status: 'completed', conclusion: 'failure' }] } }), false);
  assert.equal(valid({ jobs: { ...jobs, '11': [] } }), false);
  const newerFailedVerify = [
    ...runs,
    { ...runs[1], id: 12, status: 'completed', conclusion: 'failure', run_attempt: 2, updated_at: '2026-12-01T08:00:00Z' },
  ];
  assert.equal(valid({ runs: newerFailedVerify, jobs: { ...jobs, '12': [{ name: 'build', status: 'completed', conclusion: 'failure' }] } }), false);
});

test('requires the exact PR-head SHA and expected workflow path, not another successful workflow', () => {
  const wrongHeadRuns = runs.map(run => ({ ...run, head_sha: 'f'.repeat(40) }));
  assert.equal(valid({ runs: wrongHeadRuns }), false);
  const wrongWorkflowRuns = runs.map(run => ({ ...run, path: '.github/workflows/other.yml' }));
  assert.equal(valid({ runs: wrongWorkflowRuns }), false);
});
