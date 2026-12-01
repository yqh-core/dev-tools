## Second-pass evidence update — 2026-12-01 after API Studio PR #380

**Current Main:** e89d5613f6d6c522f947f0c177d6ce223225b366.

### Exact merge-reuse acceptance

- PR #379 Main commit 7f776b2bf52a0bb66af52df62414d21d106129b2 demonstrated the exact-tree reuse path.
- After PR #380 merged, Main classifier CI #46613674516 and Verify #46613674460 each explicitly logged that the merge tree matched the tested PR head and exact-head CI/Verify passed. Both expensive Main jobs were safely skipped while deployment/production checks continued. This is measured behavior on two merges, not a configuration-only assumption.
- API Studio PR #380 exact head 458198bac8a159957afe889da92dc6284493f345 passed CI #46611721283 (11m05s total), Verify #46611721230 and both Pages Previews. The merge SHA is e89d5613f6d6c522f947f0c177d6ce223225b366.
- API Studio production smoke #46613720311 SUCCESS; Main post-deploy smoke #46613720271 SUCCESS including homepage visual acceptance. Main crawler #46613720436 passed deploy wait and was still crawling Main when this update was written.

### Repeated-start root cause

- Seven PR head SHAs across about 63 minutes triggered 14 CI/Verify starts.
- Six stale runs were cancelled and five intermediate heads failed. In the sampled PR runs, created_at equalled run_started_at; no queue-delay evidence was observed.
- The dominant evidenced waste was premature/intermediate PR-head pushes, not a demonstrated shortage of parallel runners. The working correction is a single coherent batch and final head, not higher concurrency.

### Next performance experiment

- Main Playwright config: fullyParallel=true, CI workers=1, retries=2. The Main CI command covers 22 Chromium spec files. Total CI on #380 was 11m05s; isolated E2E step duration was not captured.
- After Production acceptance, record exact E2E step duration, test count, retries/flakes and available memory evidence. Compare one workers=2 run on the same runner class while holding retry policy constant. Compare wall time, failures/OOM and billed minutes; keep default unchanged unless evidence supports it.
- Do not merge CI and Verify until step-level profile proves safe non-overlap. Preserve independent responsibilities.

### Deferred action runtime maintenance

Several workflow files use v4-era actions: checkout@v4 (14 references), setup-node@v4 (13), upload-artifact@v4 (19), pnpm/action-setup@v4 (6), cache@v4 and download-artifact@v4. Node 20 deprecation warnings were observed. Track one compatibility-audited dependency maintenance PR after active product work; do not blindly upgrade during this release.

### Docs-only fast path

The classifier is fail-closed, permits only root handoff docs, strategy Markdown and ops/engineering-session Markdown, and keeps CI/build job identities. Source, assets, guides, workflows, tests, package/lockfiles, mixed/unknown/truncated diffs must run full checks. This docs-only PR is the next real proof that required contexts remain mergeable and not Pending when heavy jobs skip.

---
# GitHub Actions efficiency audit — 2026-12-01

**Repository:** yqh-core/dev-tools  
**Current Main at rebase:** 49c81532e585d786539a0a5c37c9cff13566f471  
**Status:** initial controls are re-based on current Main; exact-head validation remains pending.

## Bounded run-history sample

| Workflow / event | Count | Success | Failure | Cancelled | Average elapsed |
|---|---:|---:|---:|---:|---:|
| SEO production crawl / workflow_run | 32 | 31 | 0 | 1 | ~1.1 min |
| CI / pull_request | 28 | 21 | 7 | 0 | ~8.5 min |
| Verify / pull_request | 28 | 22 | 6 | 0 | ~3.9 min |
| CI / push (Main) | 3 | 3 | 0 | 0 | ~9.8 min |
| Verify / push (Main) | 3 | 3 | 0 | 0 | ~4.3 min |

Average elapsed is run_started_at to updated_at, not queue delay or monthly billing.

## Findings

1. SEO crawl was triggered by every completed Verify; non-Main runs were rejected only after a runner started. Run #46578446817 skipped deploy wait, crawl and final gate after classification.
2. The latest 100-run sample contained 32 crawl starts with repeated source SHA clusters: 20 on ab3ffcf, 9 on 28f537f, 2 on 05d8737 and 1 on 2bab518.
3. CI and Verify had no per-PR concurrency, so obsolete work could continue after a new PR head.
4. Markdown-only PR #375 incurred full CI #46580171779 (~7m44s) and Verify #46580171785 (~4m26s).
5. Issue #345 records a missing 10-second wait causing a nominal 15-minute poll to exhaust in roughly 37 seconds.
6. API Studio Production smoke #46582344676 failed one stale label assertion (5/6 other checks passed); PR #376 corrected the test and merged as 49c8153 after exact-head CI #46583617667 and Verify #46583617533 passed.

## Controls in this PR

- SEO crawl workflow_run is filtered to Main only, with the original detector retained.
- CI and Verify have separate concurrency groups keyed by workflow + PR number. Only PR runs cancel older PR runs; Main checks never cancel.
- A conservative docs-only classifier and tests are added. Only root AGENTS.md / START_HERE.md / DEVELOPER_HANDOFF.md, strategy Markdown and ops/engineering-sessions Markdown qualify.
- Existing heavy job IDs ci and build remain. They skip only at job level after a successful docs-only classification. Unknown / mixed / renamed / truncated / failed classifier paths run full validation.
- No existing test step was deleted; no top-level path filters were added.

## Acceptance

- Exact-head CI and Verify pass after this rebase.
- A PR Verify must not start SEO Production crawl.
- A deployable Main Verify may start the appropriate production crawl.
- The next docs-only PR must show required ci / build contexts green or not Pending when heavy jobs skip.
- A new PR head must cancel obsolete PR runs while Main checks remain untouched.
- Compare run counts, queue delay, skip rate and p50/p95 for 30 days.

## Deferred

- CI / Verify build deduplication until step timing and cache hit rates show an opportunity.
- Changed-area E2E selection until classification is proven.
- No Cloudflare account, DNS, secrets, billing, WAF, self-hosted runner or scheduled automation changes.