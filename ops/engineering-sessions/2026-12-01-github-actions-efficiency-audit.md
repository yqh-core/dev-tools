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