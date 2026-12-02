# API Studio Collection Run History — implementation session

**Date:** 2026-12-02  
**Repository:** yqh-core/dev-tools  
**Base Main:** 79715b7137d0db94542c02b79fc22424602ce4ec  
**Branch:** feat/api-studio-local-collection-run-history  
**Issue:** #397  
**State:** implementation candidate assembled; exact-head CI / Verify / Preview not yet run

## Context and predecessor acceptance

PR #396 merged at 79715b7137d0db94542c02b79fc22424602ce4ec. Its exact-head CI #46812355950 and Verify #46812355961 succeeded. It adds only the standalone API Studio /app/ integrated task E2E: environment and scoped variables, nested ordered Collection, explicit Runner, PASS / upstream assertion FAIL / local NOT SENT, manual repair, deliberate rerun, report redaction and desktop/mobile layout. No product runtime behavior changed in #396.

## Implementation batch

The active #397 branch contains:

- src/tools/api-debugger/collection-run-history.ts — separate versioned history schema, constructor, parser, immutable retention helpers, bounded serializer and safe text export.
- src/tools/api-debugger/collection-run-history.test.ts — unit cases for field allow-list, outcome counts, marked-secret redaction, URL/query-label sanitization, ID validation, schema round-trip, malformed/future/expired/duplicate rows, 25-run cap, 100-result cap, 512 KiB envelope and read-only report.
- src/pages/ApiStudio.page.vue — local history load/write, run completion capture, history list/detail, filters, export, clear-one / clear-all and readable storage error states.
- src/api-studio-product/integrated-journey.site.e2e.spec.ts — extends desktop and mobile integrated journey to assert history persistence/reload, metadata-only storage, read-only reopen/filter, zero Relay calls from history actions, delete/clear and current live report visibility after a synthetic quota error.

## Data and privacy contract

- Store at most 25 collection runs for 30 days.
- Store at most 100 request-result summaries per run and a 512 KiB serialized envelope.
- Run-level fields: generated run ID, timestamps, duration, sanitized collection/environment labels, planned/sent/pass/fail/not-sent counts, assertion and script-test counts, stopped/cancelled indicators.
- Request-result fields: safe stable ID, sanitized name, allow-listed method, upstream status, elapsed time, sent/pass flags and allow-listed error origin.
- Never persist request URLs, query values, headers, request or response bodies, response headers, scripts, data-row values, environment values or raw error text. URL-like labels and arbitrary query assignments are sanitized as defense in depth.
- History is a read-only record. Reopening/filtering/exporting/deleting must not send requests or mutate the collection. A fresh network operation requires the explicit workspace Run action.
- localStorage is browser-local, not encrypted and not synchronized. Do not present secret masking as encryption or a secure vault.
- Storage read/write/quota errors must not discard the current run result. If write is unavailable, keep the current result and display a clear message; if normalization write fails after read, retain the parsed in-memory history.

## Validation plan and evidence boundary

- Unit suite added but not yet executed in an actual runtime.
- The existing product task E2E was extended for 1440×900 and 390×844 and includes a mocked Relay only. It must not be used as evidence of live Relay capacity.
- No local test result is claimed because this session used GitHub repository access without a checked-out build runtime.
- Feature branch push does not trigger Main push validation: current CI / Verify workflows are scoped to push on main, pull_request and manual dispatch. Open a single PR only after code, tests and this documentation are frozen; run one exact-head CI / Verify and required Preview set.

## Reusable method and next action

Complete product implementation, unit coverage, task E2E, privacy contract, user-facing copy and this session record in one feature branch. Do not open a documentation-only side PR or trigger a workflow per edit. The next action is to create one PR for this frozen #397 candidate, inspect exact-head terminal checks once, repair only demonstrated failures in one consolidated revision, then merge and verify the applicable Production journey. After #397 is accepted, begin #400 phase-0 event delivery proof; do not implement the historical #386 sketch directly.


## Validation update — PR #401

- PR #401 opened against Main `79715b7137d0db94542c02b79fc22424602ce4ec`; last product-code-only commit before this docs sync was `741e8ff7110cd0b7d3a8d6ead39a84cb1e6161bf`. The docs commit advances the live PR head; use the PR API for the current exact SHA.
- First CI run #46818819126 failed at its `Lint` job and reported 38 lint errors. The failing step was lint only; later jobs were skipped. Log inspection showed new-code issues: `prefer-template`, `sort-imports`, `no-multiple-empty-lines`, and `unicorn/prefer-includes`. Those findings were corrected without changing lint rules or skipping source files.
- Initial Verify run #46818819129 was still in progress when last observed, but it belonged to the superseded head and is not evidence for the latest candidate.
- The candidate was updated; no successful rerun or Production release is claimed yet. The next validation action is one fresh exact-head CI / Verify / applicable Preview terminal decision. Do not poll the old run.

## Final candidate consolidation — 2026-12-02

- The implementation branch initially accumulated 28 file-edit commits. To remove commit fragmentation without changing any source or documentation content, its complete Git tree was preserved and the branch history was force-with-lease squashed to one commit, parented directly on the current Main SHA.
- Consolidated feature commit: `071601b28b728b86a154136627ae6db3471b24e5`.
- Verified PR diff after the squash: still 13 files, same four product / test files plus the required project handoff and methodology documents; one commit ahead of Main, zero commits behind. No source files were dropped.
- The Git ref update itself did not produce a PR-triggered CI / Verify run in the workflow-run lookup. This handoff update is therefore the one final PR synchronize event after the squash; the live PR head is authoritative and should be checked once for its terminal CI / Verify / Preview state.
- Do not inspect or rerun jobs from the superseded fragmented commit SHAs. Do not make further branch updates unless the final validation identifies a specific correction.

## Final PR trigger recovery — 2026-12-02

- PR #401's initial opened-event CI #46818819126 failed at Lint with 38 style errors; the reported issues were corrected. Its Verify #46818819129 was a superseded-head run and is not accepted evidence.
- Git ref-only tree consolidation did not create a `pull_request.synchronize` event. PR #401 was closed unmerged. A provisional PR #402 opened to prove the `opened` event does start workflows, but it was closed unmerged so project docs could be corrected before the final validation candidate.
- The complete source/test/docs diff remains in the same feature branch. The final candidate is PR #403, opened from the one-commit feature snapshot, and is the only validation set to use. No code changes are permitted unless that final exact-head gate identifies a specific failure.
