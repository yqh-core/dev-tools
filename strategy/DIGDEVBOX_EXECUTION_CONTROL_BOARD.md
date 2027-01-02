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

# CURRENT PORTFOLIO EXECUTION — 2026-12-04 (DigImg Production B.2 accepted; #62 open)

## DigImg — current Production and QA state
- Batch A PR #46 merged at `96bba461e70097e7ea2905fe9e45c3950131f902`; Batch B PRs #48–#52 merged; Batch B.2 PR #54 merged at `3447ebabe8ea39c82fa70751af3d40d9597ad61c`. Issue [#45](https://github.com/yqh-core/digimg/issues/45) records Production verification.
- Latest deployed Production code SHA: `2870dd431c6fa87c1782a13851ff595340153f1e`; exact Production acceptance [#47398796036](https://github.com/yqh-core/digimg/actions/runs/47398796036) and CI [#47398796077](https://github.com/yqh-core/digimg/actions/runs/47398796077) succeeded.
- New defect [DigImg #62](https://github.com/yqh-core/digimg/issues/62): fixed consent panel covers lower task-history rows and partially obscures “Re-select & restart” in retained Production screenshot artifact [#15876381926](https://github.com/yqh-core/digimg/actions/runs/47398796036/artifacts/15876381926), 1280×757. General browser acceptance passing did not catch this overlap.
- Required fix is layout-only. Preserve analytics default-denied and equally prominent Accept/Reject. Add exact 390×844 and 1440×900 assertions with consent visible and each choice; check upload, compression, results, history, recovery, focus/keyboard, touch targets, zoom/reflow and screen-reader semantics. Do not claim the recovery handler is broken.
- Windows self-hosted compatibility remains separately gated pending standard-account identity isolation. No self-hosted jobs dispatched; no Runner access. This does not invalidate the current GitHub-hosted Production release.
- Pro sync contract is local-only; no Pages Functions/D1/Better Auth account flow, cross-device sync, checkout or revenue is Production-active.

## Portfolio next action
Complete DigImg #62 as one bounded GitHub-hosted implementation + regression-test + Preview/Production acceptance batch. Then resume the Main five-task-destination audit. API Studio remains FROZEN; StreamPlay/IP Locator issue-led; Forge Notes editorial support; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

## Latest QA evidence
- [2026-12-04 DigImg consent/history UX QA](ops/engineering-sessions/2026-12-04-ux-qa.md): retained Production artifact review, source inspection, exact SHA/run IDs, reproduced visual obstruction and remaining acceptance boundaries.
- Main repository HEAD at this update's start: `4bc6ca0e2ed3eb5addcb4293dedebc84cbdcc097`. Documentation updates do not imply product-code or Production changes.

---

## 2026-12-03 POST-MERGE CONTINUATION — VERIFIED CURRENT STATE

**Main HEAD:** `d9cd888112f4bf551db7ca42918b5d4bbdc7eda1` (PR #413 merged). This section supersedes earlier "current" snapshots below; older entries remain historical evidence, not the live branch state.

### Main homepage release — Production accepted
- PR #413 compacted the live JSON/JWT/Regex demo on 320–600px behind a native keyboard/touch disclosure; desktop remains expanded. The 44px touch target, real demo paths, labels and warning were retained.
- Candidate exact-head CI #47090546613 and Verify #47090546563 succeeded; CoderKit Preview succeeded. Verify Main browser lane passed; API Studio lane safely skipped because only Main homepage files and exact classifier tests changed.
- Main push CI #47102351719 / Verify #47102351798 reused the exact tested PR tree after the merge-tree equality guard passed. This is safe check reuse, not a skipped untested change.
- Post-deploy Production smoke #47102430047 passed, including Unit Converter SI/IEC copy and Crontab five-field contract. Production homepage visual job passed 8/8; HTTP Status Checker mocked journeys passed 5/5; Unit Converter EN/ZH interactions were exercised at 320–1440px. Homepage captured at 320/360/390/1440px. Artifact: `production-homepage-visual-47102430047` (ID `15716551642`).
- SEO production crawl #47102430152 passed: 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors. Do not reopen low-value crawl/SEO work without a new user-facing defect.
- API Studio production smoke workflow detected no API Studio changes and **skipped the actual product smoke**. It was not a product test pass; API Studio was unaffected by #413.

### API Studio — delivered capabilities and next gap
- Independent product: `https://apistudio.digdevbox.com`; Main `/api-studio/` is discovery, API Debugger remains the one-request quick path.
- PR #409 shipped Collection → nearest Folder → Request auth inheritance, explicit override/No Auth, Postman v2.1 tree auth import/export for No Auth/Bearer/Basic/API Key Header/Query, blocked unsupported auth, shared resolver across readiness/Send/Runner, backup v4 and v1–v3 restore.
- PR #412 shipped assertion All/Passed/Failed filters and local re-evaluation against the last explicit response; no extra HTTP/Relay call and no arbitrary script replay.
- PR #403/#405 shipped bounded local Collection Run History; PR #385 response inspector is already shipped. Do not duplicate these.
- Source audit found a contradictory top section in `docs/api-studio/IMPORT_FIELD_MATRIX.md`: the legacy flat rows say Collection/Request auth unsupported while the canonical tree path below supports layered auth. Correct the matrix by explicitly naming flat-vs-tree contracts.
- Next API Studio vertical slice: Postman Environment JSON import/export (and then separately Global scope only if semantics are clear), with validation/preview, create/merge/replace decisions, explicit duplicate handling, disabled/secret/type semantics, safe export redaction by default and explicit consent for literal secret export. Keep the existing custom resolved-variable export distinct. Do not silently map Postman Collection `variable[]`: current internal Collection variable scope is shared rather than collection-ID-isolated. No Vault/encryption claim; browser localStorage is plaintext at rest.
- The detailed implementation brief is `docs/api-studio/POSTMAN_ENVIRONMENT_INTEROP_PLAN_2026-12-03.md`; the source finding is recorded in issue #303.

### Forge Notes — recovered abandoned homepage work
- Old #36/#37 branches were four commits behind and diverged from current Main; their Pages previews were from old heads and their GitHub Actions runs failed before any step. Neither old preview nor zero-step run was treated as current validation.
- Both changes were ported in one new current-Main PR: [Forge Notes #40](https://github.com/yqh-core/forge-notes/pull/40), branch `feat/homepage-editorial-discovery-batch-20261203`, exact head `29143b20025d669de980f145e62853326bfdf848`, based directly on `69a4b7f25b5257209d3010c8d004f5edf96a8133`.
- #40 combines bilingual publication dates + calculated reading time, concrete EN/ZH homepage proposition, a shared reading-time helper and a new CI regression step. Cloudflare Preview for exact head succeeded: `https://7dc7190b.forge-notes.pages.dev`.
- GitHub Actions run #47103773820 is executing the full content/metadata/build gates. At the last checkpoint: content, metadata test, content falsification, build, sitemap, URL gates passed; in-text link gate was in progress, breadcrumb/architecture gates pending. **Do not merge until the exact-head run is terminal-success and EN/ZH preview review is recorded.** PR #31 remains Draft/noindex and out of scope.

### Portfolio order and investment boundaries
1. API Studio: complete the Postman Environment portability slice after the current documentation/PR release evidence.
2. Main: audit the five existing task destinations (API, JSON, JWT, Conversion, Network) without duplicating the flagship CTA or Popular/Featured grids; then choose one tool from a reproduced task gap.
3. Forge Notes: close #40 first; retire #36/#37 as superseded only after #40 is accepted.
4. StreamPlay and IP Locator: issue-led improvements only.
5. DigImg: keep Windows Runner security gates A–D; no runner dispatch or trust-boundary changes without owner proof.
6. Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

Ten experiences means nine core product/site experiences plus independent API Studio. This matrix is a plan and evidence ledger, **not a claim all ten have already been redesigned or commercially accepted**.

### Working method / CI policy
- One coherent product WIP at a time; batch related function, UI/copy, docs, tests and privacy boundaries; freeze one exact tree SHA; run one CI/Verify/affected Preview set; merge after all required checks terminate successfully; then verify Production on merge SHA.
- Reuse checks only when merge tree exactly equals the tested PR tree and the CI/Verify checks on that tested tree succeeded. No stale-SHA reuse.
- Exact path classification may skip an independent product lane only for enumerated product-exclusive files; unknown, renamed, shared runtime and cross-product paths fail closed.
- Don't raise concurrency or Playwright worker counts on guesswork. Stale PR-head runs may cancel; Production release path remains bounded/serial. Use one exact SHA and inspect actual job logs before concluding queue saturation.
- Cloudflare monorepo Build Watch Paths are distinct from GitHub path classification. Issue #400 tracks the redundant AP Studio Pages preview problem; account settings have not been changed. Keep the proven exact-deployment poller until a signed/verified provider event path proves exact app/branch/SHA and recursion/deduplication behavior.
- Automation runs checked: API Studio Product Execution `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was competitor/source audit, not code delivery; Weekday Product UX QA `093bb19b-b5d8-8332-b2f7-e6c5401c8459` tested the then-failing #409 candidate, not all ten products. Both schedules stay unchanged.

## CURRENT CONTINUATION — 2026-12-03 (Main c731751; API Studio exact-head test fixes)

### Verified Main baseline
- Current Main is `c731751e6c8f67d5537441acdd2fd6a5f338dd1d`; exact Main CI #46969881125 / Verify #46969881234, API Studio Production smoke #46970033950, SEO smoke #46970034001 and technical crawl #46970034014 passed.
- PR #409 remains based on current Main and GitHub mergeability is true (0 commits behind).

### API Studio active WIP — PR #409
- Live PR: https://github.com/yqh-core/dev-tools/pull/409. Always read its current head before attributing tests.
- Product scope: Collection → nearest Folder → Request auth inheritance; explicit Override and No Auth; parent source/Edit parent; Postman v2.1 import/export; backup v4 with v1-v3 restore; shared resolver across readiness/Send/Runner; unsupported auth fail-closed; safe redaction; desktop/mobile help and tests.
- Candidate `25de1f2` had both Pages previews green; CI #47011354942 failed only on three test cases in `collection-tree.test.ts`, while 1,632/1,635 unit tests passed. Root causes: Postman fixture's Request id is `inherited-request`, but the test looked up `inherited`; persistence test saved a request auth profile without explicitly changing `authMode` from inherit to override; legacy test's mapper only traversed one folder depth and did not strip `authMode` from the nested request.
- The next consolidated correction updates the lookup ids, marks the persisted test profile as `override`, asserts that mode round-trips, and recursively constructs the legacy request-local tree. No production behavior is being weakened.
- Verify #47011354997: API Studio Validation completed SUCCESS; Main Validation remained in progress at the last snapshot. The new test correction waits for that job to reach terminal before branch update; the predecessor's checks will not be reused.
- Earlier E2E fixes remain in current candidate: explicit Override step in product-site editor journey, behavioral no-options assertion for disabled Naive UI auth selector, and two-rule Basic Auth export lint formatting fix.
- Release requires fresh exact-head CI/Verify, both Pages previews, then independent Production smoke on https://apistudio.digdevbox.com. Do not merge or claim Production acceptance early.
- Safety invariants: passive editing/readiness/history makes zero Relay calls; only explicit Send/Run materializes credentials; inherited credentials do not persist to child/history/report; unsupported declared auth blocks parent fallback; localStorage is not encrypted at rest.

### Ten-product order
1. API Studio #409; 2. HTTP Status Checker Production acceptance #393; 3. Main homepage first-fold/five groups and selected complete tool improvements; 4. Forge Notes editorial/editor UX; 5. selective StreamPlay/IP Locator; 6. DigImg only after Windows Runner owner security gate A–D.
- Nine core sites plus independent API Studio remain ten distinct brands. Preserve all HOLD/FROZEN/MAINTAIN-ONLY tiers.
---

---

## HISTORICAL CHECKPOINT — 2026-12-02 full portfolio and CI reconciliation (superseded)

### Completed, exact-head verified
- API Studio Run History: PR #403 merged at 2902372d4b9218a649e3f1dbc4378850e1d5c393; exact-head CI #46876847543 and Verify #46876847236 succeeded. Host-specific Production smoke PR #405 merged at c5f98b149433c27820e3f8521e044a74a39ea86c; exact-head CI #46880169217 and Verify #46880169237 succeeded. Production History journey #46881675429 passed 8/8 desktop/mobile.
- Node 24 Actions migration: PR #406 merged at abd8a098c0f7dba67c96359a81ca33f129a68477; exact-head CI #46886523324 and Verify #46886523296 succeeded. All 59 references across nine workflow files migrated. The observed GitHub runner was 2.338.2 (minimum compatible 2.327.1); setup-node cache restored about 136 MB / 1,308 packages. Application Node remains .nvmrc = 22.16.0, pnpm remains 9.11.0. Issue #404 is closed.
- Crontab Generator: PR #407 merged to Main 991d66696ea635da7dea0f303ff4e9be4b7a35e2; production check #46907181566 passed exact build-SHA, route and visual smoke.
- SEO crawl: artifact #15616544775 records 260/260 HTTP 200, zero 404/redirect/HTTP/transport errors. The quality-gate failure is only the single-artifact output-directory assumption. PR #408 updates the output path and current documentation; the fix itself has not yet reached an observed terminal CI/Verify result.

### Work queue after these releases
1. PR #408: validate exact current head 54830087b9ccff03f1016a18865bef99750e206f; merge only on full CI/Verify acceptance. No Production deploy required for this report-reader correction.
2. API Studio #303: next P1 is Collection / Folder / Request auth inheritance. The source audit and exact file map are in #303 comments. This is not implemented yet. Deliver schema + legacy migration + one pure resolver + Postman v2.1 import/export + backup v4 + safe redaction + passive no-Relay validation + explicit Send/Runner + responsive E2E as one complete candidate. Preserve already accepted History and response inspector.
3. #400: preferred event candidate is Cloudflare Pages Project updates → authenticated generic webhook → read-only Pages deployment lookup → match Production project, Main branch, successful deploy stage and exact immutable commit hash → join with exact successful Main Verify SHA → deduplicate → wake the release gate. Capture a real success/failure payload first and verify schema. Account-side notification, webhook secret, least-privilege API token and/or receiver secrets require an authorized Cloudflare owner; none were created in this session. Retain the safe bounded poller until a real end-to-end proof passes. GitHub check_run/check_suite alone is not a safe assumed fallback because same-SHA recursion suppression is documented.
4. Resume each of the ten product experiences using its own brand/competitor/method and existing investment tier. Do not represent nine core sites + API Studio as ten completed redesigns.

### CI efficiency decision
The nine-workflow migration and prior Main/API Studio validation-lane experiment are complete. Current evidence does not justify raising concurrency limits or increasing parallel work: measured queue wait was 0 seconds in the recorded comparison, while a single directional benchmark showed a runner-cost / critical-path trade-off. Preserve the independent Main/API Studio validation lanes, required fail-closed aggregation, PR-only cancellation, docs-only classification, exact-tree merge reuse and production ancestry gates. The largest avoidable cost identified remains repeated candidate SHAs and full validation starts before a change batch is ready. Batch cohesive changes, trigger one exact-head CI/Verify pair, inspect terminal outcome once, then merge and inspect only affected production evidence. Do not create documentation-only PRs per task.

---

---

# CURRENT EXECUTION CONTROL — 2026-12-02 (Main 991d666; Crontab shipped; PR #408 pending)

## Release truth
- Main: `991d66696ea635da7dea0f303ff4e9be4b7a35e2`. PR #407 merged from exact head `3cc1dcf85dfa59a948550ddce5f03fc9de93e115`; PR CI/Verify and CoderKit Preview passed.
- Main merge-SHA CI #46907097242, Verify #46907097241 and Cloudflare Pages checks passed. Postdeploy #46907181566 passed the Production Crontab route assertion and homepage visual smoke.
- Main crawler job passed; artifact #15616544775 reports 260 HTTP-200 URLs, zero 404/redirect/HTTP/transport errors. The quality aggregator failed only because a single matching artifact is extracted directly into `reports/`, unlike the per-artifact directory layout for multiple matches. PR #408 fixes this without weakening the gate.

## Active WIP and sequence
1. PR #408: deterministic artifact merge/output path plus self-test. It is CI correctness, not product code or a Production website deployment.
2. API Studio #303 P1: Collection / Folder / Request auth inheritance as one vertical slice, including migration, pure resolver, Send, Runner, Postman import/export, backup, safe redaction, unsupported-auth fail-closed handling, concise guidance and responsive E2E.
3. #400 event-driven release gate: deferred until owner-authorized Pages Project updates configuration and a real payload proves the immutable Production deployment/SHA join. Keep the safe bounded poller.
4. Return to the ten-product portfolio per the current investment matrix. Ten products means nine core sites plus API Studio, not ten redesigns already completed.

## Automation evidence
- API Studio Product Execution run and result `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3`: completed and matching; source/competitor audit only.
- Weekday Product UX QA run/result `60f06897-6cdc-832c-b16b-448ad7e1673f`: 2026-12-01 Unit Converter-only review. Not a ten-site sweep.
- Both automations remain enabled; do not change their cadence/timezone to manufacture activity.

## Portfolio acceptance
Each site keeps its own brand, typography, palette and layout. Improve first-fold task clarity, core tool task flow, precise professional copy, concise guides, useful empty/error/success states and real mobile/desktop acceptance. Keep analytics with low samples monitor-only. Preserve all HOLD/FROZEN/MAINTAIN-ONLY and external account/runner owner gates.

---

---

# HISTORICAL EXECUTION BOARD — 2026-12-02 (Main abd8a098; Crontab #398 / PR #407 active)

## Confirmed releases

- Main `abd8a098c0f7dba67c96359a81ca33f129a68477` includes PR #406 (59 Node 24-compatible Action references across nine workflow files). App Node 22.16.0 and pnpm 9.11.0 remain unchanged.
- PR #406 exact head `ce0a99a3b19d8144422b28bb31651476919d7113`: CI #46886523324 PASS; Verify #46886523296 PASS.
- API Studio History product PR #403 and Production acceptance PR #405 are merged. Custom-host smoke #46881675429 passed 8/8 at 1440px desktop and 390px mobile, including nested runs, PASS/FAIL/NOT SENT, deliberate recovery, bounded local history, redaction and zero Relay calls from History-only actions.

## Active WIP — Crontab Generator #398 / PR #407

- Scope: five-field Unix grammar; lists/ranges/steps/month/day names/Sunday 0/7/macros; explicit @reboot event mode; structured editor/presets; live meaning; next-five IANA timezone and DST/leap-day preview; bilingual guidance; 320/360/390/1440 responsive E2E; Production route contract.
- Six-field seconds syntax is excluded. Quartz/Spring and AWS EventBridge are separate dialects; GitHub Actions uses UTC and platform-specific rules. Parsing/preview remain in-browser and never schedule or execute a job.
- Latest observed candidate when this board snapshot was prepared: `c6989687ff98bade89b13d6b03f2c500757e37ce`. Prior candidates found and corrected a stale title lock and an over-escaped CI ownership-test regex. Re-read the live PR head and its own terminal checks before merge; never reuse older SHA results.

## CI execution decisions

- Keep CI and Verify independent and required. CI owns lint, Relay/DO checks, worker bundle, unit tests and typecheck; Verify owns automatic Main build/browser validation and the path-gated independent API Studio lane. CI's standalone Main build remains only as an explicit manual `workflow_dispatch` recovery path.
- The API Studio validation lane is skipped for Main-only changes only when the classifier proves that scope; unknown/shared paths fail closed and require both lanes.
- One feature batch → one frozen candidate → one exact-head CI/Verify/Preview set. Do not micro-commit during a running set, poll repeatedly, reuse stale SHA results or weaken privacy/accessibility/security gates.
- Separate runner queue wait, compute, artifact transfer and Cloudflare readiness. Current evidence favors fragmented candidate heads and avoidable trigger fan-out, not a proven systemic queue-saturation problem.

## Ordered continuation

1. Complete PR #407 exact-head validation → merge → verify merge SHA and live Crontab Production route.
2. After #407 acceptance, implement the proposed API Studio P1 collection/folder authentication inheritance in #303. Parent auth is a newly verified source-level gap; no code WIP is open for it yet.
3. Continue #400 phase-0 Cloudflare event proof. Retain the safe poller until a real Pages Production event is captured and linked unambiguously to an immutable deployment/Main SHA.
4. Continue the ten-product matrix by task value and existing investment tiers.

## Product and safety boundaries

- API Studio History is completed and Production-accepted; do not reopen without a reproduced defect.
- Keep each product's own art direction; share design/terminology/accessibility/acceptance methods, not a universal skin.
- Low-sample SEO/GSC/GA4/AdSense stays monitor-only. Technical Production route, privacy and regression gates stay required.
- Do not alter Cloudflare account settings, DNS, tokens/secrets, Workers/Pages bindings, billing, WAF or production Relay configuration in this slice.

# CURRENT EXECUTION BOARD — 2026-12-02 (Main 79715b7; API Studio #403 final consolidated candidate)

**Current Main HEAD:** `79715b7137d0db94542c02b79fc22424602ce4`.

## Confirmed releases

- PR #395 shipped HTTP Status Checker redirect trace / Edge check time; Main merge-SHA checks, Pages deployment and Production smoke passed; route-specific EN/ZH contract remains a follow-up.
- API Studio PR #385 remains Production-accepted at `2853fadc`: Body / Headers / Tests response inspector and safe rendering.
- PR #396 merged at `79715b7`; exact-head CI #46812355950 and Verify #46812355961 passed. Its integrated environment → nested Collection → Runner → FAIL / NOT SENT → recovery journey is test-only.

## Active WIP — API Studio #397 / PR #403

- https://github.com/yqh-core/dev-tools/pull/403
- The final branch tree is being consolidated to one commit ahead / zero behind Main, preserving the same 13-file product/test/docs diff. Read the authoritative exact SHA from live PR metadata; do not use prior candidate checks.
- Previous candidate `1ee9f1e...` had CI SUCCESS and both Pages Previews SUCCESS, but Verify #46828293533 failed API Studio desktop/mobile at `toBeInViewport` (ratio 0); Main lane was IN_PROGRESS at the last observation. These are historical results.
- The final helper discovers every actual scrollable ancestor using both computed `overflow-y` and a positive measured range, scrolls nested ancestors inner-to-outer and the document scroller when needed, verifies offsets + viewport + center hit-test, then performs a real bounded click. No fixed `.api-editor` assumption.
- The consolidated head has not yet received a terminal CI / Verify / applicable Preview set. No merge or Production release is claimed.

## Product/privacy contract

- Browser-local Collection Run History: 25 runs / 30 days, up to 100 summaries/run, 512 KiB cap.
- Store allow-listed metadata only. No URLs, queries, headers, request/response bodies, scripts, data rows, environment values or raw error text; localStorage is not encrypted or synchronized.
- History inspect/filter/export/delete must make zero Relay calls; only explicit Run sends. Quota failure cannot hide live output.

## CI / execution decisions

- Preserve independent Main/API Studio lanes, fail-closed aggregate, stable required contexts and all existing privacy, security, accessibility and browser tests.
- Browser failure diagnosis must use one failed job log and one relevant trace; establish actual scrollability from live overflow + range, scroll all nested ancestors, assert offsets/viewport/hit-test. Never mask with force click or longer task timeouts.
- One-off topology: serial 847 vs parallel 686 runner-seconds; critical path ~725s vs ~396s; 0s observed queue wait in both samples. Do not claim systemic runner queue saturation.
- One full product/test/copy/docs batch → one frozen SHA → one CI / Verify / required Preview set. Avoid micro-commits, duplicate PRs, close/reopen triggers, busy polling and speculative caches/workers.
- #400 remains no-side-effect phase 0: prove real Cloudflare App 85455 exact `Cloudflare Pages: coderkit` `check_run.completed` on `main`, payload `head_sha`; retain poller until observed.
- #404 tracks Node 24-compatible GitHub Actions migration across all nine workflow files; a separate workflow-only batch after #403.

## Ordered product work

1. Finish #403 exact-head gates → merge → merge-SHA/API Studio Production acceptance.
2. #400 event proof; event-driven join only after delivery, ordering and idempotency are proven.
3. #404 action runtime migration after #403; preserve `.nvmrc` 22.16, pnpm 9.11, graph, contexts and artifacts.
4. Main Crontab Generator #398: five-field Unix default, explicit dialect boundary, next-five, IANA timezone/DST, professional EN/ZH guidance.
5. Forge Notes #36/#37 fresh-Main consolidated content; #31 stays draft/noindex.
6. Continue ten-product work by portfolio tiers.

## Homepage / portfolio

- Main API / JSON / JWT / Conversion / Network groups, API Studio flagship, API Debugger quick path and complete `/tools` remain. No duplicate Popular grid or fake counters.
- Nine core sites + API Studio keep distinct brand, palette, typography and composition. Share competitor-led quality methods, not a universal skin.
- Compare each tool against commercial competitors for first-screen hierarchy, functionality, professional terminology, clarity, tutorials, accessibility, mobile fit and aesthetic coherence.
- Sparse GSC / GA4 / AdSense remains monitor-only; technical route/privacy/functional Production gates remain.

## Automation evidence

- API Studio Product Execution 6b07931a698c8191a5a948c912d627ba: enabled daily, America/Chicago; last completed run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 was a historical #385 review.
- Weekday Product UX QA 6b07931b2678819186ee54e818945c69: enabled weekdays, America/Chicago; last completed run 60f06897-6cdc-832c-b16b-448ad7e1673f was Unit Converter-only.
- Both run IDs matched their surfaced results. No schedule or enabled-state changes. Weekly SEO task existence/state remains UNKNOWN.
---

# CURRENT EXECUTION BOARD — 2026-12-02 (Main 9e323f5; PR #392 merged)

**Current Main HEAD:** `9e323f58036c6d139a433bee4097262533f15ef3`.

## Confirmed releases

- API Studio PR #385 is Production-accepted at `2853fadc`; Body / Headers / Tests and keyboard navigation are shipped.
- Unit Converter PR #388 / #390 Production route + EN/ZH journey passed on #46780828643.
- PR #392 merged at `9e323f58036c6d139a433bee4097262533f15ef3` from exact tested head `47ba84980a17e272e4c24d6bd31554fb58af0928`. CI #46792914845, Verify #46792914871, Main/API Studio lanes, aggregate and both Pages Previews passed.
- Main merge-SHA checks reused the exact tested tree: CI #46794089072 skipped duplicate heavy work; Verify #46794089112 skipped product lanes and passed the aggregate. At the last checkpoint, Main post-deploy wait/smoke and API Studio Pages merge check were still running. This workflow-only merge is not a new app release.

## CI decision and operating rules

- Serial PR #388: 847 runner-seconds / ~725s CI-Verify path.
- Parallel PR #392: 686 runner-seconds / 396s path; 0s observed queue wait. One sample only: ~19% less runner time and ~45% shorter path, not p50/p95.
- Retain independent Main/API Studio Verify lanes, all 23 Main E2E entries and 11 diagnostic artifact groups, independent API Studio build/E2E, fail-closed required `build`, stable `ci` / `build` identities, docs-only / exact-tree reuse, PR cancellation and early Production detector filter.
- No `queue: max` for cancellable PRs; do not increase workers/retries or add caches without same-runner evidence.
- One coherent batch → one final PR head → one CI/Verify/Preview set. Separate queue wait, compute, artifacts and Pages readiness; no tight polling.

## Ordered continuation

1. API Studio P2 Issue #303: one UI task journey from environment/base URL to ordered collection run, FAIL / NOT SENT, recovery and deliberate rerun. Add code only for demonstrated friction.
2. Main HTTP Status Checker Issue #393: redirect trace + honest edge timing; preserve SSRF/method/redirect/header boundaries.
3. Audit homepage featured tools without duplicating the five task groups or /tools.
4. Improve one Main tool end-to-end with professional terms, readable input/output, clear states, concise guide, example, accessibility and responsive tests.
5. Reconcile Forge Notes #36/#37, each four commits behind Main, into one fresh branch; verify standalone VitePress and embedded outputs.
6. Continue other products by existing tiers and gates.

## Cross-repository snapshot

- DigImg `2cb0721d`: #38 open, #40/#41/#42 drafts; Windows Runner A–D owner gate.
- StreamPlay `012676b4`: HLS/DASH #1 open; selective maintenance.
- IP Locator `a6b9974e`: no open PR observed.
- Forge Notes `69a4b7f2`: #36/#37 four commits behind; #31 open.
- ImageForge `a3b9cc18`: #16 diagnostics only (HOLD).
- DigTTSReader `27dfabd6`: #23/#1 open (HOLD).
- Geek Typing `a307018a`: FROZEN.
- Fangdai / Draw identifiers not established in this scan; preserve MAINTAIN ONLY / HOLD and do not guess repo state.

## Automation and analytics

- Product Execution `34aa1ebb-ace0-8327-8207-1fa04e665fa2` is historical PR #385 review; Weekday UX QA `60f06897-6cdc-832c-b16b-448ad7e1673f` was Unit Converter-only. Both schedules remain enabled and unchanged.
- Low-sample GSC / GA4 / AdSense remains monitor-only.


---
# CURRENT EXECUTION BOARD — 2026-12-02 (Main d53ad19; #390 merged; route Production acceptance pending)

**Current Main:** `d53ad195cf53f3644a70968069004514e8e9ee74`.

## Release state

- API Studio PR #385 remains Production-accepted at `2853fadc4793f49cdac4f3ff2c3cdffceb45ddad`; response inspection Body / Headers / Tests and keyboard-accessible navigation are shipped.
- Unit Converter PR #388 merged at `df06658a214710633160153df09a42695bddf4ab`. Its exact CI/Verify/Preview and subsequent Main CI / Verify, API Studio Production smoke, homepage smoke and nine-site crawl all completed successfully.
- That Main homepage smoke proved the deployed homepage SHA only. A public route read still showed old 11-category copy and the obsolete `KB = 1024 bytes` statement; the earlier production gate did not inspect `/unit-converter/`.
- PR #390 merged at `d53ad195cf53f3644a70968069004514e8e9ee74` from tested head `6eca50956162daeadc5a8fb9c96c1176d8085f71`. Exact PR CI #46776909423 and Verify #46776909313 passed. It added:
  - HTTP 200 + final URL + self-canonical checks for `/unit-converter/`;
  - 14-category, SI decimal (kB/MB) and IEC binary (KiB/MiB), mass/force copy assertions;
  - rejection of old 11-category and `KB = 1024 bytes` phrases;
  - real EN/ZH Production browser acceptance at 320 / 360 / 390 / 1440 under the existing post-deploy job, triggered when the smoke contract itself changes.
- **Pending:** Main's post-merge execution of the new #390 route contract and browser job. A browser page-reader still showed old copy during this session, but no direct no-cache network response was obtained here, so the serving/root cause is unconfirmed. Do not mark Unit Converter Production-accepted until the exact route and interaction checks succeed on Main.

## CI findings and immediate method

- PR #388 exact-head baseline: CI 168s + Verify 679s = 847 runner-seconds; all-green critical path about 725s. One sample; queue wait close to zero was observed for this run.
- The broader audit shows repeated intermediate heads, stale-run cancellation and excess starts. This is currently better-supported as the avoidable waste than a runner queue bottleneck. Queue, runner duration and Cloudflare readiness must be measured separately.
- Keep one coherent PR head per product outcome. Complete source, tests, copy, methodology and static ownership tests before pushing. Use focused local checks while editing; only then run the final GitHub CI / Verify / Preview pair. Inspect results once at meaningful milestones, not a tight polling loop.
- Keep PR-scoped cancellation, Main uncancelled, fail-closed docs-only classification, exact-tree reuse, stable required check identities, every current E2E and diagnostic artifact, and the release smoke. No `queue: max` for cancellable PR checks.

## Ordered continuation

1. Wait for the Main #390 Unit Converter no-cache route assertion and live EN/ZH browser journey. If it fails, fix the real route/serving/build issue; never weaken the gate to get green.
2. Rebase Issue #386's parallel-product-lanes experiment from old base `df06658` onto current Main `d53ad195cf53f3644a70968069004514e8e9ee74`, merging #390's workflow-ownership assertions. Benchmark critical path **and** total runner-seconds; keep only when the time saved justifies extra runner cost.
3. Advance API Studio's first request → collection save/organize → environment reuse → ordered Runner → failure explanation/recovery flow. Existing features first; add only evidence-backed bounded improvements.
4. Audit the five current homepage task destinations and choose Featured tools by task value, reliability, privacy, mobile fit and guide quality. Keep API Studio flagship, API Debugger single-request path and full `/tools` catalogue.
5. Improve one Main tool page end-to-end: visual hierarchy, precise terminology, accessible input/result, helpful states, concise professional guide and responsive acceptance.
6. Continue the ten-product matrix. Each site has its own visual language; standardize the development method, not the design skin.

## Portfolio and controls

- Ten product experiences = nine core sites plus independent API Studio. Existing investment/owner boundaries remain unchanged: DigImg owner-gated; StreamPlay / IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge / Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- Low-sample SEO / GSC / GA4 / AdSense remains monitor-only. Technical crawl is a release regression gate.
- Prior automated results are scope-limited: Weekday UX QA covered Collection readiness, not all ten sites. No newer scheduler result was independently verified here; no schedules were changed.
- No DNS, WAF, Worker/Pages binding, secret, billing, API Relay capacity, brand/trademark or runner-security gate was changed.

---

# CURRENT EXECUTION BOARD — 2026-12-01 (Unit Converter PR #388 exact-head checks green; Production acceptance pending)

**Current Main:** `a1c25fb1c323da6ee11f15857c09be83c61ba854`.

## Active WIP — Unit Converter PR #388

- PR: https://github.com/yqh-core/dev-tools/pull/388
- Exact tested head: `536e706b64cee2e152ca49a0cbe386fc6b744537`; PR base snapshot `2853fadc`. Main is now `a1c25fb` after a documentation/handoff-only commit. GitHub currently reports the PR mergeable; no merge has occurred.
- CI #46701759139 SUCCESS: 1,598 unit tests / 141 files; lint 0 errors / 837 warnings; Relay/DO lint + bundle and typecheck passed.
- Verify #46701759067 SUCCESS: 195 Main Chromium E2E, 40 API Studio E2E, 58 API Studio output-contract checks. Exact CoderKit Preview #142840255953 and API Studio Preview #142840918955 SUCCESS.
- Scope: 14 localized categories and unit names EN/ZH; SI decimal / IEC binary factors; Mass vs Force; Chinese customary units; affine temperature; concise bilingual guide; 320 / 360 / 390 / 1440 browser acceptance.
- **Production is not accepted yet:** https://www.digdevbox.com/unit-converter/ still says 11 categories and contains the conflicting `KB = 1024 B` note alongside FAQ `kB = 1000 B`, `KiB = 1024 B`. The guide repeats the contradiction. PR #388 fixes this. Preview and CI are not Production proof.
- Full task fixture, screenshot inspection, competitor references and unknowns: [2026-12-01 UX QA log](`ops/engineering-sessions/2026-12-01-unit-converter-si-iec-production-qa.md`).

## Confirmed API Studio release

- PR #385 merged from exact tested head `13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac` at Main `2853fadc...`.
- API Studio Production smoke #46672857734 SUCCESS 6/6; Main post-deploy smoke #46672857707 SUCCESS; nine-site technical crawl / quality gate #46672857754 SUCCESS.
- API Studio response inspector Body / Headers / Tests, accessible tabs, strict application JSON handling, safe text rendering, searchable headers/body and local-only response-section switching are shipped.

## Ordered continuation

1. Finish PR #388 merge and Production acceptance on the exact tested head; do not infer Production from Preview.
2. Execute the separate CI architecture review in Issue #386 after #388 is accepted.
3. Audit the five existing homepage task destinations without duplicating task groups or /tools.
4. Improve one high-value Main utility page as a complete vertical slice.
5. Continue ten-product improvements by tier; preserve owner gates and distinct art directions.

## Automation and hard boundaries

- Previous completed Weekday UX QA run `81ac3d01-4118-8328-a735-03bab4bd105d` covered Collection readiness only. The current run/result mismatch is documented in the dated QA log; do not attribute the previous result to this run.
- Two schedules remain enabled and unchanged; no Weekly SEO Growth Review exists. Low-sample GSC / GA4 / AdSense remains monitor-only.
- DigImg Windows Runner A–D, API Studio Relay capacity/account rollout, #219 naming status and design-system PR #28 remain gated. Preserve HOLD / MAINTAIN ONLY / FROZEN boundaries.

---

# CURRENT EXECUTION BOARD — 2026-12-01 (API Studio shipped; Unit Converter PR #388 active)

**Current Main:** 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad. This block supersedes older PR #385-open snapshots below.

## Confirmed release state

- API Studio PR #385 merged from exact tested head 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac.
- Main merge-SHA CI #46672789988 and Verify #46672790093 skipped duplicate heavy jobs only after exact-tree reuse was confirmed.
- API Studio Production smoke #46672857734 SUCCESS, 6/6. Main post-deploy smoke #46672857707 SUCCESS. Nine-site technical crawl / quality gate #46672857754 SUCCESS.
- API Studio response inspector ships Body / Headers / Tests, accessible keyboard tabs, strict application JSON formatting, safe text-only rendering, searchable headers/body and local-only section navigation.

## Active WIP — Unit Converter

- PR #388: https://github.com/yqh-core/dev-tools/pull/388
- Exact observed head: 6637416924af2f61c8fdd20f87cd6605a88e0022; Main base: 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad.
- CI #46681835241 SUCCESS: Lint, Relay/DO checks, unit tests and typecheck.
- Verify #46681835943 was IN_PROGRESS at the last job snapshot during Main Chromium E2E; CoderKit Preview had reported success. No merge or Production claim until terminal checks.
- Scope: 14 categories and all units localized EN/ZH; Mass vs Force; correct SI decimal / IEC binary storage values; correct byte/bit relationship; Chinese customary units retained; temperature stays affine; concise bilingual guide and responsive tests.

## CI diagnosis and next experiment

- PR #383: CI 465s + Verify 177s = 642 runner-seconds; parallel product suites.
- PR #384 first layout: 119s + 608s = 727 runner-seconds; Main E2E was serialized before API Studio E2E.
- PR #385 terminal release: 114s + 578s = 692 runner-seconds. One datapoint; not a repeatable speedup claim. Main and API Studio suites remain serial inside Verify.
- The historical PR sample did not show a material queue wait; repeated intermediate heads and serial E2E are the evidenced areas to investigate. Do not treat runner queue as fact without measuring created_at to run_started_at.
- Keep workflows unchanged while PR #388 is active. Issue #386 is the separate post-#388 review. Test parallel independent product lanes without weakening Main's Cloudflare-compatible build, required check identities, screenshots, regression suites or Production gates.
- Preserve per-PR cancellation, fail-closed docs-only classification, exact-tree merge reuse, Main checks uncancelled, no queue:max for cancellable PR validation, retry failed jobs only and no busy polling.

## Ordered continuation

1. Complete PR #388 exact-head validation and merge/Production checks.
2. Execute one evidence-led CI experiment via Issue #386, separately from product code.
3. Audit the five existing homepage category destinations; select useful Featured tools without duplicating task groups or /tools.
4. Improve one high-value Main utility page end-to-end: layout, content, worked example, accessibility and mobile.
5. Continue ten-product improvements by tier and preserve site-specific aesthetics.

## Automation and hard boundaries

- Product Execution run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 completed; its earlier PR #385 status is superseded.
- Weekday UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d covered Collection readiness only, not all ten sites.
- Two schedules remain enabled/unchanged; no Weekly SEO Growth Review. Low-sample GSC/GA4/AdSense remains monitor-only.
- DigImg Windows Runner A–D, API Studio Relay capacity/account rollout, #219 naming status and design-system PR #28 remain gated. Preserve HOLD/FROZEN and MAINTAIN ONLY boundaries.

---

# CURRENT EXECUTION BOARD — 2026-12-01 (PR #385 response-inspector hardening)

Main: `eb673909814e08dda0014459082ce3190189b334`. PR #384 merged and all its Main release checks passed. PR #385 remains OPEN / not Production.

## Exact PR #385 previous-head evidence
- Head `f366a4cd64845a74a5f94f01b003d82b60f35087`.
- Verify #46663644465: SUCCESS, 42 API Studio independent-site browser tests.
- CoderKit and API Studio Page Previews: SUCCESS.
- Main CI #46663643889: FAILURE, 192/193 selected tests passed. The one failed test is the Main-hosted single-request assertion journey reading its report in Body instead of selecting Tests.

## Required final product correction
- Full WAI-ARIA tabs for Body / Headers / Tests, one active tab stop, Left/Right wrapping, Home/End and automatic activation.
- Pretty-print application/json and application/*+json only; leave text/*+json, text/json, missing type and malformed JSON raw.
- Mixed single-response 1/2 assertion E2E, no-match body search, safe text-only HTML/script and no extra Relay requests.
- Update both Main-hosted and independent-site assertion journeys to select Tests.
- Update first-request guide and competitor/methodology records; keep displayed UTF-8 size and response redaction.

## Workflow scope
PR #385 must restore ci.yml, verify.yml and the static ownership contract test to Main PR #384. Do not mix CI rearchitecture into the product PR. Retain PR #383/#384 measured timings in the efficiency method; a separate workflow architecture review follows the product release.

## Next portfolio
After PR #385 passes exact-head CI/Verify/Pages and Production smoke, improve Unit Converter (14 categories vs stale 11 metadata, hardcoded English in Chinese UI, SI decimal vs IEC binary storage, guide and browser E2E), then audit the five existing Main homepage tool destinations. Preserve ten sites' distinct visual systems and all investment/owner gates.

## Automation truth
- Weekday UX QA latest matching run `81ac3d01-4118-8328-a735-03bab4bd105d` completed focused readiness QA; Production explicit-Send journey UNKNOWN.
- Product Execution latest matching run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` completed 2026-12-01 14:20:14Z with current response-inspector findings.
- No schedule IDs/timezones/states changed. No Weekly SEO Growth Review exists. Low-sample analytics stay monitor-only.

---
# CURRENT EXECUTION BOARD — 2026-12-01 (after CI PR #384 merge; measured parallel-lane correction active)

**Current Main:** `eb673909814e08dda0014459082ce3190189b334`.

## Confirmed release evidence

- PR #384 merged: https://github.com/yqh-core/dev-tools/pull/384
- Exact PR-head CI #46655041002 and Verify #46655040928 succeeded; 22 Main spec files / 193 browser tests, API Studio independent-site browser acceptance and both Pages Previews succeeded.
- Merge-SHA CI #46658546527 and Verify #46658546492 succeeded; exact-tree classifier safely reused the successful PR results and skipped duplicate heavy jobs.
- API Studio Production smoke #46658592971 succeeded.
- Main post-deploy smoke #46658592716 and nine-site technical crawl #46658592713 both completed SUCCESS; CoderKit and API Studio Pages checks also succeeded.

## CI finding and corrective architecture

- Exact job timings before PR #384 (PR #383): CI 465s, Verify 177s, total 642 runner-seconds, with the two product lanes parallel.
- PR #384 initial architecture: CI 119s, Verify 608s, total 727 runner-seconds. Main's 193-test suite had moved into Verify and then ran serially before the independent API Studio suite. The faster CI badge concealed a slower overall gate and more measured runner time.
- The fix is not to add workers or more jobs. Split by independently deployable product surface and restore parallelism:
  - **CI:** lint, Relay/DO checks, unit tests, Vitest typecheck, one Main build, full selected Main Chromium suite (22 specs / 193 tests), all ten Main screenshot/trace artifact groups.
  - **Verify:** independent API Studio build, fonts/Chromium setup and API Studio product E2E/artifacts only.
  - Preserve `ci` / `build` required check identities, one Main build per PR, one product browser suite per lane, per-PR cancellation, fail-closed path classification and exact-tree Main merge reuse.
  - This corrected architecture is on `feat/api-studio-response-inspector-v2`; final PR checks are not yet claimed.
- PR #384 also fixed the stale-run continuation bug: `!cancelled()` prevents superseded PR heads from entering costly build/E2E; classification failure remains fail-open to full validation.

## Active unified work

Branch `feat/api-studio-response-inspector-v2` carries the API Studio Body / Headers / Tests response inspector, MIME-aware JSON/text formatting, searchable key/value headers, accurate displayed-byte wording, safe text-only rendering, responsive/keyboard E2E, updated first-request guide, competitor review and UX method v1.18. It also carries the corrective CI lane layout and ownership contract tests. Open one final PR after updating the durable handoff files; no tests have run on the final branch yet.

## Immediate sequence

1. Update current entry docs and engineering-session evidence on the active branch.
2. Open one coherent PR; allow CI Main and Verify API Studio lanes to execute in parallel on the same final head.
3. Require all exact-head checks and both Page Previews terminal-success. Do not push speculative commits while running.
4. Merge the exact SHA, then verify Main merge checks, technical crawl/post-deploy smoke and API Studio Production smoke separately.
5. After the API Studio slice ships, implement the Main homepage curated flagship-tool discovery plan across API / JSON / JWT / Conversion / Network. Use stability, task value, distinct usefulness, instruction quality and mobile usability—not sparse analytics—to choose candidates. API Studio remains full-workspace flagship; API Debugger remains quick one-request.
6. Continue the matrix only by investment tier and existing owner gates.

## Operating rules

- One coherent product-code batch and one final PR head; no PR for each small edit.
- Keep CI and Verify parallel when their product outputs are independent; do not optimize only the "fast CI" badge at the expense of the all-green critical path.
- Record queue time, job time and step time separately. A skipped merge run is a success only when exact-tree reuse verified successful PR checks.
- Keep all Main/API Studio tests and screenshot artifacts; no "speed" by deleting coverage or raising parallel workers without evidence.
- Read workflow/job/artifact evidence once at meaningful milestones; no repeated busy polling.
- GSC/GA4/AdSense low-sample analysis stays monitor-only. Technical production crawl is release evidence, not recurring SEO reporting.
- Keep all ten products' distinct visual systems and current tier boundaries intact.

# CURRENT EXECUTION BOARD — 2026-12-01 (after JSON Workspace PR #383 merge; CI ownership redesign active)

This is the authoritative current execution snapshot. Older blocks below are historical.

- **Main:** 00e52c5adc1ffe5884b2e5e2acce350257f1a0ad.
- **PR #383 Production follow-up:** Main smoke #46652354942 accepted the exact deployed SHA and homepage H1, but failed on a stale JSON Workspace description fixture; Main technical crawl #46652354732 succeeded. PR #384 updates the fixture to the shipped Tree Inspector copy and locks it against locales/en.yml. API Studio Production job was correctly skipped because API Studio deployable inputs did not change.
- **Current WIP — PR #384:** CI/Verify validation ownership redesign. CI keeps fast quality checks; Verify owns Main production build + the existing Main browser regression/diagnostics, then API Studio build/E2E. No required checks/tests/artifacts are deleted. Static policy tests lock all 22 spec paths, ten artifacts, step order, required job names and manual CI build behavior. It also fixes stale-run cancellation: `!cancelled()` stops heavy downstream work after supersession while preserving fail-open full validation when the classifier fails.
- **Measured baseline:** CI Main build 111s + Main Chromium suite 318s; Verify Main build 98s + API Studio build 7s + API Studio 37-test E2E 40s. These are exact-head step durations from PR #383, not a claimed post-change saving. Measure terminal-success PR #384 and following Main events before claiming improvement.
- **API Studio:** next P1 response-inspector hierarchy and response comprehension; do not duplicate existing Collection/Environment context actions, Runner filters or OpenAPI refresh. Track in #303.
- **Release boundaries:** Preview is not Production. Exact merge SHA, changed-product deployment and affected Production journey are separate evidence classes.

## Immediate sequence

1. Finish PR #384 exact-head CI/Verify + CoderKit/API Studio Previews; correct only demonstrated failures, then merge on the exact green head.
2. Verify PR #384 merge-SHA checks and observe the CI/Verify workflow split at one measured milestone.
3. Complete Main post-deploy smoke/crawl for PR #383 merge SHA 00e52c5; treat the API Studio smoke as correctly skipped because no API Studio deployable files changed.
4. Start the API Studio response-inspector slice from #303 after PR #384 is settled.
5. Continue ten-site/product UX improvements by current matrix tier. Keep low-sample GSC/GA4/AdSense monitor-only and preserve every HOLD / MAINTAIN ONLY / FROZEN / owner-gated boundary.

## Operating rules

- One active product-code/workflow WIP at a time; batch implementation, tests, product guidance, method and handoff.
- Push one internally consistent final head. One CI/Verify pair per final head; do not push speculative changes while checks are running.
- CI owns Lint, Relay/DO checks, unit tests and Vitest typecheck. Verify owns Cloudflare-compatible Main build, selected Main browser suite on that build output, artifacts, independent API Studio build and browser acceptance.
- Keep required job names ci / build, docs-only classifier fail-closed, exact-tree merge reuse and per-PR cancellation. Main runs are never cancelled.
- Do not change Playwright workers/retries, tests or security boundaries without exact-run profiling and controlled evidence.
- Production crawls only on relevant Main releases; scheduled/manual full portfolio crawl retains all nine core sites. Low-sample analytics stay monitor-only.

Portfolio tiers and durable backlog: [Issue #325](https://github.com/yqh-core/dev-tools/issues/325).
Latest methods: [engineering efficiency](DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md), [product UX/content](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md), [API Studio competitor review](API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md).

---
# CURRENT EXECUTION BOARD — 2026-12-01 (after API Studio PR #376; efficiency PR rebased)

This is the authoritative current snapshot; older entries below are historical.

- **Main:** 49c81532e585d786539a0a5c37c9cff13566f471.
- **API Studio #373:** merged at 05d87371fbd1f0beea35b12ad8380fd259b5bded; shipped concise Collection readiness and exact Cloudflare build identity.
- **API Studio #376:** merged at 49c81532e585d786539a0a5c37c9cff13566f471. Exact-head CI #46583617667 and Verify #46583617533 passed; both Cloudflare Preview checks passed. It changes only the stale production E2E visible-label expectation to Setup and preserves the full accessible diagnostic. Corrected post-merge Production smoke remains to be confirmed.
- **PR #375:** rebased on current Main and contains Main-only SEO crawl triggering, per-PR cancellation, a fail-closed docs-only job-level path, durable engineering efficiency method, API Studio competitor review and refreshed portfolio handoff. Exact-head CI / Verify pending.
- **Efficiency baseline:** latest 100 runs sampled on 2026-12-01: 32 SEO crawl workflow_run starts; 28 PR CI (~8.5 min average); 28 PR Verify (~3.9 min average). Several crawler starts only classified then skipped substantive work.
- **Operating rule:** batch one coherent vertical slice; local checks during editing; one final PR head; one CI + Verify pair; inspect status only at meaningful checkpoints. New PR heads cancel stale PR checks; Main release checks never cancel.
- **Docs-only fast path:** only root AGENTS.md / START_HERE.md / DEVELOPER_HANDOFF.md, strategy Markdown and ops/engineering-sessions Markdown qualify. Mixed / renamed / unknown / source / assets / tests / workflows / lockfiles / product-guide files run full checks. Job names ci and build remain present. Required check status must be confirmed on a later docs-only PR.
- **API Studio next P1:** clearer task-first hero, direct Send / Organize / Test shortcuts, correct theme-color metadata, and polished accessible Settings chrome. Detailed competitor findings: API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md.
- **Portfolio:** ten distinct product experiences. Keep low-sample GSC / GA4 / AdSense monitor-only and preserve all HOLD / MAINTAIN ONLY / FROZEN / owner-gated boundaries.

## Immediate sequence

1. Complete exact-head CI / Verify and inspect PR #375 workflows.
2. After merge, observe Main-only crawl trigger, PR cancellation and next docs-only required check result.
3. Deliver the API Studio homepage / Settings code batch and then response diagnosis / recovery.
4. Run corrected exact-SHA API Studio Production smoke after #376.
5. Continue Main selected-tool promotion and the ten-site matrix by priority.

Latest efficiency method: DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md.

# CURRENT EXECUTION BOARD — 2026-12-01 (Asia/Tokyo)

This is the authoritative handoff for the current Main checkout. Older status blocks below remain historical evidence and must not override this snapshot.

- **Current Main:** `a4894055aba5b280f04239c08dfb9b477742864b`.
- **Long-term UX/content handoff:** PR [#368](https://github.com/yqh-core/dev-tools/pull/368) merged as `adfac2c170658ff9c15fcd2f17f4fb2731842112`. It carries the eight-file portfolio method/matrix/execution handoff. Methodology is now v1.8 in this follow-up.
- **CSP Preview isolation:** PR [#369](https://github.com/yqh-core/dev-tools/pull/369) merged as `a4894055aba5b280f04239c08dfb9b477742864b`. The earlier draft #367 was closed as superseded because its direct `public/_headers` Report-Only directive would also have been served by Production after merge.
- **Production safety design:** candidate Report-Only is injected only into generated `dist/_headers` when `CF_PAGES=1` and `CF_PAGES_BRANCH=csp-observe`. Main's `public/_headers` contains only a comment-only Preview trigger; the actual response directives are unchanged. The helper is a strict no-op for `main`, other Preview branches, local builds and API Studio's separate build.
- **Exact PR #369 feature checks:** CI [#46560424577](https://github.com/yqh-core/dev-tools/actions/runs/46560424577) SUCCESS; Verify [#46560424723](https://github.com/yqh-core/dev-tools/actions/runs/46560424723) SUCCESS; CoderKit Preview for PR head `8cd3fd9` SUCCESS; API Studio Preview SUCCESS; dedicated Report-Only browser workflow [#46560424685](https://github.com/yqh-core/dev-tools/actions/runs/46560424685) SUCCESS. The specialized workflow independently matched the latest CoderKit build-input SHA `8b6746736d272cf1536a2ad6e4141917f5640836`, not a stale branch alias.
- **Browser observation artifact:** [#15444329193](https://github.com/yqh-core/dev-tools/actions/runs/46560424685/artifacts/15444329193), four routes (homepage, JSON Workspace, JWT Parser, real TOML → JSON) at 390×844 and 1440×900; 1/1 test passed. Sanitized event counts: 32 total, 12 existing `enforce`, 20 candidate `report`, including 8 probe events, 8 AdSense/SODAR and 4 TOML ESM eval reports. The actual TOML conversion returned the expected JSON at both sizes; no `unsafe-eval` was added.
- **Post-merge Main checks:** at the time of this snapshot, merge-SHA CI run [#46561706843](https://github.com/yqh-core/dev-tools/actions/runs/46561706843), Verify [#46561706911](https://github.com/yqh-core/dev-tools/actions/runs/46561706911), and the independent API Studio Pages check are still IN_PROGRESS. Recheck exact terminal states before claiming the Main release is fully accepted.
- **Permanent Production guard:** this follow-up adds a post-deploy smoke assertion for both `https://digdevbox.com` and `https://www.digdevbox.com`: final HTTP response must retain the existing enforcing CSP and must not carry `Content-Security-Policy-Report-Only`. This is a runtime production check, not only a unit-test inference.
- **API Studio first real request is still outstanding:** the current production smoke proves the empty workspace does not auto-send; the full first-request Playwright journey in `site.e2e.spec.ts` uses a mocked Relay. Issue #303 now records the distinct live acceptance: one explicit unauthenticated idempotent GET to `https://example.com/`, exactly one `/api/apiproxy` call, inspect status/timing/body, and preserve the current SSRF policy if rejected. This is not a load test. Do not touch the owner-gated Relay/account/cost controls in #221.
- **Portfolio rule:** nine core sites plus independent API Studio = ten product experiences. Share research, copy, accessibility and release method, not a universal visual skin. Keep Main task-first and violet; API Studio keeps its own workbench identity; preserve all HOLD / MAINTAIN ONLY / FROZEN and owner-gated tiers. Low-sample GSC/GA4/AdSense remains monitor-only.
- **Automation truth:** exactly two enabled tasks remain. API Studio Product Execution's latest result is generic scheduler failure/no deliverable; Weekday UX QA's last successful result only covered Main ETA Calculator #250. Weekly SEO Growth Review is absent from the live inventory; do not recreate or claim it ran.

## Immediate continuation order

1. Finish this bounded documentation + post-deploy CSP Production guard update; merge only after exact-head CI/Verify and the Main Pages Preview checks are terminal-success.
2. Confirm the Main Production response on both host aliases has enforcing CSP and no Report-Only header.
3. Run the one-shot API Studio live first-request acceptance from Issue #303. Do not weaken SSRF or run a load/capacity test.
4. Continue the ten-product improvement matrix by tier, closing real UX/content gaps rather than reopening already accepted homepage or consent work.

---

## LATEST UX QA UPDATE — 2026-12-01 06:45 Asia/Tokyo / 2026-11-30 15:45 America/Chicago

- **Focused task:** API Studio Collection readiness preflight on Main `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`. The exact browser test in `src/api-studio-product/site.e2e.spec.ts` exercises missing `baseUrl` + incomplete Bearer auth, nested/collapsed counts, draft/environment updates, keyboard navigation, 320/390/1440 geometry and zero relay calls. Source/test evidence is in [the dated QA log](ops/engineering-sessions/2026-11-30-ux-qa.md).
- **Exact Main checks:** CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS. Independent Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) SUCCESS 5/5, artifact [#15402991339](https://github.com/yqh-core/dev-tools/actions/runs/46469660419/artifacts/15402991339). Production smoke verifies routes, privacy, homepage, Guide 03 and empty/no-auto-send workspace; it does **not** test readiness badges or explicit Send.
- **Production limitation:** direct browser access was unavailable to this QA runtime. Live readiness UI and explicit Send remain UNKNOWN, not pass. Screenshot artifacts exist but were not visually inspected here. No product defect was reproduced in the source/automated path.
- **Issue #221 state correction:** live GitHub had the issue CLOSED while the recorded production acceptance gates remained incomplete. It has been restored to OPEN; owner/account gates remain. No Cloudflare/Worker/DO/WAF/billing/secret/DNS change or load test was performed.
- **Automation evidence:** current run `81ac3d01-4118-8328-a735-03bab4bd105d` was IN_PROGRESS at inspection; surfaced result `e7fcdae2-5814-8329-9901-01c6c9be6b2f` belongs to the older ETA run and is not attributed to this run.
- **One next action:** browser-capable Production first-request journey at 390×844 and 1440×900, correcting a sample request and then performing one explicit Send to inspect status/timing/body; no load or account changes.
- **Docs branch state:** PR #365 was closed as superseded because its branch had diverged 42 commits ahead / 29 behind Main. The clean replacement is [PR #368](https://github.com/yqh-core/dev-tools/pull/368), based on Main `d4d5a7c`, carrying the eight documentation files only. Verify passed; exact-head CI is still pending at this snapshot. Track #368 only; do not merge #365.

---

## MAIN MERGE UPDATE — 2026-12-01 (Asia/Tokyo)

- **Current Main:** `d4d5a7c4742a6091e275affcee0f9d2a81f49`. API Studio readiness PR [#366](https://github.com/yqh-core/dev-tools/pull/366) merged; Issue [#363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED after exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419): custom host `https://apistudio.digdevbox.com`, homepage/release marker, privacy boundary, workspace noindex and 5/5 Production Chromium tests (artifact `15402991339`). This does not certify owner-gated live Relay capacity/cost under #221.
- **Main production release:** merge-SHA CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; `coderkit` and `apistudio` Pages deployment checks SUCCESS. Main post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS, including homepage visual acceptance at 390px and 1440px.
- **Main Consent/Settings UX shipped:** PR #257 merged as `00408c45cd476d9e4df3f8401911aa349a561d00`. Exact feature CI [#46114646316](https://github.com/yqh-core/dev-tools/actions/runs/46114646316) and Verify [#46114646197](https://github.com/yqh-core/dev-tools/actions/runs/46114646197) SUCCESS; merge-SHA CI [#46115256520](https://github.com/yqh-core/dev-tools/actions/runs/46115256520), Verify [#46115256493](https://github.com/yqh-core/dev-tools/actions/runs/46115256493), post-deploy smoke/homepage visual [#46115494339](https://github.com/yqh-core/dev-tools/actions/runs/46115494339), and nine-site crawl [#46115494350](https://github.com/yqh-core/dev-tools/actions/runs/46115494350) all SUCCESS. Main first-use consent is in normal flow, no fixed tool overlay; persistent Privacy settings, default-denied GA4, equal Accept/Reject, 44px targets, EN/ZH/live locale, keyboard/Escape/focus restore/revoke behavior. It is Main-only; satellite products and API Studio retain their own consent/brand treatment. Issue #257 is CLOSED; do not place it back in the WIP queue.
- **Main homepage demo + accent refinements shipped:** homepage task-demo PR #258 merged as `cb89b6bf3dd2c27e78f4c643921332d68f20aafb`; stateful JSON/JWT/Regex Run + Copy and mobile first-fold CTA were feature-E2E/screenshot accepted. Main violet/lavender accent PR #264 merged as `f03611f5d9d77d5dd186920fe5c65f9b72c3293c`; later Main `d4d5a7c` is a descendant of both. The current Main release CI/Verify, Pages Production and homepage visual smoke (390px/1440px) plus 9-site crawl all passed. Both issues #258/#263 are CLOSED; don't reopen those tasks. Keep the palette Main-only and preserve API Studio's independent navy/mint identity.
- **Nine-site production technical crawl:** [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) completed SUCCESS across all nine targets and final quality gate. Total 557 URLs, zero redirect hops and zero crawler transport errors. Main 260/260 HTTP 200; DigImg 16/16; IP Locator 23/23; StreamPlay 29/29; TTS Reader 15/15; Forge Notes 128/128; Fangdai 23/23 and Geek Typing 18/18 (technical-health-only). ImageForge 44/45 HTTP 200 with one verified SiteOne Browserify/webworkify parser false positive (not a network request); only that one explicitly documented false positive was accepted. This is technical QA, not GSC traffic, revenue or AdSense evidence.
- **Accessibility classification — Main:** the latest report has 31 pages without a `<main>` landmark, 29 missing-H1/skipped-heading findings, 74 unlabeled form controls and one missing image alt. Those findings resolve to the `/legacy/*` noindex archive only; the missing alt is `/legacy/checkkeyword/`. Main's current indexable tool pages have titles, descriptions, canonicals, accessible link/button names and no report-wide missing-label defect. Preserve `X-Robots-Tag: noindex, follow`; do not reindex or bulk-retrofit the legacy archive just to improve the aggregate score.
- **Accessibility classification — StreamPlay:** all eight missing-`<main>` pages are Chinese `/zh/*` help/legal pages and all are `robotsIndex=0` / noindex in the same artifact. The ten English/indexable routes each have exactly one `<main>`; their labels, accessible link/button names and image alt passed. Do not reopen a broad StreamPlay accessibility PR for noindex pages; any future Chinese indexation decision must first review localization/content quality.
- **CORS source attribution corrected:** Cloudflare Pages officially lists `Access-Control-Allow-Origin: *` among default static-asset response headers; `_headers` can override/detach it for static assets, but does not apply to Pages Functions. Docs: https://developers.cloudflare.com/pages/configuration/serving-pages/ and https://developers.cloudflare.com/pages/configuration/headers/. The nine-site static finding is therefore an explained platform default, not a missing repo directive or confirmed vulnerability. Main Pages Functions/API/Worker source review found no app-owned wildcard emitter in `apiproxy.js`, `_ssrf.js`, `_middleware.ts` or the relay-limiter Worker. Remaining check is route-specific response behavior, not a global static-header change. Do not remove the public static default or change Cloudflare by assumption.
- **CSP source and safe next method:** Main's enforcing CSP comes from `public/_headers` blob `aac62695d8aac007773ce828f335f11992a715ab`, which currently allows `unsafe-inline` separately in script/style and `wasm-unsafe-eval`. Root `index.html` has external executable scripts plus non-executable JSON-LD; external `analytics-consent.js` dynamically loads GTM but does not use eval/innerHTML/inline handlers. Keep style-src separate (Vue/Naive UI may need dynamic style injection). Next safe task is a report-only script policy exercised on a real Cloudflare Preview with violation-event capture and consent/AdSense/tool-flow tests; do not enforce a stricter CSP until evidence is green. No CSP/CORS production settings were changed. Fangdai's 11 crawled HTML documents have no CSP; it remains a narrow MAINTAIN ONLY security item.
- **Current long-term memory PR:** [#368](https://github.com/yqh-core/dev-tools/pull/368) is the clean eight-file, docs-only handoff/method/matrix refresh based directly on current Main `d4d5a7c`. The diverged predecessor #365 is CLOSED as superseded and must not be merged. PR #368 contains no application-code or Production configuration changes; merge only after its own exact-head CI, Verify and required Preview checks are terminal-success.
- **Portfolio next sequence:** after #368 is merged, finish the non-enforcing CSP Report-Only Preview experiment in [#367](https://github.com/yqh-core/dev-tools/pull/367), retain its browser event artifacts and review existing enforcing-policy observations before considering any policy change. Then continue route-specific Pages Functions/Worker response review under #195/#259. Preserve all ten distinct art directions and priority tiers. DigImg owner-side Windows Runner audit A–D, Relay/account cost #221, naming/CNIPA #219 and design-system PR #28 remain hard gates; no bypass. Low-sample GSC/GA4/AdSense remains monitor-only.

---
---
---
---

## HISTORICAL PRODUCT-WIP SNAPSHOT — 2026-12-01 00:57 Asia/Tokyo (superseded by MAIN MERGE UPDATE above)

- Current Main remains `7b9483141a65d47392f76a27a578f18ba4b0e70b`; its production post-deploy smoke #46462441616 passed all three jobs, and Issue #356 is CLOSED.
- The next API Studio P2 is in [PR #366](https://github.com/yqh-core/dev-tools/pull/366), Issue #363 remains OPEN. **Latest exact head:** `7d5a4450b8b6a21f227af634ac566ed2b372c66c`.
- PR #366 CI #46467062155: lint, relay/DO lint+bundle and unit tests passed; Main build was in progress. Verify #46467062181: independent API Studio product build was in progress (8/18 steps completed at last poll). Cloudflare Pages `apistudio` Preview also in progress. No failures reported on this exact head at that poll. Do not call this green or merge until all three are terminal-success.
- The latest head adds independent-site browser proof for collapsed-folder counts, keyboard tree navigation, no storage writes during readiness/rendering, explicit environment-variable changes, preservation of stored request variables, 320/390/1440 responsive geometry and zero relay calls.
- Code behavior: local-only readiness reason codes and missing variable names; selected request uses current editor draft; other requests use saved request; selected environment drives resolution; folder/root counts are unique affected requests including collapsed descendants. Credential-bearing proxy payload is only a local temporary inside the helper and never returned/persisted/logged/rendered.
- Next: finish #366 exact-head CI/Verify/Preview; merge only after terminal pass; run exact merged-SHA independent API Studio Production smoke; close #363 only after Production acceptance.

---

## HISTORICAL HANDOFF SNAPSHOT — 2026-12-01 (Asia/Tokyo; superseded by MAIN MERGE UPDATE above)

Historical snapshot only: Main was **7b9483141a65d47392f76a27a578f18ba4b0e70b** at that checkpoint. The current Main SHA and later acceptance evidence are recorded in the MAIN MERGE UPDATE at the top of this file.

### Production acceptance completed

- PR #364 merged as 7b94831; exact PR-head CI #46458859503 SUCCESS (includes Chromium E2E), Verify #46458859169 SUCCESS (19/19), Cloudflare coderkit Preview SUCCESS.
- Main merge-SHA CI [#46461677999](https://github.com/yqh-core/dev-tools/actions/runs/46461677999) SUCCESS; Verify [#46461678056](https://github.com/yqh-core/dev-tools/actions/runs/46461678056) SUCCESS.
- New Main Production release workflow [#46462441616](https://github.com/yqh-core/dev-tools/actions/runs/46462441616) COMPLETED SUCCESS. All 3 jobs passed: detect-site-changes 7/7, production-smoke 7/7, production-homepage-visual 12/12 (live 390px and 1440px screenshots/geometry).
- Exact identity evidence: current Main 7b948, deployable target 13536d0, live Production marker de91921. GitHub proved target → live → current Main ancestry; both file ranges contain no deployable Main changes; exact Cloudflare Pages coderkit check for live SHA succeeded; live marker/H1/final URL/HTTP status matched.
- Crawler assertions passed: legacy archive + three legacy pages noindex,follow, homepage H1, canonical host and redirect variants, robots.txt, sitemap.xml, priority tool/guide/product routes, Googlebot/browser metadata parity, Forge Notes cross-link, six route-specific 1200×630 social cards. Production homepage visual acceptance succeeded at 390/1440.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) is CLOSED (completed). Historical #831 failure #46457517906 remains accurately recorded as a failure fixed by #364; it was not re-labelled as success.
- API Studio source remained unchanged by #364. Its last exact product-code custom-host Production smoke [#46446667611](https://github.com/yqh-core/dev-tools/actions/runs/46446667611) passed 5/5 on 13536d0; workflow #46462440397 was overall SUCCESS but its product smoke job was SKIPPED. Skipped is not a fresh API Studio Production pass.
- Last full 9-site crawl with actual SiteOne matrix and final quality gate: [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609), 9/9 + gate SUCCESS. The 7b948 no-change crawl runs were skipped, not a fresh crawl.
- [Issue #361](https://github.com/yqh-core/dev-tools/issues/361) is CLOSED as NOT PLANNED after auditing 11 same-SHA workflow events: only the first ran the nine-site matrix; ten later events explicitly skipped wait/matrix/gate. Do not add persistent dedupe state without evidence of an actual duplicate matrix execution.

### Active API Studio P2 — PR #366 / Issue #363

- [PR #366](https://github.com/yqh-core/dev-tools/pull/366) is the active single product-code WIP, head currently 7d5a4450b8b6a21f227af634ac566ed2b372c66c, based on Main 7b948. [Issue #363](https://github.com/yqh-core/dev-tools/issues/363) remains OPEN until independent API Studio Production smoke passes.
- Scope: local-only request readiness badges (blank URL, missing variables, incomplete/invalid auth, auth collision) and unique affected-request counts on folders/root, including collapsed descendants. Selected request uses live editor draft; other requests use saved tree state; uses the selected API Studio environment.
- Safety: helper returns only safe reason codes + missing variable names. The resolved builder payload is a function-local temporary and is not returned, stored, logged or rendered. No relay, send, scripts, storage mutation, schema migration, analytics or billing side effects. Existing selected Send errors remain unchanged.
- Tests cover blank URL, missing variables in URL/header/body/auth, incomplete/invalid auth, manual header/query collision, payload/secret absence, nested counts, variable add/remove, collapsed descendants, unsaved draft updates, keyboard tree labels, 320/390/1440 width and zero relay requests.
- Official competitor basis (checked 2026-12-01): Bruno v4.3.0 request unresolved-variable info card and v4.4.0 folder/collection invalid-request counts; Hoppscotch v2026.11 personal free/shared paid distinction and export/migration. See https://www.usebruno.com/changelog, https://github.com/usebruno/bruno/releases/tag/v4.4.0 and https://hoppscotch.com/releases/release-notes-v2026-11-0.
- PR #366 first lint run identified no-use-before-define, blank-line and formatting violations. The code was reorganized and formatted. A final review then caught 10 E2E expectation strings that still used the shortened count copy (`2 need attention` / `1 need attention`) while the UI correctly renders `2 requests need attention` / `1 request needs attention`. Test-only follow-up commit `7d5a4450b8b6a21f227af634ac566ed2b372c66c` corrected all five plural and five singular assertions in `src/tools/api-debugger/api-studio.e2e.ts`; no production behavior changed. This is the current branch HEAD, superseding the prior `366ba127...` / `94822f1...` snapshots. Exact-head CI #46467062155, Verify/Build #46467062181 and Cloudflare Pages `apistudio` Preview were IN_PROGRESS at the 2026-12-01 checkpoint; poll these exact current-head checks and do not count parent-SHA checks as current. Do not claim green, merge or Production acceptance until all required exact-head checks are terminal-success and the independent custom-host Production smoke passes.
- Merge only after exact-head CI/Verify and Cloudflare Preview succeed. After merge, require a fresh exact-SHA independent Production smoke on apistudio.digdevbox.com.

### Durable product/portfolio direction

- Ten product experiences share research, content, accessibility and release methodology, not one forced visual skin. Adapt the user's bot.abacus.ai color/font coordination reference to each existing brand using restrained violet/blue/teal accents, calm surfaces and strong contrast.
- Main remains task-first: API, JSON, JWT, Conversion, Network; API Studio flagship; API Debugger one-request path; complete /tools catalogue. No broad homepage redesign or duplicate Popular section without evidence.
- Each tool page states task/outcome, accepted input, primary action, result/units, material limits, recovery path and concise tested tutorial.
- Portfolio tiers: DigImg Tier A owner-gated on Windows Runner security audit A–D; StreamPlay/IP Locator selective; Forge Notes editorial support; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- Issue #221 Relay/account/capacity/real-IP gates remain owner-gated. Main coderkit stays local Relay mode; independent API Studio apistudio uses shared DO. No Cloudflare account/DO/WAF/billing/secret/DNS changes.
- Issue #219 naming/CNIPA remains UNKNOWN. Design-system PR #28 remains fail-closed for C18 + eight UNKNOWN candidates; no governance bypass.
- Live automation inventory has two enabled schedules only. UX QA latest actual successful run e7fcdae2-5814-8329-9901-01c6c9be6b2f covered only Main ETA Calculator #250; API Studio Product Execution latest actual 87c53430-1df0-8330-9bf2-bc2b93c7624c failed generically with no deliverable. Weekly SEO Growth Review is absent; do not recreate it. Full run IDs/history are in ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md.
- Low-sample GSC/GA4/AdSense stays monitor-only. Technical tests are release evidence, not traffic/indexing/revenue proof.

### Single ordered queue

1. Finish PR #366 exact latest-head CI/Verify/Cloudflare Preview; diagnose and fix real failures without skipping gates.
2. Merge #366 only after terminal green checks; verify merge-SHA checks and independent API Studio Production smoke.
3. Continue remaining portfolio work strictly by tier and evidence; no owner-side/account gate bypass.

---

## LATEST CONTROL BOARD — 2026-11-30 20:42 Asia/Taipei

| Workstream | Exact evidence | Current action |
|---|---|---|
| Main | HEAD `ea207eb`; CI 28/28; Verify 19/19; coderkit Pages deploy #141843060943 PASS | Main post-deploy crawl #46416073469 FAILED only in old-trigger deployment wait; fix tracked in #356 |
| API Studio Settings/Privacy | PR #353 merged; custom-host Production #46416073732 PASS 4/4; #340 CLOSED | Accepted |
| API Studio Guide 03 | PR #355; head `faca090`; Verify 19/19 PASS; generic CI 13/27 IN_PROGRESS at E2E, no known failure | Finish CI/Preview, then merge + Production smoke |
| Docs/method/handoff | PR #354; head `3b6d9a1`; Verify 19/19 PASS; generic CI 10/27 IN_PROGRESS; apistudio Preview IN_PROGRESS | Finish exact checks; correct stale Main smoke/issue #356 status is included in this latest handoff refresh |
| Main smoke defect | Issue #356 OPEN | Prove current live Main SHA plus trigger ancestry; retain fail-closed crawler acceptance |
| API Studio P2 | Issue #303 OPEN | Next after Guide 03: run results comprehension/reuse, recovery/first-use |
| Strategy governance | PR #27 blocked by confirmed C01 + UNKNOWN | Preserve fail-closed gate |

### Current boundaries
- Main remains task-first; do not redesign its homepage broadly again.
- API Studio is independent tenth product at `https://apistudio.digdevbox.com`.
- bot.abacus.ai remains the color/font coordination reference (calm surfaces, restrained violet/blue/teal, readable contrast), not a copy-and-paste theme.
- Ten products share method, not a universal skin. DigImg Tier A/owner-gated; Forge Notes editorial; StreamPlay/IP Locator selective; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- Low-sample analytics monitor-only; Relay #221 and naming #219 restrictions unchanged.

---

## AUTHORITATIVE LIVE STATE — 2026-11-30 20:30 Asia/Taipei

| Workstream | Verified state | Next action |
|---|---|---|
| Main | HEAD `ea207eb`; CI #46415411025 PASS; Verify #46415410992 PASS (19/19); `coderkit` Pages deployment #141843060943 PASS | Post-deploy crawl/smoke #46416073469 was still awaiting exact deployment marker; don't claim it ran |
| API Studio Environment | #351 merged `7b17f76`; feature Verify 36/36; independent Production smoke #46411611373 PASS (4/4) | Baseline accepted |
| API Studio Settings/Privacy | #353 merged `ea207eb`; feature Verify 36/36, 58 output-contract checks, both Previews; production smoke #46416073732 PASS (4/4) | Baseline accepted; #340 remains open for other site surfaces |
| API Studio Pages | Exact merged Production browser run #46416073732 tested `apistudio.digdevbox.com`, seven public routes, privacy, noindex workspace and desktop/mobile homepage | Production verified |
| API Studio Guide 03 | PR #355 open, reproducible script/assertion tutorial | Review PM support matrix examples and exact-head checks |
| StreamPlay consent | Issue #39; PR #40, head `c15ff33`; Verify #46417224411 PASS; 44px mobile consent and Privacy choices controls; Cloudflare Preview still building | Inspect preview/screenshots; merge only after terminal success |
| IP Locator consent | Issue #29 opened for same 44px touch-target problem | Implement after StreamPlay release, preserving safe page-only analytics |
| Portfolio UX #340 | Main #350 and API Studio #351/#353 complete; read-only scan identified DigTTSReader, ImageForge, Geek Typing and Draw settings; StreamPlay/IP Locator/DigImg privacy consent | Disposition per investment tier; no universal skin |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; no bypass |
| Relay safety #221 | Owner-gated; Main stays local mode | No account/security/capacity changes without separate evidence/authorization |
| Naming #219 | Not legally cleared; CNIPA UNKNOWN | No availability claim |

### Portfolio priorities
- Main: task-led hero, five categories, featured API Studio, API Debugger one-request path, full catalogue; keep curated category leaders and no duplicate Popular grid.
- API Studio: independent tenth product at `apistudio.digdevbox.com`; request workflow, response diagnosis, environments, history/import/export, honest local/Relay boundaries and concise guides.
- Forge Notes original editorial; StreamPlay/IP Locator selective; DigImg Tier A with owner gate; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- Every site retains its own color/type/layout and interaction design. Share QA/method, not the same component skin.

### Measurement and automation
- Product Execution and Weekday UX QA are the only two enabled automations; latest Product Execution generic failure/no deliverable, latest Weekday QA only ETA #250. Weekly SEO Growth Review absent/UNKNOWN.
- GSC/GA4/AdSense low-sample reporting remains monitor-only; technical crawls and production smoke are release QA.

---
## AUTHORITATIVE LIVE STATE — 2026-11-30 20:22 Asia/Tokyo

| Workstream | Verified state | Next action |
|---|---|---|
| DigDevBox Main | `main` SHA `ea207eb`; merge CI #46415411025 PASS 28/28; Verify #46415410992 PASS 19/19 | Preserve accepted home; fix only reproduced tool/discovery defects |
| API Studio Settings / Privacy | PR #353 merged; feature CI 28/28, Verify 36/36 + 58 output checks, both previews pass, four viewports reviewed | [Production smoke #46416073732](https://github.com/yqh-core/dev-tools/actions/runs/46416073732) PASS 4/4 on exact SHA; [#340 CLOSED](https://github.com/yqh-core/dev-tools/issues/340) |
| API Studio Environment | PR #351 merged; independent Production smoke #46411611373 PASS 4/4 | Production baseline |
| API Studio P2 #303 | OPEN | Guide 03 scripts/assertions tutorial PR #355 is current code WIP; await exact gates |
| Ten-product UX method | v1.5, Abacus.AI Bot visual coordination reference, separate product art direction | Reuse research/content/accessibility/release method |
| DigImg | Tier A; Windows Runner security audit A–D owner-gated | No bypass |
| Relay safety #221 | Owner/account gated | No Main mode, Worker binding, secrets, WAF, spend or capacity change |
| Naming #219 | CNIPA UNKNOWN; not legal clearance | No availability claims |
| Strategy PR #27 | OPEN; gate blocked by confirmed C01 and UNKNOWN rulings | Preserve fail-closed review; do not bypass |

### Portfolio
- Main retains task-led hero, five task groups, API Studio flagship, API Debugger one-request path, search and full `/tools`.
- API Studio is the independent tenth product at `https://apistudio.digdevbox.com`.
- DigImg Tier A/owner-gated; Forge Notes editorial support; StreamPlay/IP Locator selective; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- bot.abacus.ai is the agreed palette/font coordination reference (calm surfaces, restrained violet/blue/teal, readable contrast); preserve per-product identities.

### Automation / measurement
- Product Execution and Weekday UX QA are the two enabled tasks observed; latest outputs generic failure/no deliverable and partial Main ETA #250 review. Weekly SEO Growth Review absent/UNKNOWN.
- GSC/GA4/AdSense low sample remains monitor-only. Technical crawls/builds/Production checks are QA.

---
---
---
---
---

---

## AUTHORITATIVE LIVE STATE — 2026-11-30 (supersedes earlier state rows)

| Workstream | Current state | Next proof/action |
|---|---|---|
| Main | HEAD `2793762`; exact Production smoke #46389184783 success; CI #46388600527 and Verify #46388600452 success | Issue #338 closed; no broad homepage redesign |
| API Studio #347 | Copy body/headers merged `117eb`; 35/35 browser Verify + CI passed | Exact production smoke not yet proven; #46389182262 was skipped by API-source classifier |
| App-shell indexing #342 | Merged `7c2c55b`; app shell noindex/sitemap contract and legacy audit scope fixed | Main Production smoke for `279` confirms latest release |
| Production smoke checkout #349 | Merged `2793762`; check out classified deployable SHA | Main exact smoke passed on `279` |
| Main privacy acceptance #350 | OPEN; head `5029da4`; Verify #46392704371 success; CI #46392704335 in progress | Review four-width prompt/dialog visuals and finish CI, then merge |
| API Studio Manage UX #351 | OPEN; head `b742a21`; CI #46393292782, Verify #46393292870 and `apistudio` Preview in progress | Verify mobile environment bar leaves tree rows inside sidebar; then merge and exact custom-host smoke |
| Handoff/method #352 | OPEN; branch refreshed with current exact states; previous CI/Verify passed before latest docs update | Rerun latest exact-head checks, then merge |
| Issue #340 | OPEN | Close only after both #350 and #351 plus API Studio Production smoke pass |

### Production evidence
- Main `279`: #46389184783 SUCCESS; exact live build SHA + H1 + canonical/robots/sitemap/routes/social cards and 390/1440 visual proof. Artifact #15362736464.
- API Studio `117eb`: exact Verify 35/35 and CI green; Production still not proven because later API Studio job #46389182262 skipped when no API product source changed.
- The next API Studio source merge (#351) must trigger exact Pages build and custom-host smoke. A green Preview alone is not Production.

### Automation and analytics
- Two live automations only. Product Execution generic failure/no result; Weekday UX QA only covered Main ETA #250; Weekly SEO Growth Review absent.
- GSC/GA4/AdSense low sample monitor-only; technical route/deploy checks remain release gates.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30

| Workstream | State | Required proof |
|---|---|---|
| Main `main` | `279376286f4ba3b471f5048bda90412df500e3fd`; Main verify passed after PR #349; latest product source target `7c2c55b` | Post-deploy smoke #46388535376 still running; latest source not Production-verified yet |
| Last Main Production baseline | `ebba379`; exact build marker, H1, canonical/routes/social cards and visual #15360937394 passed; #338 closed | Preserve proof; don't reopen without regression |
| API Studio Copy body/headers | PR #347 merged at `117eb8c2`; Verify 35/35 and CI passed | Exact standalone API Studio Production smoke #46387500136 still running; don't claim production yet |
| App-shell indexing | PR #342 merged at `7c2c55b`; CI/Verify and Preview passed | Main smoke #46388535376 is current delivery gate |
| Deploy checkout fix | PR #349 merged at `2793762`; CI/Verify/Preview passed | Main follow-on exact smoke validates docs-only trigger fix |
| Main privacy settings | PR #350 open, head `4fc2d18`; Verify passed, CI active E2E | Finish CI, inspect 320/360/390/1440 dialog screenshots and merge on current base |
| API Studio environment entry | PR #351 open, head `8b07ef4`; CI/Verify running | Confirm 44px control, focus ring, panel visibility, four viewport geometry and standalone Pages Preview |
| Issue #340 | OPEN | Close only when Main + API Studio settings audits pass |
| Ten-site UX | #325 active, method/matrix maintained | Continue in portfolio matrix order, keep individual art direction |

### Recent merged work
- #346 `ebba379`: shared deploy-input classifier, locale restoration, true 10-second poll.
- #347 `117eb8c`: response body and response headers copy; full-source semantics; 35/35 Chromium Verify and CI green.
- #342 `7c2c55b`: app shell noindex/sitemap exclusion; legacy archive excluded from current redirect audit; CI/Verify/Preview green.
- #349 `2793762`: production smoke checks out classifier-selected deploy SHA; protects docs-only workflow triggers.

### Current release gate details
- Main `ebba379` exact production smoke #46386442540 passed. Main homepage title is `Tools for real developer tasks.`; current screenshot #15360937394 shows 390/1440 geometry, inline consent card, 44px Accept/Reject with no overlap. #338 closed.
- Main product source commit `7c2c55b` run #46388535376 active; Main CI #46388034531 success and Verify #46388034537 success.
- API Studio feature source commit `117eb` production smoke #46387500136 active; exact Pages check `8b410e2a-1421-4b20-9ee7-fc6568fa893a` active. A later API smoke for #342 had production job skipped, not proof for #347.
- PR #350 and #351 exact runs/heads and acceptance are recorded in DEVELOPER_HANDOFF authoritative block.

### Automation truth
- Two enabled tasks only: Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` generic failure/no deliverable; Weekday UX QA `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered ETA #250 only. Weekly SEO Growth Review absent.
- Low-sample GSC/GA4/AdSense monitor-only; technical crawl and release smoke remain engineering gates.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (live reconciliation after Main `97fa9bb`)

| Workstream | Live state | Required next proof |
|---|---|---|
| Main `main` | HEAD `97fa9bba205385d7d0fd90cc1b0d0786106df5b6`; homepage H1 source updated | Exact Coderkit deployment marker + H1 + post-deploy visual/smoke; Issue #338 remains open |
| Main Production baseline | Latest fully recorded product-code verification `8ac81527a9de87f6de8d5e4c87ce3604445019c8` | Do not promote the newer source SHA to Production-verified until rerun passes |
| PR #346 | OPEN; head `7a97b533839b8bfc34345a5c0b308c57bc152fcb` | Exact CI/Verify; shared classifier, valid saved locale and true 10s polling; then exact Main smoke |
| PR #342 | OPEN; head `1016fd37c860e5ddb63af5e70a307902978a33de`; latest Coderkit Preview check failed | Diagnose preview build, rerun exact Preview; keep app-shell noindex/sitemap contract |
| API Studio PR #347 | OPEN; head `d6ae834912f125fe0128812429a9b4af63852bcc` | Exact Verify [#46384972933] and CI [#46384972936] were in progress at handoff; inspect screenshots/tests; merge only green |
| API Studio Production | Last recorded exact custom-host smoke #46350825292, 4/4, before PR #347 | After merge: exact API Studio Pages deployment + custom-host smoke at exact merge SHA |
| Ten-product UX method | #325 active; shared method and matrix exist | Continue one site/product task at a time; preserve individual art direction and investment holds |

### Current sequence (supersedes historical next-priority rows below)
1. Complete API Studio PR #347 verification and delivery.
2. Complete Main release/locale/classifier PR #346 and rerun exact Production smoke; resolve #338 only with the build marker and H1 proven.
3. Repair PR #342 Preview build failure and only then decide merge.
4. Continue Issue #340 consent/settings usability on Main and standalone API Studio; keep privacy choices non-blocking and accessible.
5. Continue #325 ten-product UX/content program using the method and matrix; do not reopen broad Main homepage redesign or breach HOLD/FROZEN gates.

### Current factual blockers and automation state
- Issue #345 traced the failed post-deploy smoke: 90 polls completed in ~37 seconds because the 10-second sleep was removed; the message claimed 15 minutes but did not wait 15 minutes. PR #346 adds an injected-sleep contract.
- Issue #338 remains open: the new Main H1 is in source, but earlier live screenshot and smoke markers were inconsistent. A green build or H1 alone is insufficient; require the exact deployed build marker and actual rendered H1.
- Two live automations only: Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` generic failure/no deliverable; Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` only reviewed Main ETA #250. Weekly SEO Growth Review absent from the live inventory.
- Low-sample GSC/GA4/AdSense monitor-only; technical crawl remains a release gate, not a growth claim.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (after UX method PR #326)

**Main repository HEAD:** `7c03653556d1d4c4a036256b9eb4ea90ad192709` (CI-only detector follow-up). **Production product-code SHA:** `8ac81527a9de87f6de8d5e4c87ce3604445019c8`.

| Item | State |
|---|---|
| Legacy mixed-content PR #324 | MERGED; 163 pages; archive-wide guard retained |
| Main merge CI/Verify | #46356217656 SUCCESS / #46356217647 SUCCESS |
| Main Production post-deploy smoke | #46356523042 SUCCESS; homepage 390/1440 visuals passed |
| Nine-site Production technical crawl | #46356523036 SUCCESS; 9/9 and aggregate quality gate passed |
| Ten-product UX method | #325 active; #326 MERGED at `03e7dd5`; method and matrix in Main |
| API Studio smoke detector | #328 MERGED at `ef6b8ba`; #327 CLOSED; docs-only smoke correctly skipped in #46357796782 |
| Theme path follow-up | #330 MERGED at `7c03653`; #329 CLOSED; CI/Verify passed; exact merge-SHA API Studio detector SUCCESS with product smoke skipped |
| Main homepage hero copy | #332 OPEN; propose narrow bilingual H1 only |
| API Studio mobile empty state | #331 OPEN; fix clipped Collection helper text on 320/390px |
| Design-system control PR #27 | OPEN; audit gate fails on pre-existing historical docs A0/A4/A5/P0; no bypass |

### Next execution order
1. Finish merge-SHA Main CI/Verify and post-deploy confirmation for #330.
2. Implement #332 as the next Main product-code WIP: only bilingual H1, preserve metadata/layout/search/demo/five groups/catalogue.
3. Implement #331 after Main copy release as API Studio's next separate WIP.
4. Keep #195/#259 open until CORS provenance and CSP runtime consumer mapping are proven; no blind header edits.

### Method / product boundaries
Use `DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md` and `DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md`. Share method, not visual skin. Main five groups and full directory remain. API Studio stays independent. DigImg #41 remains Windows Runner security gated; StreamPlay/IP Locator selective; Forge Notes support; ImageForge/Draw and DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.

### Measurement / automation
Low-sample GSC/GA4/AdSense monitor-only. Two existing automations remain enabled with unchanged IDs/schedules/timezone; prompts reference #325. Product Execution last run failed/no deliverable; UX QA last run covered older ETA #250 only. Weekly SEO task absent; do not recreate.

---
# DigDevBox execution control board

## AUTHORITATIVE LIVE STATUS — after PR #322 (2026-11-30)

**Main / Production-verified code SHA:** `951790f0b12089bd65b10f2ff0f286177aed45f8`.

| Release gate | Result |
|---|---|
| PR #322 / Issue #321 | MERGED / CLOSED — Relay-origin error context, retry semantics and Guide 01 |
| Main generic CI [#46350435910](https://github.com/yqh-core/dev-tools/actions/runs/46350435910) | SUCCESS — 188/188 targeted Chromium E2E; lint, Relay/DO checks, Worker bundle, unit tests, typecheck and build |
| Main Verify [#46350435890](https://github.com/yqh-core/dev-tools/actions/runs/46350435890) | SUCCESS — Main typecheck/build, standalone API Studio build, 33/33 API Studio browser checks |
| API Studio custom-host Production smoke [#46350825292](https://github.com/yqh-core/dev-tools/actions/runs/46350825292) | SUCCESS — exact SHA; `apistudio.digdevbox.com`; 4/4 production browser checks |
| Main Post-deploy + production visual [#46350825163](https://github.com/yqh-core/dev-tools/actions/runs/46350825163) | SUCCESS — live smoke and 390px/1440px geometry/screenshots |
| Nine-site production technical crawl [#46350825207](https://github.com/yqh-core/dev-tools/actions/runs/46350825207) | SUCCESS — 9/9 site jobs and aggregate quality gate |
| Cloudflare Pages `coderkit` | SUCCESS — exact Main SHA |
| Cloudflare Pages `apistudio` | Exact-SHA deployment, 4/4 production smoke, and duplicate same-SHA check-run `141625603320` all SUCCESS. Duplicate check completed 04:16:01 UTC; no source SHA change. |

### Delivered
- API Studio Issue #321 / [PR #322](https://github.com/yqh-core/dev-tools/pull/322): transient in-memory classification for network, Relay HTTP and unreadable response failures; local validation separated from Relay errors; upstream status remains a normal response; manual retry only; no history/backup persistence change.
- Feature head CI/Verify passed; product browser acceptance 33/33. Main merge SHA CI passed 188/188 E2E; Main Verify passed 33/33 API Studio product browser checks.
- API Studio production artifact [#15346510670](https://github.com/yqh-core/dev-tools/actions/runs/46350825292/artifacts/15346510670); Main visual artifact [#15346480806](https://github.com/yqh-core/dev-tools/actions/runs/46350825163/artifacts/15346480806).
- Main production geometry: 390px and 1440px both have no horizontal overflow; primary CTA is 44px; privacy/consent panel does not obstruct first-task content.
- Nine-site crawl artifact set [#46350825207](https://github.com/yqh-core/dev-tools/actions/runs/46350825207) archived for all sites. This is technical release QA only, not a growth result.

### Next priorities — one active WIP at a time
1. Main hardening issue [#195](https://github.com/yqh-core/dev-tools/issues/195): first trace wildcard CORS origin and CSP consumers at URL/resource level; verify safe handling of the three noindex legacy pages' HTTP polyfill dependencies. Evidence first; no blind header/Cloudflare change.
2. Keep accessibility findings in [#259](https://github.com/yqh-core/dev-tools/issues/259) linked for a single coordinated pass; do not create parallel Main implementation branches.
3. [#221](https://github.com/yqh-core/dev-tools/issues/221) remains owner-gated; Main `coderkit` stays local Relay mode.
4. API Studio #303 remains P2/P3 roadmap; next implementation requires a reproducible user task and current-state verification.

### Portfolio guardrails
- Main broad homepage redesign remains closed; preserve task-first hero, five categories, API Studio flagship route and complete catalogue.
- Preserve distinct art direction for the ten products.
- DigImg #41 owner-side Windows Runner security block; ImageForge/Draw/TTS Reader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes editorial support.
- GSC/AdSense low samples stay monitor-only. Scheduled automation results remain as documented; do not infer successful recurring reports where none were delivered.

---

## Historical snapshot — pre PR #322 (2026-11-30)



## Historical live-status snapshot — before PR #322 (2026-11-30)

**Main / Production-verified code SHA:** `bf4102e8657c31e87827c93c6266088a88df0b6d`.

| Release gate | Result |
|---|---|
| Main generic CI [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339) | SUCCESS |
| Main Verify [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370) | SUCCESS |
| API Studio custom-host Production smoke [#46347176944](https://github.com/yqh-core/dev-tools/actions/runs/46347176944) | SUCCESS · 4/4 browser checks |
| Main Post-deploy / responsive visual [#46347176933](https://github.com/yqh-core/dev-tools/actions/runs/46347176933) | SUCCESS · 390px / 1440px |
| Nine-site production crawl and aggregate quality gate [#46347487817](https://github.com/yqh-core/dev-tools/actions/runs/46347487817) | SUCCESS · 9/9 site jobs |

### Delivered
- API Studio #315/#316: keyboard/ARIA navigation for Collection/Folder/Request tree, merged and Production verified.
- API Studio #318/#319: searchable response-body inspection, post-redaction display-only filtering, counts/no-match/clear, full-body UTF-8 size label, resets on response/request changes, merged and Production verified at `bf4102e8657c31e87827c93c6266088a88df0b6d`.
- Main #257 consent/privacy layout and #258 task-led homepage walkthrough are already merged; do not restart broad homepage redesign.

### Next priorities
1. Merge durable handoff PR #320 after its exact-head generic CI E2E completes; Verify already passed. Stale PR #317 has been closed as superseded.
2. API Studio #303 P2/P3: response/error comprehension, recoverable failure states, retry semantics and concise professional task tutorials.
3. #221 Relay account spend/capacity/cross-path/multi-IP/lease/rollback acceptance remains separately owner-gated. Do not switch Main `coderkit` to shared limiter before those gates pass.
4. Select the next ACTIVE site one at a time; preserve ten distinct visual identities.

### Portfolio operating guardrails
- DigImg #41 owner-side Windows Runner security block; ImageForge/Draw/TTS Reader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes editorial support.
- Low-sample GSC/AdSense monitor-only. Nine-site crawl is a technical release gate and has passed for this baseline.
- Product Execution automation latest run generic failure/no deliverable; UX QA covered Main ETA #250 only; Weekly SEO Growth Review absent from live inventory/unknown. No manual reruns or schedule changes.

---
## Historical control-board snapshots

Older dated snapshots below are retained for chronology; current status and priorities are authoritative above.

## Historical snapshot — 2026-11-30 pre PR #316 merge

**Main SHA:** `748316475dfd1debef05a29cc6dcda3c002209d8` (docs-only PR #310; deployed site-code baseline remains `67e5f1f6321dba8028b603005ec4d63b13f12f84`)  
**Feature:** [API Studio request-history JSON redaction PR #307](https://github.com/yqh-core/dev-tools/pull/307) — MERGED. [Issue #306](https://github.com/yqh-core/dev-tools/issues/306) CLOSED.  
**Dated implementation and visual review:** [2026-11-30 API Studio request-history privacy delivery](../ops/engineering-sessions/2026-11-30-api-studio-request-history-privacy-delivery.md).

### Exact evidence
- Feature head `d71c8689e342976c55466f1a95def1f192fbdb62`: generic CI [#46288434705](https://github.com/yqh-core/dev-tools/actions/runs/46288434705) SUCCESS — 130 test files / 1,496 unit tests and 188 Chromium E2E; lint, Relay/DO lint and bundle, typecheck and build passed.
- Dedicated API Studio Verify/Build [#46288434714](https://github.com/yqh-core/dev-tools/actions/runs/46288434714) SUCCESS — 58 output-contract checks, standalone build and 28 Chromium E2E; 47 visual screenshots reviewed at desktop, mobile and narrow workbench sizes.
- Both CoderKit and API Studio feature-head Cloudflare Preview checks succeeded.
- Merge-SHA Verify/Build [#46289266633](https://github.com/yqh-core/dev-tools/actions/runs/46289266633) SUCCESS — 19/19 steps.
- Merge-SHA general CI [#46289266596](https://github.com/yqh-core/dev-tools/actions/runs/46289266596): **SUCCESS, 27/27 steps**; merge-SHA Verify/Build [#46289266633](https://github.com/yqh-core/dev-tools/actions/runs/46289266633): **SUCCESS, 19/19 steps**.
- Main post-deploy production checks for #312 are now terminal-success: Smoke [#46331466276](https://github.com/yqh-core/dev-tools/actions/runs/46331466276) production-smoke 5/5 and homepage visual 12/12; SEO Production Crawl [#46331115642](https://github.com/yqh-core/dev-tools/actions/runs/46331115642) all nine crawls plus quality gate 6/6. Old runs #46328613386/#46328613589 failed before route assertions on stale check-name matching and are superseded.

### Latest follow-up PRs (2026-11-30)

- [PR #309](https://github.com/yqh-core/dev-tools/pull/309): Main sidebar brand header SVG uses the tested violet semantic palette; **MERGED** at `bf7a17ad3381fac2db8d94cf552bc8a23acfd16a`. CI #46290255294 SUCCESS (27/27), Verify #46290255298 SUCCESS (19/19), both project Pages Preview checks SUCCESS. Merge-SHA CI/Verify are in progress.
- [PR #310](https://github.com/yqh-core/dev-tools/pull/310): **MERGED** at `748316475dfd1debef05a29cc6dcda3c002209d8`; exact-head CI #46334196844 SUCCESS (27/27), Verify #46334196790 SUCCESS (19/19), both CoderKit and API Studio Pages Preview checks SUCCESS. It synchronizes the live handoff, execution control board, roadmap and engineering-session log.
- [PR #312](https://github.com/yqh-core/dev-tools/pull/312): **MERGED** at Main `820b7e6c`; exact-head CI #46330061176 SUCCESS (27/27), Verify #46330061182 SUCCESS (19/19). Fixes both Main production gates and the two stale Percentage Calculator markers.
- [PR #313](https://github.com/yqh-core/dev-tools/pull/313) MERGED at product-code SHA `67e5f1f6`; CI #46331331698 SUCCESS (27/27), Verify #46331331771 SUCCESS (19/19). Actual custom-host production smoke [#46332596012](https://github.com/yqh-core/dev-tools/actions/runs/46332596012) SUCCESS (15/15); 4 Playwright production tests passed, including seven public routes, robots/sitemap, privacy wording, workspace noindex, no auto-send and 1440/390/320px screenshots. Artifact #15338439181 reviewed; Issue #308 CLOSED.

### Product and design decisions
- Request-history redaction is snapshot-only. Outbound payload remains unchanged. The valid-JSON field-name heuristic is not comprehensive secret detection; localStorage remains unencrypted. See Guide 04 and the implementation log.
- Main homepage screenshots were reviewed at 1440×900 desktop, 390×844 mobile, and 1440×900 dark mode. Preserve the current task-first hero, local sample, primary API Studio CTA, five task groups and full tool catalogue; no duplicate Popular grid or broad redesign.
- Abacus Bot contributes a task → interface → work → result → next-action narrative pattern, not copied brand assets/colors. The existing Main and API Studio visual identities remain distinct. Video stays a second-stage deliverable after the real task and privacy boundary are stable.
- API Studio remains the independent tenth product. Main `coderkit` Relay remains local mode; shared Relay gates stay tracked in #221.

The following roadmap section and older snapshots remain the long-term sequencing record; the current evidence above supersedes only the corresponding statuses.

## 2026-11-30 long-term execution roadmap and featured-tool decision

The current 90-day portfolio plan is [`strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md`](DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md); detailed API Studio execution is [Issue #303](https://github.com/yqh-core/dev-tools/issues/303), and scheduled-run evidence is [the 2026-11-30 automation audit](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md).

**Main homepage decision (source-verified in `src/pages/Home.page.vue`):** preserve the existing five groups—API, JSON, JWT, Conversion and Network. API Studio is the API flagship; API Debugger remains quick one-off. The JSON/JWT/Regex demos execute local sample functions; the JWT sample explicitly says signature not verified. `/tools` retains the full directory. Do not add another Popular grid or broad homepage redesign; select recommendations by task utility, reliability, demo clarity, responsiveness, privacy boundary and maintainability—not unverified popularity metrics.

**Automation result correction:** Product Execution's last run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with generic error/no deliverable. Weekday UX QA's last completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250, not API Studio. Weekly SEO Growth Review is absent from the current live task list (existence/state UNKNOWN); its 2026-11-23 historical run failed without SEO output. Existing automation prompts were refreshed on 2026-11-30; IDs, enabled states, schedules and America/Chicago timezone were preserved. Do not treat these historical runs as current QA.

**API Studio:** Production host `apistudio.digdevbox.com` is live; shared DO Relay is on `apistudio` only. Issue #221 was reopened 2026-11-30 because account spend/capacity, same-real-IP cross-path, bounded multi-IP and deployed lease/expiry evidence remained incomplete. Main `coderkit` stays local mode. The new competitor-informed 90-day plan is documented in #303 and `docs/api-studio/COMPETITOR_REVIEW_2026-11-30.md`.

Governance repo entrypoints still contain stale API Studio/automation statements. Do not directly push around audit-gate C18/#25; the product repo records and issue #13 comments are the safe current correction until a normal governance PR is possible.

---


**Snapshot date:** 2026-11-30  
**Repository:** `yqh-core/dev-tools`  
**Main SHA reviewed:** `b540ebbfb7368026a50e3d4cceb8a57d87b4d4cd`

This is a decision and sequencing board, not a claim that every workstream is green. It records the strongest state supported by current mainline files and GitHub evidence as of 2026-11-30. Owner-side Windows Runner and Cloudflare account evidence remain externally controlled; re-read the linked issues before any host or Production action.

## 1. Portfolio intent and non-negotiable direction

DigDevBox should be a portfolio of useful, reliable, task-focused developer tools. The main CoderKit site is the discovery/acquisition surface. API Studio is the tenth independent product surface, not just another main-site landing page.

The owner-confirmed API Studio identity is **API Studio — by DigDevBox**, hosted at **https://apistudio.digdevbox.com**. It uses the existing DigDevBox domain zone; a separately registered domain is not required and must not be revived as a launch gate. The product retains its own homepage, `/app/` workspace, `/docs/`, dedicated build output and independent Pages Production project. See [#212](https://github.com/yqh-core/dev-tools/issues/212) and [#214](https://github.com/yqh-core/dev-tools/issues/214).

API Studio's product promise is a short, useful personal workflow:

`create/import request → send → inspect response → assert → save in collection → reuse safely`

Keep that core useful without an account. Preserve browser-local data ownership and export/migration controls. Do not imitate the entire Postman/Hoppscotch/Bruno feature set or introduce accounts, telemetry, hosted secrets, team sync or paid gates before their security, user demand and operating costs are real. The current competitor review in `docs/api-studio/COMPETITOR_REVIEW_2026-11-28.md` supports this boundary.

## 2. Current verified state

| Workstream | State at this snapshot | What is proven | What is not proven / next closure condition |
|---|---|---|---|
| API Studio independent host — [#214](https://github.com/yqh-core/dev-tools/issues/214) | **Production deployed; issue remains open** | Pages project `apistudio`, custom domain active, successful production deployment, seven public routes and workspace route return 200, canonical/robots/sitemap checks, 1440×900 and 390×844 browser acceptance, public HTTPS relay and private-loopback rejection. Legacy main-site route remains 200. | Complete post-launch follow-up; keep old route until migration/rollback policy is explicitly accepted. The latest #221 comment supersedes the earlier #214 note that the product relay was still in local mode. |
| Shared Relay limiter on API Studio — [#221](https://github.com/yqh-core/dev-tools/issues/221) | **Enabled on independent `apistudio` project; partial production proof** | SQLite-backed Durable Object deployed; Pages binding and HMAC secret configured; `API_RELAY_RATE_LIMIT_MODE=shared`; burst, 429/Retry-After, restart-persistent counter and fail-closed negative control measured. Zone WAF rule also observed enforcing edge throttling. | Direct second-network/two-isolate proof, realistic multi-IP test, deployed-production four-lease/20-second expiry assertions, and account spend/alert/storage/CPU limits remain open. The repository unit suite already has explicit four-lease, 20-second expiry and concurrent-serialization tests; those do not substitute for the deployed Worker checks. WAF rule is keyed by IP **and colo**, so it is an edge burst layer, not the globally shared per-IP counter. |
| Main CoderKit Relay — [#221](https://github.com/yqh-core/dev-tools/issues/221) | **Hold in local mode for now** | The independent API Studio project uses shared mode. Main `coderkit` was intentionally not changed. | Do not flip main globally until spend controls, multi-isolate/multi-IP evidence, traffic-impact review and a rollback/canary plan are documented. A shared IP key may make users' requests across the two products consume one combined quota; decide whether that is intended before binding the main project. |
| Product-name/trademark screen — [#219](https://github.com/yqh-core/dev-tools/issues/219) | **Preliminary screen recorded; no legal clearance** | Dated USPTO/WIPO/EUIPO wordmark searches reported no exact `API STUDIO` matches in the searched fields; IBM's official product material uses “IBM API Studio”; IBM also has a live adjacent `IBM API CONNECT` registration in software-related classes. | CNIPA is **UNKNOWN**; design/near-similar and common-law searches are incomplete; qualified trademark counsel has not cleared the name. Keep the approved identity for now, lead with DigDevBox, and never say “cleared” or “available.” |
| User-controlled backup/migration — [#220](https://github.com/yqh-core/dev-tools/issues/220) | **Closed / implemented** | Versioned, user-controlled export/import and cross-origin migration work is recorded in the issue and merged history. | Do not force redirect or remove the fallback until migration/rollback acceptance is confirmed in #214. |
| Safe OpenAPI refresh — [#280](https://github.com/yqh-core/dev-tools/issues/280) | **Closed / implemented** | Local source association, preview/conflict handling, keep-current default, explicit apply and cancel invariance; browser acceptance covers no accidental Send side effect. | Treat future enhancements as new scoped decisions; do not reopen this to pursue broad bidirectional spec parity. |
| Collection-run inspection — [#222](https://github.com/yqh-core/dev-tools/issues/222) | **Closed / implemented** | Live progress, cancellation and structured results were already specified and subsequently closed. | Regressions belong in targeted tests, not a duplicate implementation track. |

### API Studio release evidence details

See [the production evidence record](../ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) and the exact comments:
- [#214 production-host evidence](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464)
- [#221 shared limiter evidence](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7256712661)
- [#221 WAF/capacity addendum](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7257455711)
- [#219 trademark screen](https://github.com/yqh-core/dev-tools/issues/219#issuecomment-7256893732)

## 3. Priority order — current WIP, blockers and next action

### P0 — DigImg PR #41: owner-side Windows Runner security gate

DigImg is ACTIVE · Tier A and remains the first product reliability WIP. [DigImg PR #41](https://github.com/yqh-core/digimg/pull/41) is OPEN / DRAFT, exact head `4b68d21259fa60b4ccd2390afdecdcd0083acdf7`, six files changed, and must stay Draft until full repository and browser acceptance pass.

Evidence at this checkpoint:
- The 2026-11-28/29 branch comparison recorded 14 commits ahead / 3 behind current DigImg `main` (`2cb0721d61451e9509dcba1a511e3f109da6cea8`). PR #41's branch still predates PR #43's `digimg-ci` runner routing.
- Exact-head CI [#45720486018](https://github.com/yqh-core/digimg/actions/runs/45720486018) ended before any step: `steps=[]`, `runner_id=0`, no runner name/log. This is NOT a product test failure or pass.
- Main CI [#45778357216](https://github.com/yqh-core/digimg/actions/runs/45778357216) completed all 14 named steps SUCCESS on main SHA `2cb0721d61451e9509dcba1a511e3f109da6cea8`. This proves that main run executed; it does not prove the persistent Runner is safely isolated or that PR #41 passed.
- Exact PR head Preview check [#139579130319](https://github.com/yqh-core/digimg/runs/139579130319) succeeded. Preview is not real-browser, mobile-download, production or Network/privacy acceptance.
- Isolated exact-source ZIP contract tests were 6/6 PASS; browser resolver tests 7/7 PASS; synthetic ZIP serializer checks passed CRC/`unzip -t`/Python `zipfile`. These are focused harnesses, not clean-checkout `npm ci`, full `npm test`, typecheck/build, actual browser download, mobile or egress acceptance.

**Blocking security condition (owner-side; do not bypass):** the 2026-11-26 host audit attributes unresolved items A–D to the Windows deployment report: (A) Runner sharing the daily Administrator identity; (B) that profile has a GitHub CLI OAuth credential with `repo`/`workflow` scopes; (C) temporary OAuth/registration/device-code files were moved to recoverable Recycle Bin rather than permanently removed; (D) the proposed Windows service conversion instructions require correction. These local host facts are owner-reported, not independently queryable from GitHub.

Before any PR #41 branch update, rebase, push or workflow dispatch, the owner must complete the audit's controlled steps: isolate the Runner under a dedicated standard `ghrunner` identity; ensure no personal browser/email/GitHub CLI/cloud credentials are available to that identity; revoke the daily profile's GitHub CLI OAuth token and clean only the identified temporary credential files; remove/reconfigure the repository Runner using a fresh GitHub-generated removal/configuration flow and service mode; ensure proxy port 7897 readiness; verify the GitHub Runner is Idle and Windows service `StartName` is `ghrunner`. Never request or store passwords/tokens in chat or GitHub. See [dated security audit](https://github.com/yqh-core/digdevbox-design-system/blob/main/ops/automation-runs/2026-11-26-digimg-windows-runner-security-audit.md).

Only after owner evidence closes A–D: do a real full-worktree merge/rebase of current main into PR #41 (no Contents API file overwrite), inspect all conflicts and changed files, then run clean `npm ci`, full `npm test`, typecheck, privacy/consent checks, build, `npm run verify`, actual browser ZIP download/extraction/CRC/payload checks, duplicate-click/failure retry/per-file fallback, mobile download and production Network egress. Keep PR Draft until those gates are exact-head verified.

**Single next action:** owner completes and evidences Windows Runner security items A–D. Until then, do not push/rebase PR #41 or execute PR-controlled code on that persistent host. Safe read-only investigation and work in other repositories may continue.

### P0 — API Studio Relay: keep the main CoderKit project in local mode

Independent API Studio Pages project `apistudio` uses shared Durable Object enforcement; main Pages project `coderkit` remains in `local` mode. Do not change it until actual account usage/spend/alerts/quotas are captured, same-real-IP cross-execution-path continuity is proven, a separately bounded multi-IP/second-network test is measured, deployed Worker four-lease/20-second expiry is verified, and cross-product quota semantics plus rollback are agreed. The WAF is `ip.src + cf.colo.id`; its 429 responses are not proof of the DO's HMAC-derived per-IP counter.

Cloudflare Workers Free's included Durable Objects quota makes capacity a first-class gate: one admitted relay request uses acquire+release (two DO calls); 30 admitted requests/minute continuously from one IP is approximately 86,400 calls/day before denied attempts, alarms and other workloads. This is a stress envelope, not observed usage. No multi-IP load test before account usage/spend controls are known. Full scope and official pricing links are in [Relay security runbook](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) and [Issue #221](https://github.com/yqh-core/dev-tools/issues/221).

### P0 — governance audit gate: resolve C18, then fix queue amplification

- [Governance issue #26](https://github.com/yqh-core/digdevbox-design-system/issues/26) owns C18 / BASE-01 evidence recovery/reconstruction and independent adjudication. The historical scripts are not in the reviewed GitHub tree, run artifacts or Library search result; owner-side backup recovery is still unknown. The historical consumer gate is pinned to `digttsreader@58a0023b0830c5525b1771cdef72831dbf436930` (`scripts/check-dd-tokens.mjs` blob `1dadf9de8cf4476fc0e5e21dc6a6bdc3d0dcc05b`). A full-source baseline must explicitly use valid `--src` and `--dest`; do not confuse this gate with `audit-selfcheck --enforce` or upstream `sync-design-tokens.mjs`.
- [Governance issue #25](https://github.com/yqh-core/digdevbox-design-system/issues/25) separately owns audit-gate trigger/concurrency remediation. A read-only query on 2026-11-30 returned 218 queued runs repo-wide; governance PR #24 still had 10 queued runs across five SHAs. This is a dated queue snapshot, not proof of recovery.
- The workflow currently triggers for all branch pushes and all PRs, with no concurrency group; four real jobs share the same self-hosted Windows/X64/`design-system-ci` labels. Preserve all jobs, C18, confirmed ledger, `unknownDisposition=block`, three-ring proof and release dependency. No mass-cancel, threshold relaxation, forced FALSE_POSITIVE or billing/runner change.
- Main audit-gate run #2630 had three preliminary jobs PASS, `enforce-gate` exit 1 for one confirmed C18 blocker, and `release` SKIPPED. The PR #24 dual-tree evidence says it did not introduce that baseline finding; it does not make mainline enforcement green.

**Sequence:** first resolve/reconstruct and independently adjudicate C18; then make the isolated scheduler PR for main-only push + pull_request checks + per-PR stale-run concurrency, retaining main history. Queue improvement alone does not resolve C18.

### P0 — design-token governance and zero-step diagnostics remain read-only

- [Governance issue #11](https://github.com/yqh-core/digdevbox-design-system/issues/11): main `dd-tokens.css` v1.1 vs control source v1.2 remains documented, but D-11 A-stage approval is still pending. Do NOT run `sync-design-tokens.mjs --apply`, manually copy tokens, change target mappings or overwrite site-specific shell CSS. Safe mass-sync is NOT APPROVED.
- [Governance issue #12](https://github.com/yqh-core/digdevbox-design-system/issues/12): zero-step failures must be diagnosed per repository and exact run. No blind reruns, empty commits, runner-label changes, added runners or paid compute. Owner-side usage/billing evidence remains necessary; do not infer one global cause.

### P1 — product and portfolio work

- API Studio is the tenth independent product, `API Studio — by DigDevBox`, at `https://apistudio.digdevbox.com`; the old route remains a fallback. Guide 04 now documents manual old-origin export → independent-origin restore. PR #301's exact-head CI/Verify/Preview passed and merged, but the independent Production copy of the updated guide is UNKNOWN because post-merge/Pages Production evidence was not returned.
- DigDevBox Main remains the main discovery/acquisition surface: keep quick API Debugger, a clear API Studio CTA and full tool directory. Promote only a small number of mature/high-utility tools using task reliability and truthful demos; preserve each brand's design language.
- StreamPlay/IP Locator maintain/selective growth; Forge Notes supports content/discovery; ImageForge and DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN. Do not add feature scope to held/frozen products.
- Keep GSC/AdSense monitor-only while samples are too small; reopen only on concrete technical, policy or decision-driving evidence.

## 4. CI, workflow, PR and release-state integrity

### Product repository (`yqh-core/dev-tools`)

- Current main SHA reviewed for this board: `d5f8497a0f9e0c468ea26503d8d4d821c5bd9f84`.
- [PR #298](https://github.com/yqh-core/dev-tools/pull/298) merged at `073c4861b9e5421f5c7e0c4362572f3bd28be976`; exact-head CI #46280707624 and Verify #46280707617 SUCCESS.
- [PR #299](https://github.com/yqh-core/dev-tools/pull/299) merged at `b3dc9627508d59a7b7ba4e7f696f28c12e3c6d93`; exact-head CI #46283062452 and Verify #46283062441 SUCCESS.
- [PR #301](https://github.com/yqh-core/dev-tools/pull/301) merged at `d5f8497a0f9e0c468ea26503d8d4d821c5bd9f84`; exact-head CI #46283785032 (27 steps) and API Studio Verify #46283784988 (19 steps) SUCCESS; Cloudflare branch Preview succeeded for exact head `901e7eb9`. Issue #300 CLOSED. The merge SHA returned no post-merge workflow/status and the independent `apistudio` Production host could not be verified; post-merge/Production status is UNKNOWN, not PASS.
- #214 was already closed by the owner before PR #301; it was not reopened. A handoff comment points to the new manual migration guide. #219 and #221 remain OPEN for legal and Relay acceptance.

### Governance repository (`yqh-core/digdevbox-design-system`)

- Governance PR #24 (`Docs/api studio release evidence 20261129`) remains OPEN; exact current branch head from its PR record is `d337bc56027531cce5ed9f9eb7571d49f48aacd8`; its branch still had 10 queued audit-gate runs in the latest inspected snapshot.
- Read-only queued-run count: 218 (2026-11-30 snapshot). This is not a successful audit run and does not establish scheduler recovery.
- Governance #25 = queue/concurrency remediation; #26 = C18 historical evidence recovery/reconstruction and independent adjudication. Both OPEN.
- Governance #13 has a top-of-issue superseding owner decision for API Studio's independent tenth-product status and existing-zone subdomain; historical later paragraphs are retained for history only.

### General release discipline

Product CI/Verify, governance `audit-gate`, Cloudflare branch Preview, Pages production deploy, browser task acceptance and post-merge runs are different evidence classes. A zero-step failure is UNKNOWN; a Preview is not Production; a merged PR is not automatically Production Verified. Keep every status tied to exact commit/run/deployment IDs.

## 5. Status vocabulary

Use these terms consistently:
- **Source-verified:** repository code/config/test exists at the named SHA.
- **CI-verified:** exact-head checks completed with terminal success.
- **Preview-verified:** exact branch Preview deployment succeeded; this is not Production.
- **Production-verified:** exact Production project/config and live HTTP/browser checks were measured.
- **Externally UNKNOWN:** account/register/traffic condition could not be inspected or proven.
- **Decision pending:** an owner/operator must decide after evidence is presented.

Do not mark an issue complete because a PR merged if its production or owner-side acceptance criteria remain open.


## TERMINAL FOLLOW-UP — 2026-11-30 23:19 Asia/Tokyo

This follow-up supersedes the pending states recorded at the earlier audit snapshot:

- **Merged Main commit `13536d0` CI:** [#46445785582](https://github.com/yqh-core/dev-tools/actions/runs/46445785582) COMPLETED SUCCESS.
- **Merged Main commit Verify:** [#46445785482](https://github.com/yqh-core/dev-tools/actions/runs/46445785482) COMPLETED SUCCESS.
- **Main Production smoke:** [#46446667540](https://github.com/yqh-core/dev-tools/actions/runs/46446667540) COMPLETED SUCCESS on exact SHA `13536d063f0f762d0539b1cbe63d59d2c0510e89`. Logs confirm exact Cloudflare Pages identity, homepage H1, canonical host, robots.txt, sitemap, legacy noindex, selected tool/guide routes, Googlebot/browser metadata parity and six social-card responses.
- **API Studio Production smoke:** [#46446667611](https://github.com/yqh-core/dev-tools/actions/runs/46446667611) COMPLETED SUCCESS on the same exact SHA. Logs confirm the custom production host homepage, privacy route and `/app/` noindex workspace; Playwright production assertions include seven canonical public routes, workspace exclusion from sitemap, empty-on-open/no-auto-send behavior and a 320px workspace viewport.
- **Nine-target production crawl:** [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609) COMPLETED SUCCESS; duplicate/recheck [#46447883707](https://github.com/yqh-core/dev-tools/actions/runs/46447883707) COMPLETED SUCCESS. This covers Main plus eight configured satellite targets; it is not product usage/indexing/revenue evidence and does not include API Studio's independent host.
- **Documentation PR #359 checks:** [CI #46447078483](https://github.com/yqh-core/dev-tools/actions/runs/46447078483) COMPLETED SUCCESS; [Verify #46447078499](https://github.com/yqh-core/dev-tools/actions/runs/46447078499) COMPLETED SUCCESS. The docs branch is green and ready to merge.
- **Lineage fix PR #360:** open as [#360](https://github.com/yqh-core/dev-tools/pull/360), branch `fix/proven-live-marker-lineage-20261130`. Its latest CI/Verify for head `14e75ee` were still running at this snapshot with no failures observed. It now adds the three smoke-helper/control files to the explicit non-deployable set, plus an ancestry + exact Pages-check fallback for later live markers. Do not mark #356 fixed until #360 checks, merge, and a real post-merge production smoke prove the docs/control-only case.

The PR #358 workspace semantic repair is therefore production-accepted. Main/API Studio release acceptance and the nine-target technical crawl are complete for SHA `13536d0`; no claim is made here about GSC traffic, AdSense revenue or all ten products being visually redesigned.


## FINAL ACCEPTANCE UPDATE — 2026-12-01 02:22 Asia/Tokyo

This block supersedes earlier pending/in-progress snapshots for Main `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`.

### API Studio P2 shipped and Production-accepted

- [PR #366](https://github.com/yqh-core/dev-tools/pull/366) merged as `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`; [Issue #363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED.
- Exact pre-merge head `7d5a4450b8b6a21f227af634ac566ed2b372c66c`: CI #46467062155 and Verify #46467062181 SUCCESS; both Cloudflare Pages Previews SUCCESS; independent-site Chromium E2E 37/37.
- Main merge-SHA Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; Main CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; coderkit and apistudio Pages checks SUCCESS.
- Exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) SUCCESS on `https://apistudio.digdevbox.com`: exact Pages deployment wait, homepage/title marker, privacy limits, workspace noindex, and 5/5 Chromium Production tests. Coverage: seven public canonical routes + sitemap exclusion, privacy/history redaction limits, empty/no-auto-send/320px workspace, desktop/mobile product homepage, scripts/assertions guide. Screenshot/trace artifact `15402991339`.
- Shipped UI: local request-readiness diagnostics (blank URL, unresolved variables, incomplete/invalid auth, auth-field collision); request-row badge; unique affected-request counts on folders/root including collapsed descendants; selected request uses live draft/current environment while others use saved tree state; accessible, non-color-only labels.
- Safety: diagnostic return contains only reason codes + missing variable names. The resolved payload is a function-local temporary and is not returned, rendered, persisted, logged or transmitted. Rendering/focus/navigation do not send, execute scripts, write storage or call `/api/apiproxy`. Existing Send fail-closed behavior is unchanged.

### Main Production + nine-site release QA

- Main Post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS: exact deployment identity, legacy noindex, homepage title/H1/canonical, host redirects, tools/guides/product links, robots/sitemap, browser/Googlebot metadata and six 1200×630 social cards.
- Live homepage visual job [142029736810](https://github.com/yqh-core/dev-tools/actions/runs/46469661014/job/142029736810) SUCCESS, 8/8 Chromium checks and real 390px + 1440px screenshots/geometry (locales, consent behavior, first fold, violet palette in light/dark).
- Nine-site technical matrix [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) SUCCESS: Main, DigImg, Geek Typing, Forge Notes, Fangdai, TTS Reader, ImageForge, StreamPlay and IP Locator all SUCCESS; exact deployment wait and final production quality gate SUCCESS.
- This is technical release QA, not GSC indexing, organic traffic, revenue or AdSense evidence.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) remains CLOSED. [Issue #361](https://github.com/yqh-core/dev-tools/issues/361) remains CLOSED NOT PLANNED: only one same-SHA event actually ran the nine-site matrix; ten later events skipped matrix/gate. No dedupe code is justified.

### Automation retrospective / next scheduled runs

Live inventory at the last check still held exactly two enabled schedules. No manual reruns, schedule/timezone changes or automation-ID changes were made.
- Weekday Product UX QA (`6b07931b2678819186ee54e818945c69`) latest completed result `e7fcdae2-5814-8323-8697-d84c8e89ed33` only covered Main ETA Calculator #250 (historical 1,416 unit + 167 Chromium E2E; Verify 19/19). It found the consent overlap tracked in #257; it did not cover API Studio/all ten sites. Next scheduled slot snapshot: **2026-12-01 06:00 Asia/Tokyo**.
- API Studio Product Execution (`6b07931a698c8191a5a948c912d627ba`) latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable. Next scheduled slot snapshot: **2026-12-01 23:00 Asia/Tokyo**.
- Weekly SEO Growth Review is absent from live inventory; do not recreate. Low-sample GSC/GA4/AdSense remains monitor-only. Full run IDs/attribution caveats stay in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`.

### Owner gates / portfolio rules

- API Studio Relay capacity, account usage/cost ceilings, same-real-IP continuity, bounded multi-IP test, lease expiry, cross-product quota and rollback/canary remain owner-gated under [Issue #221](https://github.com/yqh-core/dev-tools/issues/221). No load tests, IP spoofing, billing/account/Cloudflare/secrets changes.
- DigImg Windows Runner security audit A–D under PR #41 remains owner-gated; no rebase/push/dispatch.
- Design-system [PR #28](https://github.com/yqh-core/digdevbox-design-system/pull/28) remains fail-closed with one matched historic confirmed C18 and eight UNKNOWN candidates; no bypass/policy relaxation.
- API Studio naming/trademark/CNIPA #219 remains UNKNOWN; no legal-clearance claim.
- Preserve ten distinct brand/art directions, roadmap tiers and HOLD/FROZEN boundaries. Main five task groups, API Studio flagship, API Debugger quick path and full `/tools` catalogue remain. Do not claim all ten sites are redesigned.

### Next execution order

1. Finish [PR #368](https://github.com/yqh-core/dev-tools/pull/368), the current docs-only sync, only after its own exact-head CI/Verify and required Preview checks are terminal-success. PR #365 is closed as superseded and is not a merge target.
2. Continue the next bounded Main task: source-map CSP/CORS and accessibility findings under #195/#259 before any header or policy change. The wildcard ACAO source remains unresolved; no Cloudflare/header mutation by assumption.
3. Keep one active product-code WIP at a time. Do not reopen accepted work without reproduced regression evidence.


## Latest Main header/accessibility source-map finding — 2026-12-01

- Read-only source audit: `public/_headers` has no ACAO entry; `functions/_middleware.ts` is only canonical-host redirect logic; `wrangler.toml` has no header configuration; inspected `functions/api/apiproxy.js` does not explicitly add ACAO.
- Cloudflare Pages officially documents wildcard ACAO as a default on static asset responses and documents that `_headers` does not affect Pages Function responses. This strongly likely explains the repeated static HTML wildcard in the crawl. Exact current Production response headers were not captured (container DNS resolution unavailable; web reader exposes page text but not headers), so record the live source classification as **likely Pages static-asset default, final per-resource confirmation pending**.
- Next: read-only final-header capture for HTML, JS/CSS, fonts/images and `/api/apiproxy`; inspect Cloudflare Response Header Transform Rules only if wildcard appears on Function responses or remains unexplained. Do not change policy now.
- The nine-site crawl accessibility findings were classified: main/heading/form/image-alt warnings map to legacy noindex pages or controls; do not reindex or retrofit those routes solely for the aggregate score.

References and exact boundaries are in [the Dec 1 execution record](../ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md), [#195](https://github.com/yqh-core/dev-tools/issues/195) and [#259](https://github.com/yqh-core/dev-tools/issues/259).

