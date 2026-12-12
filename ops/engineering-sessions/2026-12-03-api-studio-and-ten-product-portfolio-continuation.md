# API Studio and ten-product portfolio continuation — 2026-12-03

This is the dated execution record for the current continuation. It supersedes older "next PR" and "active WIP" snapshots in this repository where they conflict. Exact code/release evidence remains linked to the current GitHub PRs and Actions runs.

## 1. Current repository and release baseline

- Repository: `yqh-core/dev-tools`.
- Main SHA: `0b348f855efd40b5ed4ddbaf06663835cdbc08ca`, PR #408 merged.
- Main CI #46929905833 and Main Verify #46929905876: successful on that exact SHA.
- API Studio post-deploy smoke #46932643970, post-deploy SEO smoke #46932643958, and production crawl + quality aggregation #46932643981: successful on the Main release.
- Crawl artifact #15616544775 contained 260/260 HTTP 200 URLs and zero 404, redirect, HTTP or transport errors; PR #408 fixed the consumer's single-artifact path assumption without changing the quality threshold.

## 2. API Studio P1 — collection/folder/request auth inheritance

### Candidate implementation

PR [#409](https://github.com/yqh-core/dev-tools/pull/409), branch `feat/api-studio-auth-inheritance`, was open and mergeable at the pre-sync snapshot:
- Head: `9fc80b0ad7c21def583404e910d3ded5cf02687f`.
- Base: `0b348f855efd40b5ed4ddbaf06663835cdbc08ca`.
- 14 commits ahead, zero behind; 23 changed files.
- Cloudflare Pages Preview for both CoderKit and API Studio completed successfully.
- The exact candidate had zero GitHub Actions check runs and zero workflow runs for `pull_request`; commit status count was zero. It had no queued/failed run to inspect or rerun. Tests are present but were not executed. The PR was closed/reopened once to recreate the lifecycle event; this did not create CI/Verify.
- No merge, no test-pass claim, no independent-host Production acceptance.

### Implemented vertical slice

- One pure resolver establishes Collection → nearest Folder → Request override. Explicit `{type: 'none'}` breaks inheritance. Old requests without `authMode` retain request-local semantics; new requests may explicitly inherit.
- Collection and Folder nodes persist reusable profiles; Requests carry `inherit` / `override` intent.
- Editor shows the effective source and supports Edit parent, Override for this request, Use inherited auth and blocked-auth recovery. Moving/reparenting prompts only when effective auth changes.
- Single Send and Collection Runner use the same effective profile in transient execution snapshots. Inherited credentials are not copied into the saved child request, history or execution tree.
- Readiness / diagnostics expose non-sensitive reasons only. Passive navigation and editing must not call Relay. Only explicit Send/Run materializes a request payload.
- Postman v2.1 import/export preserves Collection/Folder/Request auth. Omitted auth means inherit; explicit No Auth breaks the chain; declared unsupported/malformed auth becomes blocked rather than falling through to a parent token.
- Backup moves to v4; v1-v3 restore paths remain compatible. Safe backup/export removes literal credentials at every auth level while preserving variable references.
- Validation files cover precedence, legacy semantics, No Auth, unsupported/block states, contradictory storage, Postman round-trip, backup redaction/compatibility, Runner sender behavior and a 390×844 mobile path.

### Competitor comparison — checked 2026-12-03

| Capability | Current competitor evidence | API Studio decision |
|---|---|---|
| Auth inheritance | Postman v12 documents inherited auth selector, Edit in Parent and non-persistence of generated auth headers/query params. Bruno v4.4.0 explicitly fixed nested-folder inheritance and No Auth. | Implement same essential mental model and make source visible; test nearest Folder, explicit No Auth and no persisted generated credentials. |
| Collection Runner | Postman exposes run history/reporting; Bruno 4.4.0 calls out smoother high-iteration Runner handling. | Preserve explicit Run, ordered execution, cancellation and PASS / FAIL / NOT SENT explanation. Improve recovery/result navigation before chasing high-volume enterprise behavior. |
| OpenAPI lifecycle | Bruno 4.4.0 supports Collection auth on import/sync and preserves existing values during OpenAPI sync. API Studio already has import and conflict-aware local OpenAPI refresh documented as implemented in #280. | Do not rebuild the shipped refresh. Benchmark remaining edge cases, diff clarity and preserving manual values; add tests only for a real gap. |
| Secrets | Postman Vault and Bruno's 1Password integration are managed-secret benchmarks. | State truthfully that browser localStorage is not encrypted at rest. No Vault parity claim. Any provider integration needs explicit threat model, token lifecycle, browser boundary and account/cost review. |
| Workspaces / collaboration | Hoppscotch's 2026.11.0 release (2026-11-23) distinguishes personal workspaces from paid shared workspaces and adds workspace export/migration. | Keep the current no-account personal workflow and portable local data. Team sync/cloud history is a later business/security decision, not P0. |
| Protocol breadth | Postman, Hoppscotch and Insomnia offer broader protocol surfaces. | Keep current HTTP use case reliable. GraphQL/gRPC/WebSocket/MQTT require user-demand evidence and relay architecture; do not implement to inflate parity claims. |

Official references:
- Postman: https://learning.postman.com/latest-v-12/docs/use/send-requests/authorization/specifying-authorization-details
- Bruno: https://www.usebruno.com/changelog
- Hoppscotch: https://hoppscotch.com/releases
- GitHub skipped-workflow semantics: https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs

### Product positioning

API Studio should compete on a focused browser-native personal workflow: start without an account, compose and reuse requests, organize them into collections, run them deliberately, inspect response/test outcomes, understand failures, and move data through transparent import/export/backup. The differentiator is task completion and trust, not maximum protocol count.

The current auth slice supports No Auth, Bearer, Basic and API Key (header/query). OAuth2, hosted vaults, encrypted-at-rest local persistence, team collaboration and broad Postman runtime parity are not delivered by #409.

### Next API Studio work

1. Resolve exact-head CI/Verify and both Preview checks for #409. If a synchronization event still creates no runs, record that as an event/permission investigation; do not merge and do not keep polling.
2. After merge, verify the exact merge SHA, then run the independent Production host smoke on `https://apistudio.digdevbox.com`. Assert the real user flow, import/export/backup compatibility, no Relay until explicit action, secret redaction and 390×844 / desktop geometry.
3. Re-read #303 and `docs/api-studio/PM_SUPPORT_MATRIX.md`; choose the next issue by a reproduced task gap. First candidates: clearer auth error/recovery; OpenAPI refresh diff/manual-value preservation edge cases; Runner result navigation and script/test diagnostics.
4. Assess OAuth2/PKCE only after specifying callback/origin handling, token refresh and storage/redaction. Assess external secret providers only with a concrete threat model. Keep cloud/team and protocol expansion demand-gated.

## 3. Main product and selected-tool sequence

- Preserve the established Main homepage's five task groups: API, JSON, JWT, Conversion and Network. API Studio remains the flagship product entry; API Debugger remains the quick one-request path. Keep the full `/tools` catalog. Do not add duplicate Popular/Featured grids, fake video or fabricated usage counters.
- Main homepage refinement must improve real first-fold comprehension: who the site helps, what task can start immediately, what the five groups contain, and how to move from a quick tool to a deeper workflow. Keep Main's own visual system; do not copy API Studio's navy/mint theme.
- Promote selected tools only after function, concise professional copy, realistic example/output, detailed but scannable tutorial, errors/recovery, keyboard/touch, responsive geometry and route-specific Production acceptance are all complete.
- [Issue #393](https://github.com/yqh-core/dev-tools/issues/393) is still open for Production acceptance of the already-merged HTTP Status Checker trace: no-cache route contract, EN/ZH browser path, direct/multi-hop/loop/hop-cap fixtures, copy final URL, keyboard/touch and 320/360/390/1440 no-overflow. Do not reimplement the runtime and do not weaken SSRF/no-cookie/HEAD-GET/3-hop/60-header/Set-Cookie rules.
- Crontab Generator PR #407 is already merged and its exact production smoke succeeded.
- Forge Notes remains editorial-quality and editor-usability work, not generic thin SEO.
- StreamPlay and IP Locator remain selective: act only on reproduced usability, networking or responsive defects.
- DigImg remains blocked by Windows Runner security owner gates A-D. No dispatch, rebase, secret rotation or persistent-host mutation before gate closure.
- Preserve Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

## 4. CI / release efficiency method

- One active product-code WIP at a time. Combine implementation, focused unit/E2E, copy/tutorial and handoff into a coherent candidate. Avoid one PR or one workflow per small checklist item.
- Freeze one exact candidate SHA; CI and Verify run in their intended independent lanes. Do not push while the candidate is still running unless a real failure needs correction.
- CI owns lint/unit/type/Relay checks; Verify owns the Main build and selected browser regression against its build, plus the independent API Studio lane only when changed paths require it. Keep exact-tree check reuse, cancellation, docs-only classifier and fail-closed aggregation.
- Cloudflare Preview confirms only that the branch can render/build in Pages. It is not a substitute for unit tests, type checks, browser assertions or Production smoke.
- After merge, verify merge SHA and only the affected Production surfaces. Use the exact host/build marker. Run technical crawl as appropriate; do not reinterpret it as traffic or revenue evidence.
- Historical benchmark samples showed zero queue wait; there is no demonstrated reason to lower concurrency. The current efficiency target is to reduce intermediate candidate commits, repeated workflows and redundant builds while preserving test coverage.
- If an exact head has no workflow records, inspect event evidence once; do not rerun a non-existent failed job. The current tool path has no workflow-dispatch action, so a missing event remains an honest unresolved blocker rather than something to bypass.

## 5. Scheduled QA reconciliation

- API Studio Product Execution run `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3`: source/competitor audit only; it did not implement code or perform product QA.
- Weekday UX QA run `60f06897-6cdc-832c-b16b-448ad7e1673f`: Unit Converter SI/IEC-only result; it was not a ten-site audit.
- Both existing schedules remain enabled and unchanged. Do not invent a weekly SEO job; SEO/GSC/GA4/AdSense remains monitor-only until actionable volume or a material issue exists.

## 6. Portfolio rules

The ten products must remain distinct in visual identity, audience, typography and layout. Reuse the delivery method, not the look. Every tool change must solve an actual user task and be accompanied by precise terms, concise instructions, realistic examples, recoverable states and responsive acceptance. “Commercial competitor level” is the quality target, not a claim of achieved market parity.

## 7. Exact current references

- Active PR #409: https://github.com/yqh-core/dev-tools/pull/409
- API Studio roadmap: https://github.com/yqh-core/dev-tools/issues/303
- Portfolio program: https://github.com/yqh-core/dev-tools/issues/325
- HTTP Status Checker Production acceptance: https://github.com/yqh-core/dev-tools/issues/393
- Event-driven release gate: https://github.com/yqh-core/dev-tools/issues/400
- API Studio support matrix: `docs/api-studio/PM_SUPPORT_MATRIX.md`
- API Studio competitor review: `docs/api-studio/COMPETITOR_REVIEW_2026-11-30.md`
- Ten-site UX/content method: `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md`
- Execution method: `strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md`


## 5. 2026-12-03 exact-head failure triage and correction batch

The current automation records were re-read rather than relying on an older surfaced result:
- Product Execution: task 6b07931a698c8191a5a948c912d627ba, last_run = latest_result = b3cf82b1-fd64-832d-a0ef-cc0588e98cc3, completed. It was a source/competitor audit only.
- Weekday Product UX QA: task 6b07931b2678819186ee54e818945c69, last_run = latest_result = 093bb19b-b5d8-8332-b2f7-e6c5401c8459, completed. It reviewed PR #409 and documented its failed exact-head checks. The previously surfaced 60f06897-6cdc-832c-b16b-448ad7e1673f was an older Unit Converter-only review, not this run.
- Both task schedules/timezones/enabled states were left untouched.

### Failed predecessor evidence

Exact predecessor SHA: fc41a773a7f355014cff49b21939ef750e7adf52.
- CI #46946858135: Lint failed with 150 rule violations in the job log (the final process-failure annotation is a separate 151st ##[error] line); errors were concentrated in changed Vue/TypeScript source and test files. Rule categories included one-line control flow, import order, semicolon, declaration order and whitespace.
- Verify #46946858133: Typecheck failed at missing readinessCounts on the API Studio page, parsed auth-mode type inference in collection-tree.ts, four overly narrow literal-inferred test-tree variables, and undefined req() in runner.test.ts.
- API Studio browser E2E reported 12 passed / 30 failed. First /app workspace test failed before a long series of test timeouts/Target closed; treat later browser shutdowns as cascading until a first causal failure is identified on the corrected build.
- PR remains open; no merge and no Production acceptance. Preview evidence is not a substitute for CI/Verify.

### Corrective code batch in this candidate

The consolidated correction fixes source causes without weakening acceptance:
1. Derive readinessCounts by traversing the actual collection tree and counting each descendant request whose local readiness result needs attention. This restores intended accessible folder/root counts and resolves the page bootstrap reference.
2. Narrow parsed parent/request auth values to their real domain types using explicit runtime validation; preserve fail-closed parsing of malformed values and unsupported declarations.
3. Annotate mutable test roots as CollectionNode, so reparent/add operations are not restricted to a one-literal auth shape.
4. Add the missing test request factory and expand over-compressed mock callbacks.
5. Apply repository lint style to the changed auth UI, collection-tree, Postman import/export, backup and tests. No lint rule, test assertion, timeout or quality gate is removed.
6. Keep the product guide, Postman matrix, privacy boundaries and existing supported auth scope unchanged.

This candidate's exact latest SHA is always read from PR #409; no test result transfers from a prior SHA. Await one exact current-head CI/Verify/Preview set. If the corrected page mounts but browser tests still fail, diagnose only the first failed test/trace and batch a specific fix. Production acceptance remains UNKNOWN until the independent host smoke runs against the merged SHA.

### Delivery-method lesson

A large vertical slice can be the right product shape yet still deliver a weak candidate if local lint/type checks are not run before the first PR head. The PR branch had been built in increments, but no local source checkout/runtime was available in the execution environment; GitHub Actions therefore became the first full lint/type feedback. Going forward, obtain a working checkout or a small authenticated source-edit runtime before opening the PR. When only GitHub Git Data API is available, batch every source/test/docs correction into one tree/commit/ref update, then let the new exact head trigger its single full validation set. The failed jobs did run and finish; this is not a queue-saturation problem. Keep runner concurrency unchanged and preserve fail-closed test coverage.


## 6. 2026-12-03 exact Preview / Actions trigger separation

After the consolidated corrective commit `bbc307cf3042a3e454ef2cb4d7a0fbb843e78509`:
- Cloudflare Pages check `143904825818` (CoderKit) succeeded; check `143905286999` (API Studio) succeeded. Preview URLs: `https://6229acb7.coderkit.pages.dev` and `https://f4e19bbe.apistudio-7a6.pages.dev`.
- `fetch_commit_workflow_runs` returned zero runs for both `pull_request` and `push`. Direct `/commits/{sha}/check-runs` showed only the two Cloudflare check runs; `/commits/{sha}/status` returned pending with zero status contexts. There is no Actions run ID, so no rerun endpoint can repair this state.
- Main `ci.yml` and `verify.yml` both declare `pull_request`, `push` on `main`, and `workflow_dispatch`. Their manual-dispatch jobs run the normal validation path because the classifier is PR/push-only and the downstream `needs.classify-docs-only.result != success` fallback allows validation. Do not assume a dispatch is a lightweight substitute.
- GitHub documentation says events triggered using repo `GITHUB_TOKEN` usually do not start workflow runs (with the documented PR approval and workflow_dispatch/repository_dispatch exceptions). The connector's token type isn't exposed, so token suppression is a likely explanation, not confirmed. The available GitHub tool set is GET plus content/ref/comment operations; it exposes no workflow_dispatch call.
- Required recovery for the final exact candidate head: a user with write access approves the approval-required PR workflows if GitHub displays that banner, or opens Actions and manually dispatches `ci.yml` and `verify.yml` on `feat/api-studio-auth-inheritance`. Keep the PR open. No merge, no production acceptance, no claim of tests passing until both final-head validation lanes and independent production smoke pass.

No queue saturation or compute quota conclusion should be inferred from this event-trigger gap.

## 7. 2026-12-03 PR branch drift and mergeability root cause

Live refs checked after predecessor `7f8d92d` unexpectedly returned `mergeable=false / mergeable_state=dirty`:
- Current Main advanced to `c731751e6c8f67d5537441acdd2fd6a5f338dd1d` while the PR base snapshot remained `0b348f855efd40b5ed4ddbaf06663835cdbc08ca`.
- Compare current Main → old PR head: 17 commits ahead / 4 behind, merge base `0b348f8`; current Main's four intervening commits touched only `START_HERE.md`, `DEVELOPER_HANDOFF.md`, `strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md` and the newly added `ops/engineering-sessions/2026-12-02-ux-qa.md`.
- Three documentation files were independently edited on Main and PR #409. GitHub returned `mergeable_state=dirty`; official docs state that `pull_request` workflows do not run when a PR has merge conflicts. This is the actionable explanation for absent CI/Verify pull_request runs; branch push workflows are limited to Main, so feature-branch push events were not expected. Earlier GITHUB_TOKEN suppression was only a hypothesis and is superseded here.
- Main exact SHA c731751 passed CI #46969881125 and Verify #46969881234; API Studio Production smoke #46970033950, post-deploy SEO smoke #46970034001 and production crawl/quality #46970034014 passed.
- Resolution: preserve the full API Studio candidate source/test tree, reconcile the four Main-side documentation changes (including the UX QA record) and create one new candidate commit whose parent is current Main, then compare for 0 commits behind and confirm GitHub reports clean mergeability. This is one atomic branch realignment, not a product redesign or quality-gate change.
- All `7f8d92d` Preview evidence is historical after realignment. The new head must receive fresh CI/Verify and both Pages previews before Production acceptance.

## 10. 2026-12-03 full Verify outcome — both E2E defects are test-contract mismatches

The exact run `47009664560` reached terminal `failure` after its aggregate job; the underlying evidence is:
- API Studio Validation: 41 passed / 1 failed in 2.3m. The failed scenario in `src/api-studio-product/site.e2e.spec.ts` edited the auth type selector before changing a newly created request from `inherit` to `override`. The failure trace/screenshot showed `No Auth · no parent profile is configured`, the correctly disabled selector and the `Override for this request` action. Fix the test to click the explicit Override action and verify no Relay calls before the selector can be opened.
- Main Validation: 198 passed / 1 failed in 4.8m. The failed scenario in `src/tools/api-debugger/api-studio.e2e.ts` used Playwright `toBeDisabled()` on the Naive UI wrapper `<div data-test-id="auth-mode">`. Playwright reports the wrapper enabled; it is not a native button/input. Correct the test to assert actual behavior by clicking and verifying no visible `.n-base-select-option`, while retaining the native disabled assertion for the Basic password input.
- Verify aggregate `build` job #143927998626 completed failure because both required validation lanes failed. All tests did run; no workflow/runner initialization fault or queue delay is indicated.

Consolidated source/test correction: braces around the Basic Auth redaction/export return (Lint), update the API Studio product E2E to explicitly override before auth profile editing, and replace the Naive UI wrapper matcher in Main E2E with a disabled-menu behavior assertion. No product security behavior, default inheritance, assertions, timeouts or workflow gates are weakened.


## 11. 2026-12-03 final diff review — remove duplicate option click

A source diff review of candidate `a2f2c44790f988b57b41a561183f1c3e04356b70` found that the replacement had retained the original Bearer option click after adding one in the new explicit-Override block, resulting in two identical clicks. This is a test-edit defect caught before claiming validation. The immediate follow-up removes the duplicate while preserving the sequence: assert inherited No Auth → click explicit Override → choose Bearer once → test local credentials/response redaction/manual header → later test API Key query. The latest PR head is the sole source for fresh checks.


## 12. 2026-12-03 CI unit-test result — three fixture defects identified

Exact candidate `25de1f24cc828531bd4b6099a73768e6dc6c7d07`:
- Pages: CoderKit SUCCESS (#143930747722); API Studio SUCCESS (#143931055880).
- CI #47011354942: 1,632/1,635 passed; all three failures were in `src/tools/api-debugger/collection-tree.test.ts`.
- Fail #1 (Postman import round-trip): fixture's imported Request uses `_postman_id = inherited-request`; assertion called `resolveEffectiveAuth(..., 'inherited')`, resulting in the correct `Request not found` fail-closed response. Correct the test to use stable request ID `inherited-request` for imported, full and safe round-trip assertions.
- Fail #2 (persisted request auth): test called `updateRequestNode()` with a new request-level API Key auth while the original request remains `authMode:'inherit'`. Production guard correctly rejected it. Mark the test request as `override` and assert the mode remains override after serialization/restoration.
- Fail #3 (legacy semantics): test's conversion mapped only root-level folder children, but target request is nested under Reports → Admin. Recursively transform the target request to remove authMode while retaining a request-local No Auth state; then resolver should return No Auth from the request.
- Verify #47011354997: API Studio Validation completed SUCCESS; Main Validation was still running its Main E2E tool matrix. No branch update until this predecessor Verify run is terminal.

No source auth contract is changed to satisfy these tests. Next candidate is one tree/commit with three test fixture fixes and updated execution handoff; then fresh CI/Verify/Pages and independent-host Production smoke are required.
