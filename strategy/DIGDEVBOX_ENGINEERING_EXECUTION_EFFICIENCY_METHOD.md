## 2027-01-01 live continuation — API Studio collection-scope work remains blocked on executable checkout

- Live Main: `a948e7d8f5028765703edba8f74ad002c45a26ad` (branch ref verified 2027-01-01 11:20Z). This is a documentation HEAD, not a verified API Studio deployment SHA.
- Exact Main push CI #53131030159 and Verify #53131030198 have overall SUCCESS, but their product jobs were skipped after docs-only classification: CI `ci` SKIPPED; Verify `main-validation` and `api-studio-validation` SKIPPED.
- API Studio production-smoke workflow #53131064364 also has overall SUCCESS with `production-smoke` SKIPPED. Do not treat this as Production journey acceptance. Post-deploy SEO smoke #53131064396 and crawl audit #53131064403 do not replace API Studio acceptance.
- Live open-PR search shows documentation/QA PRs only; no API Studio product-code WIP. PR #1045 is being reused for a consolidated current-Main documentation handoff, not as a product-code PR.
- Main source re-read: `src/tools/api-debugger/environments.ts` blob `2a349f53572c46e039e52aac5242e2546f7cf54f`; `src/tools/api-debugger/backup.ts` blob `ff30380a62fda7557380bd2f95b13499fbad596b`; `docs/api-studio/IMPORT_FIELD_MATRIX.md` blob `72eec0f511cd03394ce4ea25ad351178ffacad00`. Collection variables/metadata remain workspace-wide name maps; Postman Collection `variable[]` remains unsupported with warning. Backup remains v5; preserve v1–v5 restore compatibility.
- Already-shipped response inspector, Postman Environment interop, auth inheritance, assertion re-evaluation and Collection Run History must not be duplicated. Next candidate remains Collection-ID-scoped variable isolation across tree identity, request resolution, Runner, script context, Postman v2.1 import/export, backup/restore and safe conflict preview. Preserve current API Studio precedence, disabled shadowing, secret/type metadata and fail-closed unsupported `pm.*`.
- Product remains all-free, no-account and browser-local. Only explicit Send/Run may perform outbound API work. Masking is not encryption. No hosted Vault, team sync, login, billing, telemetry or infrastructure expansion.
- Automation reconciliation: `last_run.id=10dbd82a-4f0c-8330-9faf-a498a5c93ab8` / `recorded_status=in_progress`; `latest_result.run_id=63c7b5d7-d4e0-832a-a63b-4a3b96326133` is the prior run. IDs differ; the previous result is not attributed to this run. Automation configuration unchanged.
- Issue #221 owner gates remain closed. No Relay, Cloudflare, Worker, DO, WAF, DNS, billing, secrets, account or load-test changes.
- Execution boundary: GitHub repository/API and public web search are available, but no connected runnable checkout, shell/Node runtime, or interactive browser/computer tool is exposed. User-local WSL is not accessible from this run. No local tests, Playwright, Preview or Production journey were performed.

**Single next action:** obtain a runnable checkout and Node/browser test runtime at Main `a948e7d8f5028765703edba8f74ad002c45a26ad`, then deliver the Collection-ID variable scope slice as one exact-head code + unit/contract + Playwright + help/backup/export batch. Do not push speculative code through the GitHub Contents API.

---
## 2026-12-11 live continuation — API Studio owner-reopened; Main 8f35f0186135

- Explicit owner instruction in the current execution request supersedes the 2026-12-03 API Studio FROZEN policy. API Studio is again the highest product priority; this does not reopen Relay/account/security gates or authorize hosted Vault, team sync, billing, Cloudflare, DNS, secrets, load testing or Production configuration changes.
- Main HEAD at inspection: 8f35f01861355c65fac28dd29799627dba6d07b5; exact Main CI #48598331303 and Verify #48598329333 are SUCCESS.
- The previous blocking code WIP, PR #504, is merged at 74916644d0273bbf7d86be7bd95383be92b92008. Its runtime scope was Main P2 tools, not API Studio. No API Studio code PR was opened in this run.
- API Studio's Postman Environment v2 import/export, backup v5, auth inheritance, response inspector, assertion re-evaluation and Collection Run History are already shipped. Do not duplicate them.
- Current source audit confirms a specific portability boundary: EnvStore.collection and its metadata are workspace-wide name/value maps; the workspace persists one root CollectionNode; importing a second Postman collection into a non-empty tree merges its items into that root. The Postman v2.1 matrix explicitly leaves Collection variable[] unsupported. This is not safely fixed by silently copying variables into the shared map: two imported collections can contain same-name, different-value variables, and merged requests would lose their original scope.
- Next candidate is a collection-aware import/variable-scope vertical slice, beginning with a data-model decision for preserving collection identity through import/merge, request execution, Runner, backup/restore and export. Acceptance must include two collections with colliding variable names and different values, nested folders, stable IDs, disabled/secret metadata, merge/replace conflict preview, safe export, legacy migration and no Relay calls during preview. Keep pm.collectionVariables bound to the current collection context; do not extend unsupported pm.* APIs.
- Competitor research checked 2026-12-11: Postman v12 documents separate collection/environment/global portability and explicit variable scopes; Bruno v4.4.0 highlights value-preserving OpenAPI sync, sensitive-field cues and context actions; JetBrains HTTP Client remains a strong editor/environment/run-configuration benchmark. These are workflow references, not parity requirements.
- Production and local test boundary: this run used GitHub source/API evidence only. No local checkout/runtime was available, no local tests were run, and no live Production browser journey or fresh API Studio smoke was executed. Existing production acceptance evidence remains historical; no new Production acceptance is claimed.
- One other docs-only PR #506 recorded the previous checkpoint against Main 974c97a; its content is stale because it still says PR #504 is active. It will be superseded by this current-Main handoff rather than merged as-is.
- Next action: after the current repository code WIP slot is clear, implement the collection identity/scope contract as one complete code + unit + browser + guide + backup/export batch; validate on one exact head and verify the independent API Studio Production journey after merge.

---

## 2026-12-03 method update — batch delivery, exact-tree check reuse and path-scoped validation

**Current release example:** Main PR #413 → merged SHA `d9cd888112f4bf551db7ca42918b5d4bbdc7eda1`. CI/Verify passed on tested candidate `cfca581`; merge commit tree was byte-identical, so Main CI/Verify reused only those exact successful checks. Production Smoke #47102430047 and SEO Crawl #47102430152 then passed; production visual checks recorded 8/8 homepage tests and 5/5 HTTP Status Checker journeys. This establishes the following repeatable method:

1. **One coherent WIP:** implement a complete user journey, not a stream of tiny PRs. Group runtime, UI, accurate copy/help, privacy boundaries, regression tests and docs.
2. **Root-cause first:** read the first failed step and earliest browser/console exception. Do not treat downstream page-closed/timeouts as independent failures. Correct fixtures/types/source; never disable the assertion or inflate timeouts as a substitute.
3. **Freeze one tree:** commit the complete candidate, record exact SHA/tree and changed files. Avoid repeated Contents API commits to the same branch during validation.
4. **Validate affected products only:** exact enumerated path classifiers may skip unrelated product lanes. Unknown/renamed/shared/runtime/dependency changes fail closed. Keep a regression test for the classifier itself.
5. **Reuse after merge only with proof:** compare the merge commit tree SHA to the tested PR head tree. Reuse Main CI/Verify only when tree IDs are identical and exact-head checks are terminal-success. Otherwise run full validation on the merge SHA.
6. **Deployment and Production are separate evidence:** Cloudflare Preview does not equal Actions; Actions do not equal Production. Verify exact preview SHA, merge SHA deployment, affected product Production smoke and responsive user flow.
7. **Do not poll busywork:** inspect once for workflow/check run IDs, then fetch job details/logs at meaningful milestones. A queued run is queue time; a zero-step failure is runner initialization; a source-step failure is code/test. Do not call all three "CI congestion."
8. **Keep capacity bounded:** cancel superseded PR heads, use existing workflow ownership, one Chromium worker where memory constrained, one Main Production deployment verification. Do not raise worker/parallelism counts without measured queue evidence.
9. **Avoid redundant Cloudflare project builds separately:** GitHub path classification does not configure Pages Build Watch Paths. Issue #400 tracks the independent Cloudflare setting; account changes need owner authorization and two-direction tests. Keep the proven exact-deployment poller until real provider webhook correlation/deduplication is proven.

### Production facts after PR #413
- Production Smoke #47102430047 SUCCESS: Crawler-facing pages, Unit Converter SI/IEC and Crontab Generator five-field contract.
- Production visual E2E: homepage at 320/360/390/1440, 8/8; HTTP Status Checker mocked journeys 5/5; Unit Converter EN/ZH interactions.
- SEO crawl #47102430152 SUCCESS: 260/260 HTTP 200, 0 404, 0 redirect hops, 0 crawler transport errors.
- API Studio product smoke was skipped because the exact diff was Main-only. Do not describe this as an AP Studio smoke pass.

### Current API Studio next contract
#409 auth inheritance and #412 local assertion re-evaluation are merged; #403/#405 History already shipped. Next candidate is Postman Environment JSON import/export, not another auth rewrite or protocol expansion. See `docs/api-studio/POSTMAN_ENVIRONMENT_INTEROP_PLAN_2026-12-03.md` and issue #303. Do not import Collection `variable[]` until collection-specific scope semantics exist; localStorage is plaintext at rest.

---

## ARCHIVED EXECUTION LOG — API Studio auth inheritance fixture corrections (2026-12-03)

Candidate `25de1f2` CI reported 1,632/1,635 passing; all three failed in `collection-tree.test.ts`:
1. Postman import fixture uses `_postman_id: 'inherited-request'` but the test called the resolver with `'inherited'`. Correct the test to use the persisted stable id for original, full round-trip and safe round-trip assertions.
2. Persistence test adds a request-level API Key profile to a request created in inherit mode. `updateRequestNode` correctly rejects storing child auth while `authMode === 'inherit'`. Make the test intent explicit by patching `authMode:'override'` and assert that this survives serialize/restore.
3. Legacy compatibility test changes only direct children of the root folder, but its request is nested under a second Folder. Build the legacy fixture with a recursive `TreeNode` traversal and remove `authMode` only from the intended nested request. Then resolver should retain old request-local semantics rather than inherit the parent's Basic profile.

These are test-fixture/identifier defects, not reasons to relax `updateRequestNode`, Postman fail-closed parsing or the resolver. Keep source guards unchanged.

---
## 2026-12-03 follow-up: remove a duplicate test action before validation

The `a2f2c44` candidate updated the API Studio auth E2E to explicitly enter Override, but inspection of the exact diff found that the Bearer option click was duplicated. This is an edit defect, not a product defect. Remove the duplicate so the test performs one selection, then runs the unchanged secret masking/manual-header/no-relay assertions. Future source diffs must be reviewed for duplicated action lines in the same tree before the branch ref is advanced.

---
## 2026-12-03: final API Studio E2E precondition and component-matcher correction

Candidate `587ca3f` validation evidence: CI failed only on two Basic Auth export lint rules; Verify reported API Studio 41/42 and Main 198/199.

API Studio failure: `site.e2e.spec.ts` opened the auth mode selector on a newly created request without first leaving `inherit`. The captured UI showed a correct No Auth inherited source and explicit Override action. The test must follow the user flow: assert the inherited source, click Override, preserve zero Relay calls, then open the selector and continue the manual-header/credential tests.

Main failure: `api-studio.e2e.ts` asserted `toBeDisabled()` on a Naive UI `<div>` wrapper. Playwright reported that wrapper enabled even though the actual control was disabled. Do not weaken product behavior or assume screenshot appearance is enough. Assert the real observable contract: clicking the inherited selector does not reveal any visible options, and the secret input remains a native disabled input. That tests the user interaction rather than a non-native wrapper attribute.

Both test corrections and the 2-rule source formatting correction are in one candidate tree/commit. Keep all existing privacy and security assertions; no timeouts or workflow concurrency changed.

---
## 2026-12-03 follow-up: Cloudflare Preview is not Actions acceptance

Predecessor `bbc307cf3042a3e454ef2cb4d7a0fbb843e78509` has successful CoderKit and API Studio Pages previews, but no Actions workflow runs for either `push` or `pull_request`, no combined status contexts and no job to rerun. This is not queue saturation: there is no runner job. GitHub's documented `GITHUB_TOKEN` event-suppression/approval behavior is a plausible explanation, but the connector does not expose token provenance. It has no workflow-dispatch action; a repository writer must approve an approval-required PR run or dispatch both existing `ci.yml` and `verify.yml` against the final candidate branch through GitHub Actions UI. Never merge based on Cloudflare Preview alone.

Do not create a synthetic commit merely to cause a workflow event, disable branch protections or change workflow permissions/security configuration to bypass the gate. Keep the candidate frozen while awaiting exact-SHA validation.

---
## 2026-12-03: exact-head triage — distinguish candidate defects from CI capacity

PR #409 predecessor head fc41a773a7f355014cff49b21939ef750e7adf52 did not stall in a queue: CI #46946858135 and Verify #46946858133 both started and terminated. CI logged 150 lint rule violations (151 ##[error] lines included the final workflow-failure marker); Verify found a missing page-level readinessCounts, a parsed authMode type-inference issue, narrow literal-inferred test-tree variables and a missing runner-test req() helper. API Studio E2E was 12 passed / 30 failed; the first /app workspace test failed before subsequent Target closed/timeout cascades. This evidence calls for source corrections, not more concurrency, longer timeouts or disabling tests.

Reusable lesson: make the browser app bootstrap/typecheck/lint green before investigating downstream E2E timeouts. For any browser suite with repeated Target closed, start from the first failed test and its first browser/console exception; later closed-page retries are not independent product defects unless reproduced after the first cause is fixed. Keep the aggregate fail-closed.

A coherent correction to an existing candidate should be committed as one Git tree + one commit + one compare-and-swap branch ref update. The exact new SHA then receives one CI/Verify/required Preview set. Do not perform multiple Contents API commits to the same branch, do not use stale check runs, and do not busy-poll. If no local checkout exists, record that limitation and use GitHub checks as the first executable validation; do not describe an unrun local lint/typecheck as successful. For subsequent tasks, secure a working checkout/runtime before opening a PR so lint/type/build can run before the first candidate head.

---

## 2026-12-02: cohesive product vertical-slice delivery

PR #409 is the current example of the preferred work shape: the auth tree model, effective resolver, Postman v2.1 import/export, backup v4, editor actions, Runner integration, safe redaction, unit tests, browser E2E and user-facing guide are grouped into one candidate. Do not split these into multiple PRs whose intermediate states cannot be accepted safely.

Before final validation, run a source-level contract review across persistence, imports, execution, reporting and mobile UI. Then freeze the final candidate SHA. Do not append documentation or minor UI changes while its validation set is active: each code-bearing push invalidates the previous exact-head evidence. Add documentation and static regression checks before the final push, then run one CI / Verify / Preview set and inspect the terminal outcomes once.

A no-Auth / inherited-auth regression must test actual sender payload and local storage, not only the visual source label. The invariant is: passive editor/readiness performs zero Relay calls; inherited credentials are resolved only at explicit Send/Run and never copied into child request storage or history. Unsupported imported auth is not a warning-only omission: it is a blocked state that fails closed.

For a docs-heavy branch, preserve the docs-only classifier rather than rebuilding Main browser suites. However a product feature PR that includes user guidance and tests must remain code-classified and use the normal exact-head quality gates. Do not avoid required validation by moving functional files into a docs-only path.

---

---

## 2026-12-02 validation efficiency: evidence and operating rule

- Node 24 Action migration is complete across all nine workflows / 59 references (PR #406). Exact-head CI #46886523324 and Verify #46886523296 passed on runner 2.338.2. Keep Node 22.16.0 for application builds and pnpm 9.11.0; do not conflate Action runtime with application runtime.
- Main and API Studio remain separate Verify lanes with fail-closed aggregation. PR cancellation, docs-only path classification, exact-tree successful-check reuse and post-deploy ancestry checks are already implemented. Preserve them rather than replacing architecture reflexively.
- The recorded directional serial/parallel comparison saw 0s queue wait in both cases. Its single sample shows a trade-off across combined runner-seconds and all-green critical path; it is not a stable p50/p95 benchmark and does not justify blindly raising concurrency or adding generic caches.
- The proven workflow waste is repeated, overlapping candidate SHAs and rerunning complete validation before the work batch is ready. Use one cohesive implementation batch (source + tests + copy + docs), one candidate SHA, one CI/Verify pair, one terminal read. Reuse only checks for tree-identical merges; run only the relevant exact post-deploy verification. Do not manually dispatch workflows to simulate signals or poll runs repeatedly.
- A single-artifact download defect was verified by inspecting the ZIP, not guessing from a log. Normalize matrix output paths explicitly with merge-multiple=true for unique slug-prefixed filenames, then self-test both one-site and multi-site shapes without downgrading the quality gate.

---

# DigDevBox engineering execution efficiency method

**Version:** 2.8 · **Effective:** 2026-12-02

The objective is completed product outcomes, not commit count, workflow count or visible activity. Preserve meaningful quality gates while removing redundant starts, stale runs, repeated polling and fragmented work.

## 2026-12-02 artifact cardinality regression — stable matrix output paths

A real Main release exposed a workflow-layout edge case: `actions/download-artifact` extracts one matching artifact directly into the requested `path`; when several artifacts match and `merge-multiple: false`, it creates artifact-named subdirectories. A report consumer that assumes only the multi-artifact layout fails on a one-site matrix even though the archive was uploaded correctly. Official behavior: https://github.com/actions/download-artifact/issues/443.

Reusable rule: make the topology explicit. This crawler emits unique slug-prefixed filenames, so use `merge-multiple: true` and consume `reports/<slug>.json` for one-site and multi-site matrices. Test the deterministic output-path contract. Inspect the actual ZIP and downloader semantics before attributing ENOENT to production SEO; do not relax any content, robots, 404, HTTP-health or schema check.

Evidence: Main crawl artifact #15616544775 contains `main.json` at archive root; job #143554906949 passed and its report records 260 HTTP-200 URLs, zero 404/redirect/HTTP/transport errors. Only aggregation job #143558226732 failed on the assumed subdirectory.

## Current execution rule — one complete candidate, one validation set

**Additional regression lesson (2026-12-02):** workflow ownership tests must express the real contract, not ban useful recovery paths. CI may contain exactly one Main build only when the trigger is explicitly `workflow_dispatch`; automatic PR/push Main builds and browser acceptance remain Verify-owned. Keep a positive assertion for manual recovery and a negative assertion for automatic CI builds. Static-test failures should be fixed at the source; never remove the guard or weaken a required lane.

- Keep feature-branch work in one branch while implementation, tests, copy, guides and method notes are assembled. Current CI / Verify workflows trigger push only on main, plus pull_request and manual dispatch; feature-branch commits do not start the Main push workflows. Open one PR only after the candidate is coherent and frozen.
- The PR triggers one exact-head CI / Verify set and the applicable product Preview. Do not open multiple PRs for code, tests and docs of the same feature. Avoid micro-commits during a running validation; if a real failure requires correction, batch the demonstrated fix and closely related tests into one new candidate.
- Do not remove browser, accessibility, privacy or security coverage to reduce elapsed time. Docs-only classification can avoid heavy validation only when the classifier proves it safe; it is not a reason to split feature docs away from implementation.
- Inspect a terminal result once at a meaningful milestone. A running state is not a reason for ten-second polling. Distinguish runner queue wait, runner compute, artifact transfer and provider deployment readiness.
- On a failed job, fetch that job's logs once and classify the failure by step/rule before acting. If the candidate SHA has changed, do not rerun failed jobs from the superseded SHA; let the new PR head receive its one fresh exact-head set. If the SHA is unchanged and the failure is transient, rerun only the failed job rather than the whole workflow. Never treat a successful sub-job or stale Verify run as a successful current-head aggregate.
- For multi-file edits, prefer one Git tree + one commit + one ref update so the PR receives one synchronize event, rather than separate file commits that can fragment validation. If atomic tree updates are unavailable, minimize the number of branch updates and freeze them before opening the PR.

## 0A. 2026-12-02 candidate fragmentation and runner occupancy audit

A GitHub API snapshot of the latest 100 Main Actions runs covered roughly 12 hours:
- 38 CI and 38 Verify runs.
- 60 PR-triggered runs represented 30 distinct PR candidate heads.
- 12/30 heads had at least one cancelled run, 11/30 had at least one failed run and 7/30 had a complete successful CI/Verify pair at the captured snapshot.
- One experiment branch generated seven candidate SHAs and CI/Verify pairs in about 40 seconds; the later heads cancelled the earlier runs. Another feature branch generated five cancelled heads over about four minutes.
- Eight Main push heads also spawned downstream workflow_run orchestration for post-deploy smoke, SEO crawl and API Studio production smoke. Some jobs are intentionally skipped; do not count all as full runner jobs.

**Conclusion:** this short sample points to candidate fragmentation and trigger fan-out as avoidable cost. It does not prove general runner queue saturation. The controlled serial/parallel sample earlier observed zero queue wait; keep queue, runner time, artifact time and provider deployment readiness separate.

**Enforceable rule:** one coherent feature + code + tests + copy + docs batch; one frozen PR head; one CI/Verify/Preview set. Do not push a series of micro-commits during a heavy run. Fixes discovered in-flight are consolidated into one next candidate only after current gates finish. Keep stale-head cancellation; prevent stale heads from being created.

## 0B. Post-deploy wait: distinguish runner occupancy from provider time

On Main merge SHA `3c174535`, the post-deploy job started at 03:27:47Z; Cloudflare's exact `Cloudflare Pages: coderkit` check completed successfully at 03:31:55Z; the 10-second polling loop exited at 03:32:02Z. The ~4m15s overlaps Cloudflare's actual build/deploy duration; it is not four minutes of needless queueing or user-facing time that could simply be removed.

The avoidable cost is keeping a GitHub Actions runner allocated while Cloudflare builds and polling every ten seconds. The event-driven #386 design should free that runner and detect readiness sooner, not claim to accelerate Cloudflare.

## 0C. Historical event-driven release sketch — Issue #386 (superseded by #400)

Issue #386 is closed. Do not implement from this historical sketch. Active implementation contract is #400, whose mandatory phase 0 proves that a real Cloudflare App 85455 / exact Pages check / main / payload-SHA completion reaches a no-side-effect probe. GitHub event recursion suppression makes that real delivery proof mandatory. Keep the existing safe poller unless the probe succeeds; do not trigger deploy or Production smoke from phase 0.


- Use both `check_run.completed` for external Cloudflare App ID 85455 / exact name `Cloudflare Pages: coderkit` / Main branch / exact SHA / success, and `workflow_run.completed` for exact successful Main `verify.yml` on that SHA.
- Cloudflare and Verify may complete in either order. Only the signal that arrives later by provider completion timestamp may launch Production smoke; the earlier event queries the other side and exits without launching if the partner gate is not complete.
- Fail closed on missing/equal timestamps unless one deterministic tie-break is explicitly tested. Keep current-Main ancestry/changed-path classifier, exact-SHA pairing and no-cache live build marker.
- Stable release key includes repository + environment + Main SHA + Cloudflare check-run ID + Verify run ID. Serialize candidates by environment/SHA without cancelling an in-progress production smoke. Query previous smoke runs and no-op duplicate deliveries/reruns. Manual recovery uses the same safety gates.
- Unit fixtures cover either completion order, duplicate/retried events, concurrent arrival, PR/preview/wrong-App/wrong-check/wrong-branch/wrong-SHA rejection, failed side, stale SHA, missing timestamp and failed-smoke recovery.
- Keep `workflow_dispatch` for manual recovery. Do not remove the current 90×10s polling until event fixtures and live exact-SHA contract pass.

## 0D. Main browser lane preparation — Noto CJK / Chromium / Playwright

- Current Verify uses `pnpm install`, example coverage gate, SEO script self-check, build, then `apt-get update + fonts-noto-cjk`, `fc-cache`, `fc-match :lang=zh`, `pnpm exec playwright install chromium`, then selected Main browser E2E. Main and API Studio run in independent lanes and each provisions browser dependencies.
- A current in-progress Main lane was observed at the Noto CJK font-install step before Chromium/E2E. No slow-step duration is claimed because the log endpoint was unavailable mid-run.
- `package.json` declares `@playwright/test ^1.32.3`; `pnpm-lock.yaml` resolves 1.32.3. At research time the official npm registry listed stable Playwright 1.65.1; treat this as a separate staged dependency upgrade, not a side effect of #386.
- Playwright's official CI guide says browser caching is generally not recommended because restoring browser binaries can cost as much as downloading them, while Linux system dependencies cannot be cached. Prefer a measured comparison against a version-matched official Playwright container, with pinned Noto CJK fonts (or a small derived pinned image), rather than blindly adding cache steps. Keep visual and browser checks.
- Upgrade Playwright in a separate PR, align package + lock + browser revision, then measure cold setup and test time over at least three comparable runs before claiming improvement.




## 0F. PR #401 first lint cycle — 2026-12-02

- First candidate CI #46818819126 completed with one failed job: `ci` / `Lint`. The other quality jobs were skipped by `fail-fast` job sequencing, not individually failed. The log showed 38 lint errors, predominantly `prefer-template`, import order, blank lines and `unicorn/prefer-includes`, in the four new/changed product files.
- Correct the source rules; do not relax lint configuration, skip files, split tests into a second PR or weaken quality gates. Read the failed job log once; do not keep querying the queued/in-progress Verify lane from the superseded SHA.
- Because the feature branch was updated, the old CI/Verify result is not the decision for the current head. Wait for one fresh exact-head validation set and inspect only the terminal result. No passing result is claimed until then.

## 0E. Post-deploy event proof and product WIP discipline — 2026-12-02

- Complete the current product-code WIP before starting a second shared-code/configuration PR. Research and docs may be included in the same branch when they support that feature; do not start a competing shared-code change.
- PR #396 is merged test-only. #397 is the active API Studio product candidate. #400 is the next infrastructure work only after #397 is accepted; its phase 0 is instrumentation-only and has no release side effects.
- The goal of #400 is to release an Actions runner while Cloudflare builds, remove repeated API polling and detect readiness promptly after both gates pass. It does not shorten Cloudflare's actual build time. A failed event-delivery proof means retain the bounded safe poller and investigate a documented alternative signal.
- Feature-branch pushes currently do not run Main CI / Verify because push triggers are scoped to main. Use this to accumulate the complete candidate safely; do not open the PR until code, tests and docs are ready for one validation set.

## 0. 2026-12-02 controlled parallel Verify result

PR [#392](https://github.com/yqh-core/dev-tools/pull/392) merged at Main `9e323f58036c6d139a433bee4097262533f15ef3` from exact tested head `47ba84980a17e272e4c24d6bd31554fb58af0928`.

Exact gates: CI #46792914845 SUCCESS; Verify #46792914871 SUCCESS (Main + API Studio lanes + fail-closed aggregate); both Pages Previews SUCCESS. Main kept 23 E2E spec entries and 11 diagnostic artifact groups. API Studio retained its independent build/E2E/artifacts. Stable `ci` / `build`, classifier, exact-tree reuse, PR cancellation and Production gates were preserved. A job-level detector condition now skips PR/failed Verify events, retaining successful Main push and manual dispatch.

### Measured sample (not a percentile)

| Measurement | Serial PR #388 | Parallel PR #392 |
|---|---:|---:|
| CI / classifier | 168s CI | 7s classifier + 166s CI |
| Verify jobs | 679s serial | 5s classifier + 380s Main + 123s API Studio + 5s aggregate |
| Combined runner time | 847s | 686s |
| Required CI/Verify path | ~725s | 396s |
| Observed queue wait | ~0s | 0s |

Observed reduction: 161 runner-seconds (~19%) and 329s critical path (~45%). Cloudflare Previews completed at 02:18:07Z; that provider readiness interval is not runner time. One sample per topology only; no p50/p95 or universal claim. Continue gathering comparable future samples without busy polling.

Main merge-SHA exact-tree reuse worked: heavy CI/Main/API lanes skipped after classifier/reuse and the required aggregate passed. This removes duplicate work without removing the exact PR-head test run.

### Updated decision

- CI retains lint / Relay / Worker bundle / unit / typecheck. Verify owns Cloudflare-compatible Main build + Main E2E; API Studio build/E2E remains independent.
- Keep fail-closed required `build`, stable contexts, and every artifact/test. Unexpected lane skips fail.
- Keep job-level Production detector filtering and downstream in-script release checks.
- Keep `cancel-in-progress` for stale PR heads; no `queue: max` on cancellable validation.
- Freeze code/docs/tests before final validation. PR #392's initial head was cancelled when a later handoff commit changed its SHA; the frozen final head completed once.
- Measure queue time, runner compute, artifact transfer and deployment readiness separately.


## 1. Evidence from the 2026-12-01 audit

| Workflow / event | Runs in latest 100 | Success | Failure | Average elapsed |
|---|---:|---:|---:|---:|
| SEO production crawl / workflow_run | 32 | 31 | 0 | ~1.1 min |
| CI / pull_request | 28 | 21 | 7 | ~8.5 min |
| Verify / pull_request | 28 | 22 | 6 | ~3.9 min |
| CI / push (Main) | 3 | 3 | 0 | ~9.8 min |
| Verify / push (Main) | 3 | 3 | 0 | ~4.3 min |

Elapsed is run_started_at to updated_at, not queue time. This bounded sample is not a monthly billing total.

Findings:
- SEO crawl subscribed to every completed Verify event, then rejected non-Main sources only after a runner started. Run #46578446817 did classification and skipped deployment wait, crawl and final gate.
- The sample contained 32 crawl starts with repeated SHA clusters; many were classifier-only.
- CI and Verify had no PR concurrency policy, so obsolete checks could continue after newer commits arrived.
- Markdown-only PR #375 still ran full CI (~7m44s) and Verify (~4m26s).
- Issue #345 recorded a missing 10-second polling wait that burned 90 attempts in about 37 seconds despite a 15-minute timeout.

## 2. Deliver coherent batches

1. Define one complete vertical outcome: user problem, product surface, non-goals, acceptance criteria and security/privacy boundaries.
2. Read current source, issue, execution board, handoff and last evidence once; reuse them instead of repeatedly rediscovering.
3. Implement related code, tests and docs together. Do not create a PR / CI cycle for each tiny edit.
4. Run local fast feedback while editing. Push one internally consistent final PR head.
5. Keep one product-code WIP at a time. Avoid parallel branches for the same product or workflow.
6. After the final head is pushed, let CI, Verify and relevant Preview checks finish. Do not push speculative changes while they run.
7. If a real defect appears, gather related fixes and push one corrected head. After merge, validate exact Main SHA and only affected production surfaces.

A PR is a review boundary, not a reason to fragment implementation.

## 3. Validation layers

| Layer | Purpose | Default cadence |
|---|---|---|
| Local | lint, focused unit tests, typecheck, build, targeted Playwright | Iterative during editing |
| PR CI | code quality, tests, build and selected regression E2E | Once per final PR head |
| PR Verify / Preview | deploy-compatible builds and product browser acceptance | Once per final PR head |
| Main CI / Verify | exact merge-SHA checks | After merge |
| Production smoke | exact host, deployed SHA and relevant user journey | Only affected product(s) |
| Portfolio crawl | cross-site technical regression | Existing schedule or material site release |

Keep CI and Verify as separate required check contexts with explicit ownership. Main build + built-dist browser regression belong together in Verify; CI owns fast code-quality/Relay/unit/typecheck feedback. Do not duplicate the same Main build and browser suite across both workflows.

## 4. Trigger and concurrency policy

- Production crawl / smoke must only follow successful Main Verify events, plus explicit manual or scheduled runs.
- Product smoke runs only when that product's deployable files changed. Broad crawl does not replace the real product journey.
- Use a concurrency group per workflow and PR number. A newer PR head cancels stale PR work; Main checks are never cancelled.
- Do not use top-level paths-ignore or branch filters to suppress required checks; skipped workflows can leave required checks Pending.
- Docs-only work uses a conservative, fail-closed classifier and skips expensive jobs at job level while retaining existing required job names.
- The allowlist is only root AGENTS.md, START_HERE.md, DEVELOPER_HANDOFF.md, strategy Markdown and ops/engineering-sessions Markdown. Mixed, renamed, unknown, product-guide, docs/security, source, assets, scripts, tests, workflow, package and lockfile changes run full validation.
- If the classifier cannot fetch the full changed-file list, it emits docs_only=false and the full pipeline runs.

## 5. Waiting and retry discipline

- Treat workflow completions as events. Inspect status at meaningful milestones; do not continuously poll while coding.
- Deployment polling must target the exact named check and exact SHA, use bounded retries and the tested 10-second backoff, then confirm the live build marker.
- Never replace a slow deployment with rapid retries. A timeout must represent real elapsed time.
- Retry only failed jobs where possible. Do not rerun successful matrix jobs without evidence.
- Record run IDs, head / merge / deployed SHAs, conclusions, artifacts and unknowns.

## 6. Staged optimization

**Stage A — trigger hygiene:** Main-only production crawl, per-PR cancellation.

**Stage B — docs-only fast path:** conservative classifier, unit tests, job-level skip, required check names retained. Verify the next docs-only PR reports required contexts green / not Pending.

**Stage C — step profiling:** collect p50/p95 duration, cache hit rates and duplicate package/browser install/build work before sharing artifacts or combining jobs.

**Stage D — regression selection:** only adopt changed-area E2E selection after evidence and classifier tests prove it safe. Keep a full regression suite for release-critical work.

## 7. References

- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- workflow_run branch filters: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run
- Skipped workflow / required-check behavior: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/skip-workflow-runs
- actionlint: https://github.com/rhysd/actionlint
- nektos/act: https://github.com/nektos/act

Local emulation is not proof of GitHub-hosted execution, Cloudflare deployment or Production acceptance. No quality gate is removed by this method.

## 8. Second-pass controls merged in PR #379

Main commit: `7f776b2bf52a0bb66af52df62414d21d106129b2`.

- **Exact-tree merge reuse:** on a Main push, reuse PR-head CI / Verify only when one merged Main PR is proven, the merge commit tree exactly equals the tested PR-head tree, and the latest exact-head required jobs `ci` and `build` both completed successfully. Direct pushes, missing / ambiguous PR associations, API errors, absent or failed checks, cancelled runs, stale attempts and tree mismatch fail open to full Main validation. The required job identities remain present.
- **Production crawl scope:** a Main product change crawls Main only; crawler workflow or quality-gate code changes run the complete nine-site portfolio; classifier / detector / test-only changes do not start the live crawl. Scheduled and manually requested portfolio audits retain all nine sites.
- **API Studio smoke:** API Studio test-only changes still run the custom-host Production smoke against the currently served product, but no longer wait for a new Pages deployment. Deployable product source or assets still require the exact Pages check.
- Main and API Studio deployment / production gates are not removed. This is trigger and duplicate-work reduction, not permission to skip a failed check.

## 9. Acceptance and measurement discipline after PR #379

- PR #379 exact-head CI, Verify, CoderKit Preview and API Studio Preview passed before merge. The exact Main merge SHA is recorded above.
- Do not claim a measured speedup from configuration alone. The next post-merge events must demonstrate that a proven same-tree merge skips redundant heavy Main jobs, while deployable Main changes still reach Production smoke and a Main-only crawl.
- A scheduled/manual nine-site audit must still emit all nine site reports. A crawler/gate change must still exercise the full matrix.
- For a month, compare run starts by source SHA, heavy-job skip/reuse counts, crawler site count, p50/p95 job duration, queue delay, cache hits and billed minutes. Record execution elapsed and actual queue delay separately.
- Prefer one final PR head containing implementation, tests, product guide and method updates. If a correction is required, batch related fixes and rerun only the latest head. Do not create a commit merely to watch or query Actions.


## 10. Exact-tree reuse verified on a Main merge — PR #382 (2026-12-01)

- API Studio Runner PR #382 merged at \`291b1f7864ab03857d9d645c0603b2b691a22dc6\` after its exact-head CI #46624117639, Verify #46624117650 and both Pages Preview checks succeeded.
- Main push CI #46628228837 and Verify #46628228802 both passed their docs-diff classifier and proved the merge tree was identical to the already-tested PR tree. The expensive Main \`ci\` / \`build\` jobs were skipped at job level, while the API Studio Production smoke, Main post-deploy smoke and Main crawl workflows were still triggered.
- Main post-deploy smoke #46628269660 and the API Studio Production smoke #46628269753 both completed successfully. The Main crawl #46628269655 also passed its deployment wait, Main crawl and quality-gate jobs.
- This is a direct observed Stage-B / exact-tree reuse success. It removes duplicate Main test/build work after a product PR without suppressing the merge-SHA release checks.
- A skipped Main job is not a skipped product Production smoke, and a crawl trigger is not evidence of completion until its own terminal result is confirmed.

## 11. Validation ownership consolidation — PR #384 (2026-12-01)

### Measured exact-head baseline before consolidation

| Workflow | Step | Elapsed |
|---|---|---:|
| CI #46650889038 | Main build | 111 s |
| CI #46650889038 | Selected 193-test Main Chromium E2E | 318 s |
| Verify #46650888995 | Main typecheck + build | 98 s |
| Verify #46650888995 | Independent API Studio build | 7 s |
| Verify #46650888995 | API Studio 37-test browser acceptance | 40 s |

### New ownership contract

- **CI:** ESLint; Relay/DO lint; Relay Worker no-deploy bundle; unit tests; `tsconfig.vitest` typecheck. A manual `workflow_dispatch` can still run a standalone Main build. PR and Main CI no longer duplicate the production build, Main Playwright suite or its screenshot uploads.
- **Verify:** Cloudflare-compatible Main typecheck/build; Noto CJK fonts; one Chromium install; the exact existing 22 Main E2E spec paths / 193-test selected Chromium suite; all original Main screenshot/trace artifact groups; independent API Studio build and product E2E; output validation and non-blocking artifact uploads.
- The Main browser suite runs immediately after Verify builds `dist/`, so it exercises the same production-mode artifact. The installed Chromium binary is reused for the independent API Studio suite.
- Required job identities remain `ci` and `build`; both workflows retain the fail-closed docs-only classifier, exact-tree merge reuse and per-PR cancellation. Main validations are never cancelled. No test file, assertion, retry, worker setting, security boundary or release gate is removed.
- A deterministic static policy test locks the E2E file list, moved artifact names, step ordering, manual-only CI build and required context identities. It runs in both PR/push classifier jobs.

### Measurement rule

The intended improvement is to remove duplicate Main compilation and make one runner own the Main build→regression sequence, not to claim that the end-to-end PR wait has already fallen. Measure exact CI/Verify job and step elapsed after this PR reaches terminal success; compare with the baseline and record queue wait separately. If Verify becomes the critical path, optimize only from step profiles. A manual CI-only run validates quality checks and may run the standalone Main build; a manual Verify run remains the full release-compatible build/browser gate.

## 12. Post-merge measurement corrected validation ownership — PR #384 (2026-12-01)

PR #384 merged at Main `eb673909814e08dda0014459082ce3190189b334`. The PR checks were green, but measuring the exact jobs exposed an important regression in the initial ownership placement. The first implementation reduced the CI lane but moved Main's full Chromium suite into Verify, serializing it with the independent API Studio suite.

### Exact before / after evidence

| Exact workflow job | Before: PR #383 | After: PR #384 | Result |
|---|---:|---:|---|
| CI job | 465 s | 119 s | Fast lane reduced by 346 s |
| Verify job | 177 s | 608 s | Critical product lane lengthened by 431 s |
| Combined runner time | 642 s | 727 s | +85 s, not a compute saving |
| CI / Main build | 111 s | moved to Verify (164 s) | no duplicate build after consolidation |
| Main Chromium suite | 204 s | 308 s | moved from CI into Verify |
| API Studio product build + E2E | 47 s | 71 s | now sequential after Main suite |

Evidence:
- Before: PR #383 CI run `46650889038`, Verify run `46650888995`; the jobs ran concurrently. CI ended at 13:02:47Z and Verify at 12:57:57Z.
- After: PR #384 CI run `46655041002` (119 s) and Verify run `46655040928` (608 s); Main suite and API Studio suite ran sequentially in Verify. The Verify run's first classifier did not start until 13:27:59Z because the earlier cancelled head's `always()` path kept its long job alive until 13:27:57Z. This queue/stale-run wait is separate from job execution time.
- The Main push after merge (`46658546527` CI, `46658546492` Verify) passed with both heavy jobs safely skipped by exact-tree reuse; API Studio Production smoke `46658592971` also passed. Main post-deploy smoke `46658592716` and technical crawl `46658592713` were still running at this recorded checkpoint.

**Conclusion:** one Main build is desirable, but putting both products' browser suites in one job is not. Do not equate a shorter CI badge with a faster all-green result. Split by product surface and run the two independent lanes in parallel.

### Corrected ownership now prepared in the next coherent PR

- **CI lane:** existing Lint, Relay/DO checks, unit tests and Vitest typecheck; build Main exactly once; install fonts/Chromium; run all 22 selected Main specs (193 tests); upload the same ten Main screenshot/trace artifact groups. The browser suite uses the `dist/` built earlier in this same CI job.
- **Verify lane:** independently build the API Studio product output; install the screenshot font and Chromium; run the independent API Studio Playwright suite; validate and upload only API Studio build/visual artifacts. No Main build, Main E2E specs or Main artifacts live here.
- The lanes retain required status names `ci` and `build`, per-PR/per-workflow cancellation and the `!cancelled()` fail-closed/full-validation behavior. Exact-tree reuse after merge remains safe only when both corresponding PR checks succeeded for the identical tree.
- No test suite or screenshot group is deleted. The Main and API Studio browser suites once again run on separate runners in parallel. This also avoids repeating the Main build in Verify.
- The revised workflow static contract test checks that all 22 Main spec paths and ten artifacts appear exactly once in CI, none appear in Verify, and Verify retains the API Studio build/E2E.

### Measurement rule for the next final-head run

Record each job's queue interval, execution duration and named step durations separately. Expected direction (not yet a result): remove the duplicated Verify Main build measured at 98 s on PR #383 while returning the Main browser suite to the CI lane, so the all-green critical path is parallel again. Do not claim a saving, lower p95 or improved wall-clock until the next exact-head run is terminal-success and comparable. Do not tune Playwright workers/retries or introduce more parallel jobs without a controlled same-runner measurement.

## 13. PR #385 scope correction — product and CI architecture are separate (2026-12-01)

PR #385 is an API Studio response-inspection product change. It must not simultaneously redefine CI required-check ownership. The PR branch restores .github/workflows/ci.yml, .github/workflows/verify.yml and scripts/workflow-validation-ownership.check.mjs to the exact PR #384 merged Main contents. Verify remains the Cloudflare-compatible Main build / regression owner for this release; CI supplies the fast quality gates.

The measured PR #383 / #384 results remain important:
- PR #383: CI 465 s + Verify 177 s = 642 combined runner-seconds.
- PR #384 first design: CI 119 s + Verify 608 s = 727 combined runner-seconds. Main and API Studio browser suites became serial, so a faster CI badge did not mean a faster all-green result.
- PR #384 exact-tree merge reuse and !cancelled() stale-head cancellation remain in Main.

### Follow-up CI architecture review — separate change after API Studio release

Compare alternatives using the all-green critical path, queue wait, runner duration, named step durations, runner-seconds and artifact upload/download cost. Preserve the Cloudflare-compatible Main build, all tests, screenshot artifacts, stable check identities and exact-tree merge reuse. Evaluate (a) PR #384's authoritative Verify build with earlier independent fast checks, (b) split product lanes while retaining a Main release-build check, and (c) one Main build plus artifact handoff to browser E2E only if measured critical path and artifact cost improve. Do not assume more jobs or artifact transfer are faster. No CI redesign is part of API Studio PR #385.

## 14. Terminal API Studio release and the next CI experiment (2026-12-01)

### Exact evidence after PR #385

- Final tested PR head: 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac; merge SHA and current Main: 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad.
- PR-head CI / Verify and both Pages Previews succeeded. Final run times were CI 114s and Verify 578s: 692 combined runner-seconds.
- Main merge-SHA CI #46672789988 and Verify #46672790093 safely reused exact PR checks and skipped duplicate heavy jobs.
- API Studio Production smoke #46672857734 passed 6/6; Main post-deploy smoke #46672857707 and nine-site technical crawl / quality gate #46672857754 succeeded.
- Comparison: PR #383 CI 465s + Verify 177s = 642 runner-seconds, 465s critical path; PR #384 first layout 119s + 608s = 727 runner-seconds, 608s critical path; PR #385 114s + 578s = 692 runner-seconds, 578s critical path. Compared with #384, #385 improved this sample by 35 runner-seconds and 30 critical-path seconds; compared with #383 it used 50 more runner-seconds and had a 113-second longer critical path. Three runs do not establish a repeatable performance distribution.

### Findings and uncertainty

- Historical PR sampling did not establish queue saturation: sampled creation and start timestamps were generally equal. The strongest demonstrated waste was intermediate heads: seven heads across about 63 minutes caused 14 CI/Verify starts, six stale cancellations and five intermediate failures.
- Verify currently owns Cloudflare-compatible Main build + Main E2E, followed by independent API Studio build + E2E. This preserves correct Main build fidelity but serializes two independently deployable product suites.
- A Main post-deploy deployment marker took about three minutes to appear during PR #385 validation. This is deployment readiness wait, not Actions runner queue time. Report separately.

### Controlled experiment under Issue #386

After Unit Converter PR #388 is accepted, benchmark one separate workflow-only candidate:
- Run Main's Cloudflare-compatible build + Main E2E and API Studio's independent build + product E2E as independent parallel jobs within Verify.
- Retain a final lightweight build aggregator so the existing required build check context remains stable; keep CI as the fast Lint / Relay / unit / typecheck lane.
- Confirm branch-protection required-check semantics before changing job topology; add static workflow ownership tests.
- Record created_at to run_started_at queue wait; job and named-step timings; all-green critical path; combined runner-seconds; tests, retries and flakes; memory/OOM; pnpm cache hit/install time; artifact size and transfer time where relevant.
- Compare only same runner class and equivalent final heads. One run is directional, not a p50/p95 claim.
- Do not raise Playwright workers/retries, add browser cache or move build outputs between jobs without controlled evidence. Preserve every test, screenshot group, Relay/SSRF/security check and Production gate.

### Durable workflow rules

- Keep concurrency keyed by workflow and PR; cancel superseded PR validation, never Main checks. Do not use queue:max in a cancellable PR group. GitHub documents queue:max up to 100 pending runs and its incompatibility with cancel-in-progress; reserve queueing for ordered operations where dropping an intermediate operation is unsafe.
- Cache reusable dependencies/intermediates; use artifacts for generated outputs/reports/logs. A cache miss must fall back to clean install/build. Never cache secrets. Current setup-node already caches pnpm dependencies; measure before adding another cache layer.
- Keep docs-only classification conservative and fail-closed. Unknown, mixed, renamed or incomplete diffs run full validation. Required ci/build contexts must be satisfied and not Pending.
- Define the task and complete the code/test/guide/method batch before pushing a final head. Do not launch Actions for every small edit. Inspect run evidence once at meaningful milestones, not in repeated polling loops.
- Keep test quality, privacy boundaries, exact-SHA deployment checks and Production smoke separate.

References checked 2026-12-01:
- GitHub Actions workflow syntax / concurrency: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- GitHub dependency caching: https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching
- GitHub workflow artifacts: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
- CI backlog: https://github.com/yqh-core/dev-tools/issues/386


## 14. Production route guard and measured CI batch discipline — 2026-12-02

### Route-level release acceptance

- Main Unit Converter PR #388 merged at `df06658a214710633160153df09a42695bddf4ab`. The earlier Main post-deploy SEO smoke was green, but its contract checked homepage build identity and crawler basics—not the Unit Converter route's rendered guide copy.
- A production route discrepancy was then found: the public route still exposed the old 11-category description and the conflicting `KB = 1024 bytes` note while the merged source had the 14-category / SI-IEC correction.
- PR #390 merged at `d53ad195cf53f3644a70968069004514e8e9ee74` adds a no-cache route contract plus EN/ZH live browser journey inside the existing post-deploy smoke. This is a concrete lesson: a homepage build marker is not route-level product acceptance. Each changed high-value page needs one representative content contract and one real interaction path; don't replace a full portfolio crawl with a single page test, or vice versa.
- The new Main post-merge route/browser result is still pending at this handoff. A public page-reader showed the old text but did not provide an independent uncached HTTP response; do not diagnose a Cloudflare edge-cache bug until the exact route gate provides evidence.

### CI diagnosis from exact runs

- PR #388 exact-head CI/Verify: CI 168s + Verify 679s = 847 runner-seconds, with approximately 725s end-to-end all-green path. Queue wait was close to zero in that observed pair. One sample does not prove the queue is always healthy.
- The audit and issue history show repeated intermediate PR heads and stale-run cancellations, while the above exact pair did not show significant queue delay. The first corrective action is therefore to stop pushing every micro-change as a new head: complete a coherent batch, validate locally, push one final head, and inspect one CI/Verify/Preview pair at meaningful milestones.
- Do not trade away coverage or quality for badge speed. Keep the current ownership boundary, required contexts, PR cancellation, Main protection, safe docs-only classifier, exact-tree reuse and all current browser/artifact acceptance.

### How to judge the parallel Verify experiment (#386)

- The staged branch `ci/verify-parallel-product-lanes-experiment` is based on `df06658` and predates PR #390. It must be rebased on `d53ad195cf53f3644a70968069004514e8e9ee74` and merge the new Unit Converter smoke ownership assertions before it can be tested.
- Compare: exact final-head queue wait (created → started), each lane's setup/build/browser-step duration, all-green critical path, total runner-seconds, and artifact upload/transfer. Record Cloudflare deployment readiness separately.
- Parallel jobs can shorten the critical path but repeat dependency, font and browser setup on a second runner. Keep the topology only if the wall-clock benefit justifies added runner-seconds and workflow complexity. If it does not, abandon the split rather than preserving it because code has already been written.
- Keep `cancel-in-progress` for PR heads; do not add `queue: max` to cancellable validation. Use workflow-run events and bounded deployment probes, not active polling loops. Retry failed jobs only.

### Batch delivery rule reinforced

`one user outcome → complete code + tests + copy + method → focused local validation → one final PR head → one CI/Verify/Preview set → affected Production smoke`.

Do not push speculative commits while a final-head workflow is running. Keep one product-code WIP active; read-only research and documentation consolidation may proceed without triggering expensive product validations.


## 15. Pre-run Production detector gating — 2026-12-02

### Problem and design

- The Post-deploy SEO smoke listens to completed Verify runs. Filtering a PR or failed Main Verify only inside the detector script still allocates a GitHub-hosted runner for work that cannot perform Production acceptance.
- Move the event predicate to the detect-site-changes job-level condition: allow explicit workflow_dispatch, or a workflow_run whose source event is push, whose head branch is main, and whose conclusion is success.
- Keep existing ancestry, deployable-file, exact-SHA and fail-closed checks. Keep downstream Production smoke conditional on its classified output. Manual dispatch remains available.
- Add a static regression assertion for the job-level guard to the existing workflow-ownership test, which both CI and Verify classifier jobs already execute.
- Expected effect: avoid detector-runner starts for PR Verify completions and unsuccessful Main Verify completions. This is an expectation, not a measured saving; compare run counts after merge.

### Validation boundary

- Do not use top-level workflow path filters or remove workflow_run / manual triggers; required Main check and Production release semantics must remain intact.
- The predicate checks upstream event (push), branch (main) and conclusion (success); branch filtering alone is not the source-event proof.
- Successful Main push Verify enters the detector; PR Verify and failed Main Verify do not allocate it; manual dispatch still enters.
- The CI parallel-lane experiment remains separately measurable in the same candidate PR. Preserve stable ci / build contexts, all Main E2E and artifacts, API Studio E2E, exact-tree reuse, PR cancellation and fail-closed aggregation.

## 16. Trace-driven browser failure diagnosis and retry economy — 2026-12-02

### Evidence from API Studio #403

- Exact candidate `8db47a0bb64d175f6017cf4d73b95444eee789cc` had two independent blockers: ESLint `sort-imports` errors for two new type imports, and the desktop/mobile integrated task E2E timed out at the same final history-disclosure click.
- Main validation passed; API Studio’s independent build succeeded; 40 of 46 API Studio browser cases passed. The failing path had already exercised environment creation, nested Collection setup, mocked Runner PASS / FAIL / NOT SENT, local recovery, explicit rerun, report redaction and overflow assertions.
- One downloaded trace showed the last unresolved Playwright action and its frame: an attempt to click the Collection Run History summary while it was below the visible scroll region. That made this a deterministic test navigation problem, not evidence of slow Runner execution or provider queue saturation.

### New operating rule

1. Read the failed job’s step summary, then fetch that job’s log once. Do not fetch full workflow logs repeatedly.
2. For a browser timeout, fetch one relevant trace artifact, identify the last unresolved action, locator, frame, viewport and preceding passed assertions. Do not infer the root cause from the timeout banner alone.
3. Fix the concrete interaction contract (for example, scroll an off-screen panel into view and assert its control is visible before clicking). Keep a real user-input action; do not replace it with DOM-side `.click()` merely to make a test green.
4. Use a bounded action timeout after making the target visible so a future locator regression fails promptly. Do not raise the whole test timeout to mask a bad locator.
5. Keep meaningful desktop/mobile, privacy and zero-network assertions. A passing Main lane or product build does not excuse an API Studio lane failure; the required aggregate must remain fail-closed.
6. Keep retries as a recovery mechanism for intermittent infrastructure/browser flake, not as the diagnosis path. If a deterministic failure repeats across retries, inspect one trace and fix the cause rather than repeatedly re-running the same SHA.
7. After source correction, build one candidate commit containing code, tests, handoff and methodology updates. Trigger one fresh exact-head CI / Verify / required Preview set; do not rerun jobs from the superseded SHA.

### CI economics

- The latest failure is not evidence to raise runner concurrency or split product validation. Main and API Studio lanes are already independent; the expensive failure was avoidable repeated browser retries after a deterministic off-screen action.
- Measure queue wait, active runner-seconds, artifact transfer and Pages readiness separately. Preserve all gates until comparable evidence shows a specific lane is the bottleneck.
- The serial/parallel sample remains directional only: 847 vs 686 runner-seconds and ~725s vs ~396s critical path with 0s observed queue wait for those runs. Do not generalize it to percentiles or claim a systemic queue diagnosis.
## 17. Nested-scroll and hit-test diagnostics — 2026-12-02

PR #403 showed why a fixed scrolling-container assumption is brittle. `Element.scrollIntoView()` and direct `.api-editor.scrollTop` both left the history disclosure outside the viewport. The trace returned `viewport ratio 0`; a CSS class or `overflow:auto` declaration alone did not prove actual scrollability at that runtime layout.

### Required browser-test pattern for nested scrollers

1. Start at the target and walk its ancestor chain. An ancestor qualifies only when computed `overflow-y` is `auto`, `scroll` or `overlay` and measured `scrollHeight - clientHeight > 1`.
2. Collect every qualifying ancestor, scroll from inner to outer, and include `document.scrollingElement` when it has a positive vertical range. Nested panels can scroll internally while their own containing panel also needs to move into the viewport.
3. Record each target's maximum and resulting `scrollTop`; assert positive movement rather than assuming assignment was effective.
4. Assert viewport intersection, then hit-test the control center with `document.elementFromPoint`. Require the result to be the control or one of its descendants.
5. Keep the final real locator click. Do not use `force: true` or DOM `.click()` to bypass an overlay.
6. Use bounded 5-second action timeouts after preconditions, and reuse the same helper before first open and after reload on desktop/mobile.
7. If no element/document scroller qualifies, fail with a diagnostic rather than blindly clicking or silently skipping the history step.

### PR #403 exact evidence

- Candidate `1ee9f1e9614e4351836e8d2a0b0b7c4c5c7a0584`: CI #46828293551 SUCCESS; both `coderkit` and `apistudio` Preview checks SUCCESS; Verify #46828293533 API Studio lane failed the two integrated desktop/mobile cases at `toBeInViewport` (viewport ratio 0). Main validation remained IN_PROGRESS at last observation.
- Trace artifact #15579571246 showed that direct `.api-editor.scrollTop` did not reveal the target. The final candidate discovers all actual vertical ancestors from live overflow + range, scrolls the nested chain and asserts actual offsets, viewport and center hit-test.
- The final consolidated tree keeps this helper and all original privacy/functional assertions. Only a fresh exact-head CI / Verify / Preview result can establish acceptance.

Keep the general delivery rule: one coherent product branch candidate, one exact-head CI/Verify/required Preview set, one relevant trace per deterministic browser failure, no busy polling, no blanket retries and no speculative concurrency expansion.

## 18. Fix first-screen discoverability before automating nested scrolling — 2026-12-02

### Evidence from API Studio #403

The history summary was appended after the long Collection Runner result and redacted text report. The desktop/mobile traces showed the user-task journey had completed successfully through environment setup, nested Collection execution, PASS / FAIL / NOT SENT diagnosis, repair, deliberate rerun and report redaction; the remaining failure was that history sat below the visible first screen.

Two successive test-only scroll strategies (measured ancestor `scrollTop` and native focus) did not establish a dependable cross-viewport path. Do not keep adding increasingly clever scroll scripts to compensate for an interface that buries an important action.

### Product-first correction

1. Put important post-task actions where users can find them. Collection Run History now sits at the top of the editor, before the long request / Runner output.
2. Keep first-use uncluttered: render the history disclosure only after at least one saved run exists.
3. E2E checks first-viewport visibility on desktop/mobile, center-hit-tests the control to rule out overlays, then performs a real bounded click.
4. Reuse the same contract after reload. Keep history open/filter/export/delete read-only and verify zero Relay traffic.
5. If a future control genuinely belongs below the fold, use the real user scroll path only after the information hierarchy is correct; inspect one trace and the actual scroll container. Avoid hard-coded all-ancestor-to-bottom routines, focus-only assumptions, force clicks or DOM-side clicks.

### Acceptance and performance rule

- Preserve desktop/mobile layout, keyboard semantics, privacy allow-list, storage retention/quota behavior, Relay-zero assertions and the other API Studio tests.
- Browser tests should protect useful product discoverability, not require users or automation to navigate an avoidably buried control.
- One coherent source + E2E + user-copy + handoff/method batch, one candidate commit, one exact-head CI / Verify / applicable Preview set. No speculative retries or busy polling.
- Keep CI lane parallelism unchanged; this defect was information architecture, not evidence of runner queue saturation.

This section supersedes §17's recommendation to scroll every qualifying ancestor to its maximum. §17 remains historical evidence of the failed experiment, not the current default.


## 2026-12-02 follow-up — remove a proven non-product Preview trigger

PR #406 migrated 59 third-party action references across nine workflows to the audited Node 24-compatible releases. Exact-head CI and Verify passed, but its CSP Preview job waited 36 × 10 seconds against the fixed `csp-observe.coderkit.pages.dev` alias and failed because the alias did not expose the expected application build marker. The PR changed workflow orchestration, not the CSP page/build inputs. The workflow had listed its own YAML file in its `pull_request.paths`, so a workflow-only maintenance change allocated an inapplicable Preview wait.

Correction: keep the Preview trigger for `public/_headers`, the CSP browser spec, package/lockfile, Playwright config and CSP build/injection scripts; remove the workflow's own YAML from its trigger paths. Add a Node contract test asserting both positive build-input triggers and the absence of the self-trigger. This does not remove the CSP browser/security test when its actual inputs change, and does not weaken the main CSP production gate.

Operational rule: do not rerun a stale fixed-alias Preview merely because its wait loop timed out. First establish whether the PR changed the build inputs that the alias is intended to represent. If not, correct trigger ownership; if yes, diagnose Pages deployment readiness separately from app correctness. Do not add long waits or repeated polling to hide a mismatched preview source.

A second same-PR finding: the GSC redirect audit also listed its own workflow YAML as a path trigger, so the Node-action migration launched a live redirect crawl even though neither its script nor URL fixture changed. Remove that self-path from both PR and audit-branch push filters, and add a static contract asserting that only the audit implementation and fixture trigger it. This avoids a second unrelated external check while preserving the real crawl when its inputs change.

These are targeted reductions of two demonstrated false-positive dispatches, not a general claim that all workflow-only PRs should skip all integration checks. Keep the fast static workflow guard in CI/Verify and preserve exact-head required checks.

## 2026-12-02 route-smoke files are control-plane inputs, not deployable assets

- The Crontab Generator route source and locale/guide content remain deployable site inputs. The two new Production smoke files are not site assets: add them to `NON_DEPLOYABLE_FILES` so a smoke-script-only edit cannot accidentally trigger Cloudflare Pages deployment.
- Add the same two paths to `PRODUCTION_SMOKE_CONTROL_FILES`. A smoke-contract-only edit should run the relevant Production route check against the current site without waiting for a new deployment; a source/locale change still waits for the exact Main deployment before the smoke.
- Unit tests in `site-file-classifier.test.mjs` and `detect-post-deploy-release.test.mjs` enforce both sides of this boundary. This keeps release assurance while avoiding a false deploy from test harness changes.


## 2026-12-02 action inventory maintenance

Adding the Crontab responsive-screenshot artifact introduced one additional `actions/upload-artifact` reference. The exact workflow-action inventory is intentionally strict: whenever a workflow adds or removes an action reference, update the expected count and keep the Node-runtime compatibility check in the same feature batch. Do not weaken the inventory assertion.


- Test-only sources are explicitly non-deployable: `*.test.ts` and `*.e2e.spec.ts` files run their CI/Verify lanes but do not trigger Cloudflare Pages deployment. Keep the product source/locale/guide deployable. This prevents a test-only fix from causing a full site release.


## 2026-12-02 Verify lane scope

The independent API Studio build and browser suite are now gated by changed paths. API Studio product files, its own E2E/build scripts, the API Debugger integration, shared UI/runtime surfaces and package/build configuration require that lane. Main-only tool implementations, tool guides, root locales and release-control scripts do not. Unknown or incomplete path lists fail closed and run API Studio. Main validation remains mandatory for Main product changes. This avoids paying for a second independent product build on every ordinary tool PR without weakening shared-code coverage.


## Single build owner

CI owns lint, unit tests, type checking and Relay/workflow checks. Verify owns the Main production build and runs browser E2E against that same `dist` output. Do not build Main once in CI and again in Verify for the same change set. Exact-tree reuse remains safe because the PR's Verify build was already green; workflow-dispatch and classifier-failure paths still fail closed and run the Verify lane.
