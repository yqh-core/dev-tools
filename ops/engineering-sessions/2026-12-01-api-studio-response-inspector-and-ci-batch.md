# Engineering session — API Studio response inspector batch and CI efficiency findings

**Date:** 2026-12-01  
**Repository:** `yqh-core/dev-tools`  
**Main baseline:** `00e52c5adc1ffe5884b2e5e2acce350257f1a0ad`  
**Feature branch:** `feat/api-studio-response-inspector`  
**Feature branch latest authored commit at session log creation:** `f5b8e9f3bc321b2f54ac65846549464344eb1ebc`  
**Status:** implementation prepared; PR checks, Preview and exact merge-SHA Production acceptance are pending.

## What was actually inspected

- Main PR #383 (JSON Workspace tree inspector) merged at the baseline SHA. Its PR-head CI/Verify and both Page Previews passed. Main merge-SHA CI #46652312013 and Verify #46652311844 passed. API Studio Production smoke #46652354816 passed and the nine-site technical crawl #46652354732 passed.
- The same Main revision's Post-deploy SEO smoke #46652354942 failed for a stale expected metadata string, not for a broken page or missing canonical. The production `/json-workspace/` title, canonical and H1 matched; only the workflow's expected description was old. The live description includes the newly shipped tree search and JSONPath/value copy language. Correct the smoke expectation in a separate, tightly scoped CI-test change; do not revert correct user-facing metadata or misreport the smoke as green.
- CI efficiency PR #384 is still open. The failed static contract check originally treated Verify's YAML folded `run: >-` command as though it were a missing Playwright command. That was a false-positive in the test, not a missing regression suite. The assertion was changed to inspect the actual folded block. The PR branch subsequently received further commits; at the last checkpoint, latest-head CI was running and Verify was pending. Do not claim #384 is complete until the same exact final head has terminal-success required checks and the expected Preview checks.
- Historical workflow data supports reducing repeated PR-head churn, not blindly increasing concurrency. Seven closely spaced PR heads generated paired CI/Verify runs with stale cancellations and intermediate failures. Earlier baseline sampling showed no evidence that queue delay, rather than redundant execution and elapsed build/test work, was the dominant bottleneck. Keep one final code head per batch and inspect run evidence at meaningful checkpoints instead of polling.

## API Studio response-inspector implementation prepared

The feature branch is based on the verified Main baseline and contains a bounded UI/product slice:

1. Recompose the response surface into Body / Headers / Tests, with active-state feedback, counts, keyboard-operable controls and Body as the default view after a new response.
2. Normalize upstream `Content-Type`; pretty-print only valid `application/json`, `text/json` or `+json`. Missing/non-JSON types and malformed JSON stay raw text.
3. Render response headers as original name/value pairs. Search is case-insensitive across both names and values; source order and casing are retained.
4. Rename the size concept to **displayed UTF-8 bytes**. It is calculated from the complete formatted, redacted text before body-search filtering and is not wire transfer size or upstream `Content-Length`.
5. Keep all body content text-only. HTML, SVG and script content is never embedded or executed. No Relay contract, SSRF policy, request execution, local persistence, backup or analytics behavior is changed.
6. Preserve complete-body copy, full-header copy, existing response redaction, assertion semantics, explicit manual retry and upstream-versus-Relay error classification.

Automated tests added/extended for MIME normalization, valid JSON and vendor JSON, plain-text JSON-looking content, malformed/missing Content-Type, HTML-as-text, empty bodies, searchable headers, keyboard section navigation, zero Relay calls while switching sections, and 320/390/1440 widths. These tests have been committed but **have not yet run on an exact PR head**. Never report the slice as passed or Production-shipped until the final CI/Verify, Preview and merge-SHA Production smoke all succeed.

## Long-term method changes reinforced

- Treat CI classifier/unit/lint/typecheck as the early, cheap layer. Main browser regression should have one clearly owned workflow; avoid running the same expensive browser suite twice for one PR head.
- Do not combine every incremental file edit into a new PR-head run. Prepare the feature and tests on a branch, do local/deterministic checks when available, then open/update one final PR head and run one required CI/Verify pair.
- Keep required check identities stable. Use conservative fail-closed path classification; unknown, mixed, renamed or incomplete path lists run full checks. Do not use top-level path filters that can leave required checks Pending.
- Keep PR concurrency isolated by workflow/PR and cancel obsolete PR work; never cancel Main deployment/release verification. Exact-tree Main reuse is valid only when the tested PR head and merged tree are identical and the exact head checks succeeded.
- Do not raise Playwright workers, retries, or concurrency without stage-level p50/p95 and resource measurements. Build-artifact sharing is a later measured optimization, not a speculative one.
- After any smoke failure, read the failed job once and classify whether it is product behavior, deployment identity, or stale test expectation before changing product code. Avoid blind reruns.
- Low-sample GSC/AdSense/analytics remain monitor-only. Spend engineering time on homepage first impression, tool usability, accurate instructions and competitor-level fit across the ten distinct product experiences.

## Next ordered work

1. Finish PR #384 on one final head; confirm exact required checks and the revised workflow ownership behavior before merge. Record actual wall-clock/duplicate-build reduction only after a Main release sample.
2. Correct the stale JSON Workspace post-deploy metadata expectation as a separate test-only fix; then verify its exact Main smoke. Do not change correct live page copy to satisfy stale test data.
3. Finish API Studio response inspector PR from this branch, keep the PR's final head stable, then require CI + Verify + API Studio Page Preview. Merge only after required checks are green; then require exact merge-SHA API Studio Production smoke.
4. Resume the ten-site portfolio matrix by tier. Main CoderKit / DigDevBox and API Studio remain active; DigImg security/Runner work remains owner-gated; apply only bounded, evidence-backed work to selective products; keep HOLD/FROZEN products paused until their documented gates are cleared.
5. After release, update `START_HERE.md`, the execution control board and developer handoff with final PR/SHA/run evidence so a new conversation can resume from the actual state.

## Explicitly unchanged boundaries

No Cloudflare account settings, Worker bindings or secrets, DNS, billing, rate-limit object configuration, owner-controlled security policy or high-volume production load test was changed. The response-inspector feature does not store response examples or introduce a new data-retention path.
