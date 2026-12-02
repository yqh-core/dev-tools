## Latest continuation — first-screen Collection Run History correction (2026-12-02 17:50 JST)

The candidate at `ba4b4cbaf17bc49ffdebcabf0b3eada9123bb822` completed CI #46837005474 successfully and Verify #46837005387 unsuccessfully. Main validation and the independent API Studio build passed; 40/46 API Studio E2E cases passed. Both failures were the history-disclosure viewport assertion on desktop/mobile.

The latest API Studio visual artifact #15581653872 and one trace per viewport showed the user-task itself had completed environment creation, nested collection setup, PASS/FAIL/NOT SENT execution, manual repair, explicit second run, report redaction and read-only history behavior. The visible workspace was occupied by the long Runner report; history was appended after it. A helper-only focus correction did not resolve that product discoverability problem.

**Product fix:** move the history disclosure to the top of the editor, before request and Runner output; show it only after at least one run has been saved. This is both a real UX improvement and a more reliable acceptance contract.

**E2E fix:** verify first-screen visibility and center hit-test, then perform a real bounded click. Reuse this contract before initial open and after reload. Keep all privacy, retention, quota, Relay-zero, unit, desktop/mobile and other browser assertions. Do not use force-click, DOM-side click, blanket timeout increases or loosened retries.

The product, E2E, handoff, execution board, methodology, competitor review and portfolio notes are assembled on the existing #403 branch. Resolve the exact new SHA from live PR metadata. Its fresh CI / Verify / two applicable Pages Preview gates are pending; no merge or Production acceptance is claimed.

---

# API Studio Collection Run History — implementation session

**Date:** 2026-12-02  
**Repository:** yqh-core/dev-tools  
**Base Main:** 79715b7137d0db94542c02b79fc22424602ce4ec  
**Branch:** feat/api-studio-local-collection-run-history  
**Issue:** #397  
**State:** PR #403 final consolidated candidate prepared; exact-head CI / Verify / Preview pending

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

## Exact-head validation diagnosis — PR #403 (2026-12-02)

**Candidate SHA:** `8db47a0bb64d175f6017cf4d73b95444eee789cc`  
**PR:** https://github.com/yqh-core/dev-tools/pull/403  
**Base:** `79715b7137d0db94542c02b79fc22424602ce4ec`

### Terminal workflow evidence

- CI run #46821088299 failed in job #143254783705 at Lint. The job reported exactly two errors: `sort-imports` in `src/pages/ApiStudio.page.vue` for `ApiStudioHistoryEntry` and `CollectionRunHistoryEntry`. The other 863 lint findings in this repository run were warnings; they are not being bulk-formatted as part of this product change.
- Verify run #46821088378: `main-validation` SUCCESS; independent API Studio build SUCCESS; `api-studio-validation` failed in the standalone task E2E; aggregate correctly failed closed.
- API Studio E2E: 40 of 46 cases passed. The two failing cases were the integrated desktop and mobile journey, each with the same 90-second timeout. Earlier assertions in each journey had already verified environment, collection, first PASS / FAIL / NOT SENT run, failure recovery, deliberate second run, redacted text report and document-width behavior.
- The failing action was the `summary` click for `data-test-id=collection-run-history`, immediately after the page’s main run-result report. It was below the visible scroll region.

### Trace inspection

- Downloaded the single relevant artifact `api-studio-product-visual` (artifact #15575243775) from the failed Verify run and inspected the desktop/mobile Playwright traces.
- Both traces ended at the same history disclosure click; the screenshot placed the click target below the current visible area. No failing Relay assertion, persisted secret, history schema assertion or application exception was reported before that action.
- Diagnosis: test did not explicitly bring the long-page history panel into view before clicking its disclosure. A test-only navigation correction is appropriate; expanding global timeout or removing history checks would mask the issue.

### Targeted source correction in the next candidate

- Move the two type-only import specifiers to the lint-required alphabetic position; keep lint configuration unchanged.
- Before opening the history accordion (both before and after reload), scroll its element into the viewport, assert the summary is visible, then click with a bounded 15-second action timeout. Keep full history persistence/privacy/filter/delete/quota checks and both desktop/mobile journeys.
- No runtime feature, storage schema, request behavior, Relay path, security boundary, retry policy or workflow topology needs to be relaxed for these failures.

### Acceptance boundary

- Candidate `8db47a0...` is failed and must not be merged. PR #403 remains the sole feature candidate; the targeted fix will receive a new SHA and one new exact-head CI / Verify / applicable Preview set.
- No local test pass is claimed: this session had repository/Actions access, not a checked-out runtime. The next green result must belong to the repaired head, and Production acceptance requires the merge-SHA / live API Studio smoke after merge.
## Second exact-head validation diagnosis — PR #403 / SHA c1ac145 (2026-12-02)

### Run evidence

- CI #46824758376 failed in job #143267057497 with exactly one remaining lint error: `COLLECTION_RUN_HISTORY_KEY` sorting in the `collection-run-history` import declaration. The other lint findings were warnings.
- Verify #46824758244: `main-validation` SUCCESS; API Studio independent build SUCCESS; API Studio E2E failed the desktop and mobile integrated task cases; aggregate failed closed. 40/46 API Studio browser cases passed.
- The only failing action remained the history disclosure click. The log identified pointer interception by the enclosing `.api-editor` and the expanded `.api-run-output` `<pre>`. The browser trace showed click coordinates at the bottom edge of the viewport while the report still occupied the visible editor region.

### Correct diagnosis

- `.api-editor` is the actual internal vertical scroll container (`overflow: auto`). The prior test used `history.scrollIntoView()`, which did not reliably move that nested container to the history section. The target was CSS-visible but not positioned to receive a viewport pointer action.
- This is not evidence of a failure in Collection Run History storage, collection execution, Relay, or the history's DOM semantics. It is an E2E nested-scroll/hit-test precondition that must be made explicit.

### Targeted repair now attached to the feature branch

- Reorder `COLLECTION_RUN_HISTORY_KEY` before type and lower-case members to satisfy the actual lint error.
- Introduce a shared `revealCollectionRunHistory(page)` test helper. It scrolls the `.api-editor` element to its own `scrollHeight`, asserts the disclosure is in the viewport, verifies its center hit-test resolves to the summary or a child, then performs a real locator click with a 5-second timeout.
- Reuse the helper both on the first view and after reload. Keep all history schema, redaction, storage persistence, zero-Relay, delete/clear and quota-failure assertions.
- Do not use `force: true`, DOM-side `.click()`, blanket timeout growth or reduced test coverage. A failed viewport or hit-test assertion should quickly surface future UI layout regressions.

### Acceptance boundary

- Candidate `c1ac145...` remains failed and must not be merged. The corrected next SHA has not yet passed CI / Verify / Preview; no Production release is claimed.
- This session has GitHub repository/Actions access, not a local checked-out runtime; no local test pass is claimed. Accept only a terminal green result for the corrected exact SHA and subsequently verify merge-SHA / Production task flow.
## Third exact-head validation diagnosis — PR #403 / SHA 1ee9f1e (2026-12-02)

### Run evidence

- CI #46828293551 completed SUCCESS; the candidate's Lint issue was resolved. Cloudflare Pages `coderkit` and `apistudio` Preview checks both completed SUCCESS.
- Verify #46828293533: `main-validation` was still IN_PROGRESS at last observation; `api-studio-validation` failed only the integrated desktop/mobile journeys. The other 40/46 API Studio browser cases passed.
- The failure moved earlier: the new `expect(summary).toBeInViewport()` failed with `viewport ratio 0`. The explicit `.api-editor.scrollTop = .api-editor.scrollHeight` action had not brought the summary into the viewport. It is therefore not valid to keep asserting `.api-editor` is the scroller simply because its CSS includes `overflow:auto`.

### Trace inspection

- Downloaded and inspected artifact #15579571246, including desktop and mobile Playwright traces. Both viewports stopped at the same viewport assertion after the `page.screenshot({ fullPage: true })` preceding the helper.
- The trace shows the helper found the `.api-editor` element, but the viewport ratio remained zero. No history data/privacy assertion, Runner result or Relay-zero assertion had failed before that point.
- Correct diagnosis: the browser test needs to discover the element that can actually scroll in the current runtime layout, not hard-code a presumed scroller. The CSS/source hint is useful, but live scroll range and actual pointer geometry are decisive.

### Targeted correction in the next candidate

- Replace the fixed `.api-editor` selection with an ancestor walk from the history summary. A candidate scroller must have both computed `overflow-y` in `auto|scroll|overlay` and `scrollHeight - clientHeight > 1`.
- Scroll the nearest qualifying ancestor to its measured maximum and return measured scroll state. If no element qualifies, inspect the document scrolling element; if no scroll range exists, raise a diagnostic error.
- Keep viewport intersection and center hit-test assertions, followed by a real 5-second locator click. Keep both first-open and post-reload paths using the same helper.
- This is a test-navigation fix only; do not change Collection Run History runtime, privacy allow-list, persistence schema, Relay behavior, E2E coverage, timeouts of the full task or CI topology.

### Acceptance boundary

- Candidate `1ee9f1e...` is not accepted: CI is green and both Preview checks passed, but the API Studio Verify job failed. Main validation remained in progress at the last observation. No merge or Production release is claimed.
- The runtime-discovered-scroll-ancestor candidate has not yet been committed or validated. No local test pass is claimed; this work uses GitHub repository/Actions access without a checked-out runtime.
## Fourth targeted correction — all measured scroll ancestors (2026-12-02)

- The failed `1ee9f1e...` candidate passed CI #46828293551 and both Cloudflare Preview checks, but Verify #46828293533 failed API Studio desktop/mobile at `toBeInViewport` (viewport ratio 0); Main lane was still running at the last observation.
- Its trace showed the viewport assertion failed after attempting to scroll `.api-editor`; that class was not proven to be the complete scroll chain.
- The next candidate no longer hard-codes a product class or selects only one ancestor. It walks the summary's live ancestor chain, collects nodes whose computed `overflow-y` is auto/scroll/overlay and whose measured vertical range exceeds 1px, scrolls all such ancestors from inner to outer, includes the document scroller if it has a range, and verifies each actual offset. It then retains viewport and center hit-test assertions before the real bounded click.
- This change still requires a fresh exact-head CI / Verify / Preview. No pass or release is claimed until those gates complete.

## Final candidate consolidation — 2026-12-02

- The active branch contained the complete Collection Run History feature, the unit and desktop/mobile E2E tests, and all handoff/methodology updates. Earlier tested SHAs and their CI/Verify failures were preserved in this log, but those checks are historical and do not transfer to the final candidate.
- The complete latest Git tree is consolidated directly on current Main `79715b7137d0db94542c02b79fc22424602ce4` as one feature commit, preserving the 13-file product/test/docs diff. This follows the one-outcome → one frozen PR head → one validation-set method.
- PR #403 remains the only active product-code WIP. Resolve the authoritative final commit SHA and the new CI / Verify / Preview statuses from live PR #403 metadata; do not reuse any earlier run.
- No merge or Production release is claimed. Accept only terminal-success exact-head checks, then verify the merge-SHA and independent API Studio Production task journey.


## Validation trigger method — 2026-12-02

The consolidated product/test/docs tree was created as a single Git commit and published through the Git Data ref API. That ref update changed the PR head but did not immediately create PR-triggered workflow runs. To avoid a false “waiting for checks” state, the final handoff note is committed through the repository Contents API once; this creates the normal PR synchronize event for the exact resulting head. This is one bounded trigger commit after the consolidated tree, not a series of per-file commits. Future Git-data-based batch publication should verify that the exact PR synchronize event and required workflows actually appeared before assuming validation has started.


## Lint correction after first-screen layout change — 2026-12-02

The exact candidate `ea8cf04830790505c02792bfbee5a2a75c685985` triggered CI #46856876858 and Verify #46856876820. CI's only error was `no-multiple-empty-lines` at `src/pages/ApiStudio.page.vue:3773`, introduced by the moved History panel leaving two blank lines before the editor section closed. All other CI jobs were skipped after this Lint failure. The source correction removes only that redundant blank line; no behavior, assertion, lint rule or CI gate changed. A fresh exact-head validation set is required.


## PR validation trigger — 2026-12-02

This targeted lint correction was published as one consolidated Git-data commit. Because the previous Git-data ref publication did not emit the expected PR synchronize event, this final session-note update uses the Contents API once to ensure the current PR head receives the normal workflow trigger. Confirm exact-head CI, Verify and both applicable Preview checks from live GitHub metadata before acceptance.
