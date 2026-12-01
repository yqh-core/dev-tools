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


## Live scheduled-task reconciliation (2026-12-01)

Read-only Automation peek was performed for the two enabled schedules; no schedule, timezone, enabled state or task ID was changed.

- **Weekday Product UX QA** — automation `6b07931b2678819186ee54e818945c69`. Current outer run record: `last_run.id = latest_result.run_id = 81ac3d01-4118-8328-a735-03bab4bd105d`, recorded status `completed`; scheduled for 2026-11-30 21:00 UTC and completed 21:54:50 UTC. Its result reports a focused API Studio Collection request-readiness QA, including a reproducible nested collection/environment fixture, zero Relay calls during passive inspection and prior exact Main CI/Verify + 5/5 Production smoke references. The actual live Production readiness/explicit-Send journey was explicitly left **UNKNOWN** because browser/Production access was unavailable. The run text also records that it detected a prior automation-result ID mismatch during its own inspection; do not reuse the stale prior ETA Calculator result `e7fcdae2-5814-8323-8697-d84c8e89ed33` as this run's result.
- **API Studio Product Execution** — automation `6b07931a698c8191a5a948c912d627ba`. Current outer `last_run.id = latest_result.run_id = 87c53430-1df0-8330-9bf2-bc2b93c7624c`, recorded status `failed`; the result is only “There was a problem with your scheduled task.” There is no usable implementation, test or documentation deliverable from that run.
- The weekday QA next-run snapshot is 2026-12-01 15:00 America/Chicago (2026-12-01 21:00 UTC); API Studio Product Execution next-run snapshot is 2026-12-01 08:00 America/Chicago (2026-12-01 14:00 UTC). These are observations, not schedule changes or a promise about execution time.
- There is no live Weekly SEO Growth Review schedule. Do not recreate it. Low-sample GSC/GA4/AdSense remains monitor-only.

**Interpretation:** preserve the successful focused collection-readiness findings and its real automated evidence, but do not inflate it into a full Production journey or ten-site QA. The generic Product Execution failure is not progress. The current response-inspector implementation is a separate source/automation batch on this branch, still awaiting its own exact-head PR acceptance.


## PR #384 merged and next-head correction — 2026-12-01

**PR #384:** https://github.com/yqh-core/dev-tools/pull/384  
**Merged Main SHA:** `eb673909814e08dda0014459082ce3190189b334`

Terminal evidence:
- PR-head CI #46655041002 SUCCESS and Verify #46655040928 SUCCESS.
- Main selected suite (22 spec files / 193 browser tests), API Studio independent product browser acceptance, ownership-contract checks and both CoderKit/API Studio Page Previews all passed.
- Main push CI #46658546527 and Verify #46658546492 SUCCESS. The exact-tree classifier safely reused both successful PR checks and skipped duplicate heavy downstream builds.
- API Studio Production smoke #46658592971 SUCCESS.
- Main post-deploy SEO smoke #46658592716 SUCCESS; this closes the previous PR #383 stale-description fixture incident without changing the correct shipped locale copy.
- Main nine-site technical crawl #46658592713 SUCCESS; Main page crawl, production homepage visual and final quality-gate aggregation all completed successfully. CoderKit and API Studio Cloudflare Pages checks were successful.

### Exact timing audit: why the ownership split was corrected

The exact before/after job times were read from GitHub's workflow job and step records:
- PR #383 baseline: CI #46650889038 = **465 s**; Verify #46650888995 = **177 s**; combined runner time **642 s**. Main CI ran build 111 s + Main browser suite 204 s; Verify repeated Main build 98 s before API build 7 s + API E2E 40 s. The two workflows ran in parallel; the all-green critical path was roughly 465 s.
- PR #384 first layout: CI #46655041002 = **119 s**; Verify #46655040928 = **608 s**; combined runner time **727 s**. Verify ran Main build 164 s + Main E2E 308 s + API build 14 s + API E2E 57 s in sequence. It reduced the CI job by 346 s but lengthened Verify by 431 s and increased combined job time by 85 s. Additionally, a cancelled stale Verify head remained active through the old `always()` condition until 13:27:57Z; the latest Verify run's classifier did not start until 13:27:59Z, creating a separate 8m57s pre-job wait. Do not call the original PR #384 arrangement an overall speedup.
- The earlier cancelled-head behavior is fixed by PR #384's `!cancelled()` job condition. The workflow ownership placement is corrected in the current branch.

### Corrected workflow implementation now on the unified feature branch

Current branch `feat/api-studio-response-inspector-v2` (based on the merged Main SHA):
- CI now retains lint, Relay/DO checks, unit tests and Vitest typecheck, then performs exactly one Main `pnpm run build`, Main's unchanged 22-spec/193-test Chromium suite against that same `dist/`, and all ten original Main screenshot/trace artifact uploads.
- Verify no longer builds or tests Main. It independently builds `dist-api-studio`, installs Noto fonts/Chromium, runs the API Studio product-site browser suite, validates the API product output and uploads only API Studio artifacts.
- The two product surfaces are now validated in parallel; duplicate Main build is removed. No Main browser test, API Studio test or screenshot/trace artifact group was deleted.
- `scripts/workflow-validation-ownership.check.mjs` now has eight static contract tests: exact Main build and 22-spec ownership in CI, all ten Main artifact groups in CI, API-only ownership in Verify, stable required check identities/concurrency, classifier contract, exact locale/SEO description and cancelled-head behavior.
- The API Studio response inspector code, 39-test API Studio product-site E2E suite, unit coverage, first-request guide, product method v1.18, competitor review, START_HERE, execution board, ten-product matrix, roadmap, engineering efficiency method v1.5 and developer handoff have been prepared on the same branch.
- **No CI/Verify/Preview checks have yet run on this final unified branch head.** The terminal-success evidence above refers to PR #384, not to this in-progress batch.



## PR #385 first static-gate finding — corrected before final head (2026-12-01)

- Initial PR head `ee5c970f231264093bb1d04ee6471c32d0874672` ran CI #46660975465 and Verify #46660975041.
- Both short `classify-docs-only` jobs failed at the new workflow ownership static self-test, specifically the assertion that API Studio build must precede font/Chromium install, which must precede API Studio E2E.
- Root cause was real: when the Verify job was isolated to API Studio, the extracted API build + E2E block had been placed before its Noto font / Chromium installation block. This was caught by the test before the PR could merge. The full-check jobs remained fail-open and began validation as designed; pushing the correction superseded those old PR-head runs.
- Corrected `.github/workflows/verify.yml` order is now: API Studio build → Noto CJK font install → API Studio Chromium install → API Studio Playwright E2E → product-output validation → API-only artifacts.
- The self-test error now names the ordering contract explicitly. No tests/artifacts were removed and no product runtime code was changed as part of this fix.
- Current branch head after correction: `bae5bc2ffef95d39d40e280fc9b4814b835db4b3`. This note itself will be part of the final PR head; wait for its exact CI/Verify/Preview checks before merge.


## PR #385 lint gate finding — corrected (2026-12-01)

- The first corrected-order head `34adb00c91493a502fdfe45f8940aa3138e72643` passed both `classify-docs-only` jobs and the CoderKit Preview, but Main CI failed at the existing full-repo `pnpm run lint` step. Verify was still running at the checkpoint.
- The lint failure was exactly three `no-multiple-empty-lines` errors introduced by appending new code to existing files: one separator before the new response helpers in `response.ts`, one before the new media/header unit suite in `response.test.ts`, and one before the new response-inspector Playwright case in `site.e2e.spec.ts`.
- The workflow log reported 840 total problems (3 errors / 837 warnings); the other warnings are the repository's existing warning-level Vue/UnoCSS style findings across unrelated files. The three new errors were removed by normalizing only those exact three separators; no lint rules or warning policy were weakened and no unrelated file was reformatted.
- Latest style-fix commits on the same branch are `d1d47e5d8d3284fdafdd8fa353b5f997ec2727fe`, `354423b9b333c601cfd903f89ccdae09fc3d5850`, `6627f80e424ca0e5f0fcb28b2b2c170657310dad`. The resulting branch head is `6627f80e424ca0e5f0fcb28b2b2c170657310dad`; final-head checks must run again before merge.

## Latest automation result and PR #385 correction — 2026-12-01

### Run identity
- API Studio Product Execution automation `6b07931a698c8191a5a948c912d627ba`: `last_run.id = latest_result.run_id = 34aa1ebb-ace0-8327-8207-1fa04e665fa2`; completed 2026-12-01 14:20:14Z. This is current, not the older Nov 28 surfaced result.
- Weekday Product UX QA latest matching run remains `81ac3d01-4118-8328-a735-03bab4bd105d`; it completed focused Collection readiness QA on an earlier Main SHA. It explicitly left live Production explicit-Send acceptance UNKNOWN.

### Previous PR #385 exact-head result
- Head `f366a4cd64845a74a5f94f01b003d82b60f35087`.
- Verify #46663644465 SUCCESS, 42 independent API Studio browser tests.
- Both CoderKit and API Studio Pages Preview checks SUCCESS.
- Main CI #46663643889 FAILURE: 192/193 selected Main Chromium tests passed. The only failure was `src/tools/api-debugger/api-studio.e2e.ts`, test “runs saved structured request assertions and shows each pass/fail result”. It sent successfully then searched for `single-assertion-report` in the hidden default Body panel, while assertion results now live in Tests. Retry timed out. Main diagnostic/screenshot artifacts uploaded despite failure.
- This supersedes earlier checkpoints which said Main CI was still running.

### Corrections on this final branch batch
1. Implement WAI-ARIA automatic-activation tabs: tablist/tab/tabpanel, stable IDs, aria-controls/aria-labelledby, aria-selected, roving tabindex, Left/Right wrap, Home/End.
2. Pretty-print only application/json and application/*+json. Leave text/*+json, legacy text/json, missing MIME and malformed JSON raw.
3. Independent-site browser coverage uses two status assertions to prove one PASS / one FAIL, plus MIME boundary, missing/malformed type, safe HTML text, empty body, no-match search, keyboard wrap and no extra Relay calls.
4. Main-hosted API Studio assertion journey explicitly opens Tests before reading the report.
5. Updated first-request guide, Postman/WAI-ARIA/RFC 6839 benchmark record and product UX method.
6. PR #385 restores CI/Verify workflow ownership to Main PR #384; workflow architecture improvements are deferred to a separate post-release review.

### References reviewed
- WAI-ARIA Tabs Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- Automatic activation example: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
- RFC 6839: https://www.rfc-editor.org/rfc/rfc6839.html
- IANA structured suffix registry: https://www.iana.org/assignments/media-type-structured-suffix
- Postman response viewer: https://learning.postman.com/docs/use/send-requests/response-data/responses/

**Release truth:** this final atomic batch must still pass exact-head CI / Verify / both Page Previews, merge-SHA checks and API Studio Production smoke. No local tests or Production pass are claimed here.