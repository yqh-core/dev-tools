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

# CURRENT AUTHORITATIVE CLOSEOUT — 2026-12-03 (API Studio FROZEN)


## 2026-12-04 live production refresh — DigImg B.2 delivered; consent-history UX defect open

- **DigImg Production:** Batch A PR #46 merged at `96bba461e70097e7ea2905fe9e45c3950131f902`; Batch B PRs #48–#52 merged; Batch B.2 PR #54 merged at `3447ebabe8ea39c82fa70751af3d40d9597ad61c`. Issue [yqh-core/digimg#45](https://github.com/yqh-core/digimg/issues/45) records exact Production SHA verification, 48/48 browser acceptance and post-deploy smoke/SEO gates for B.2.
- **Latest DigImg Production code:** `2870dd431c6fa87c1782a13851ff595340153f1e`. Exact build identity / Production acceptance [#47398796036](https://github.com/yqh-core/digimg/actions/runs/47398796036) SUCCESS; Main CI [#47398796077](https://github.com/yqh-core/digimg/actions/runs/47398796077) SUCCESS. The first-use project-management disclosure is deployed.
- **New Production UX defect:** [DigImg #62](https://github.com/yqh-core/digimg/issues/62). Retained artifact [#15876381926](https://github.com/yqh-core/digimg/actions/runs/47398796036/artifacts/15876381926) shows the fixed consent panel covering lower task-history rows and partly obscuring “Re-select & restart”. This is a layout obstruction, not evidence that the recovery handler or task data is broken. Fix layout only; preserve analytics default-denied and equal Accept/Reject prominence. Required acceptance: consent visible/Accept/Reject at 390×844 and 1440×900, task-history/recovery visibility, keyboard/focus, touch/zoom and screen-reader semantics.
- **DigImg runner security:** self-hosted Windows compatibility remains separately gated pending dedicated standard-account isolation. No self-hosted jobs were dispatched; do not touch the persistent runner or represent A–D as closed. Production product delivery is complete for current batches; runner security is an independent infrastructure gate.
- **DigImg Pro:** the local strict sync contract exists, but Pages Functions, D1, Better Auth, verified-email flow, cross-device sync and checkout are not yet a Production service. No hosted sync or paid entitlement claim.
- **Forge Notes:** PR #40 merged as `2cf5eb8516c2153e3bafd5d5afe232f252e16785`; exact merge-SHA CI, Cloudflare Pages and post-deploy smoke passed.
- **API Studio:** FROZEN / independently Production-operated. Reopen only for critical security/availability incidents, reproducible release-blocking regressions or explicit owner instruction.
- **Next sequence:** fix DigImg #62 with one bounded layout + exact browser acceptance batch, using GitHub-hosted CI/Preview and no Windows Runner. After that, resume Main task-destination audit and select one reproduced gap. StreamPlay/IP Locator remain issue-led; Forge Notes editorial support; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Validation governance:** use deterministic synthetic fixtures and automated unit/integration/browser/accessibility/privacy/network checks. Screenshots are visual evidence, not behavioral proof. Price-option clicks are concept telemetry only, not willingness-to-pay or revenue.

This block supersedes older API Studio continuation instructions and roadmap snapshots below. Do not reopen API Studio feature work merely because an older section still lists it as the next product candidate.

## API Studio — final release accepted
- Product: **API Studio — by DigDevBox**, independent Production host: https://apistudio.digdevbox.com.
- Closeout PR [#415](https://github.com/yqh-core/dev-tools/pull/415) merged at `143b3ebe9f0c380bd4075c886169517bb6693bdc`.
- Exact candidate head: `1ecad7e1093f597a05f31b9c283c551a7eae3b78`.
- Candidate CI [#47128890220](https://github.com/yqh-core/dev-tools/actions/runs/47128890220): SUCCESS — 145 test files / 1,653 unit tests.
- Candidate Verify [#47128890206](https://github.com/yqh-core/dev-tools/actions/runs/47128890206): SUCCESS — Main E2E 201/201; API Studio E2E 44/44; API Studio build output contract 58/58.
- API Studio E2E includes the integrated environment → collection → diagnose → recover journey on desktop/mobile; Postman Environment import/conflict/safe-export on desktop/mobile; OpenAPI refresh value preservation and atomic cancellation; first request, History reopen without re-send, auth/privacy, response inspection and responsive acceptance.
- Post-merge Verify [#47130633848](https://github.com/yqh-core/dev-tools/actions/runs/47130633848): SUCCESS; independent API Studio validation 44/44.
- Exact merged-SHA Cloudflare Pages `apistudio` deployment succeeded. Production smoke [#47131200986](https://github.com/yqh-core/dev-tools/actions/runs/47131200986): SUCCESS — 8/8 production Chromium checks.
- Main post-deploy smoke [#47131200791](https://github.com/yqh-core/dev-tools/actions/runs/47131200791) and production crawl/quality audit [#47131200871](https://github.com/yqh-core/dev-tools/actions/runs/47131200871): SUCCESS.
- Delivered: scoped variable metadata and legacy migration; Environment → Collection → Global precedence with disabled shadowing; strict Postman Environment JSON preview/create/merge/replace; safe export and explicit full-secret confirmation; Backup v5 with v1–v4 restore; Guide 02 and support/handoff documentation.

## Freeze boundary
API Studio is **FROZEN / independently production-operated**. No planned feature work, protocol expansion, OAuth2, hosted Vault, team sync, cloud storage or CLI/CI runner work. Reopen only for critical security, production availability/incident, reproducible release-blocking regression, or explicit owner instruction. Normal platform maintenance continues.

Do not overclaim: Postman Environment scope only; Postman Collection `variable[]` and Global-scope files remain deferred. Browser localStorage is plaintext at rest; secret masking/redaction is not encryption or a hosted vault. Issue [#221](https://github.com/yqh-core/dev-tools/issues/221) still tracks Relay capacity / real-IP / multi-IP / lease / cost-quota / rollback owner evidence. Issue [#219](https://github.com/yqh-core/dev-tools/issues/219) still tracks trademark/counsel review; CNIPA remains UNKNOWN. Software CI does not resolve these external gates.

Durable closeout and portfolio handoff: [Issue #303](https://github.com/yqh-core/dev-tools/issues/303) and [Issue #325](https://github.com/yqh-core/dev-tools/issues/325).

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

## 2026-12-03 latest continuation — PR #413 E2E root-cause correction and CI scope optimization

**Main remains:** `1ad9ee464139874d3350e3611f90fb62795857b6`.  
**Active candidate:** [PR #413](https://github.com/yqh-core/dev-tools/pull/413), branch `feat/homepage-mobile-first-fold-disclosure`. Prior head `ee7550a444907c85bc4448abcdb7308201700cf8` is NOT accepted: CI passed, but Verify Main browser lane failed with 199 passed / 2 failed.

### Exact failure analysis
1. `home-task-discovery.e2e.spec.ts`: 390×844 compact preview summary ended at y=856.09, 12.1px below the viewport. The preview collapsed correctly; the preceding mobile hero spacing still pushed the teaser just below the fold.
2. `homepage-visual-baseline.e2e.spec.ts`: the light/dark palette test asserted `.hero-preview-link` was visible at every viewport. On compact screens it is correctly inside a closed native disclosure; the visual test must open the actual disclosure before testing the contained CTA colors.
3. 199 other E2E tests passed; Main typecheck/build passed; independent API Studio validation and both Pages previews passed on the prior SHA.

### Current candidate corrections
- Reuse `.hero-preview-topline` on the mobile `summary` so typography, alignment, status dot and spacing match the brand component.
- Reduce only narrow-screen vertical hero padding and the gap before the preview by a measured 14px. Keep the 44px summary hit area and desktop spacing unchanged.
- Update the palette test to open the collapsed preview before asserting internal CTA and theme colors; the first-fold baseline separately asserts the preview starts collapsed.
- Add exact, fail-closed Main-only path classification for `Home.page.vue` and the two Main homepage E2E specs. Unknown `src/pages/**`, `ApiStudio.page.vue`, shared components/runtime, renames and truncated changed-file lists still require API Studio validation. Do not allowlist the whole pages directory.

### CI efficiency learning
The previous PR #413 ran the API Studio lane because Main homepage files were unknown to the classifier. That lane passed but was unrelated. The exact-path classifier and regression tests are included in this remediation batch, so the new Verify should keep Main validation while safely skipping only this unrelated independent build. No test gate is removed; shared and unknown paths remain fail-closed.

### Release rule
Prior green CI, API Studio validation and Pages previews belong to `ee7550a`; they cannot be used to claim the corrected SHA is green. Require new exact-head CI, Verify Main E2E and both Pages checks. Merge only after terminal success, then verify Main Production visual/task discovery and deployed commit identity.

### Portfolio follow-through
1. After PR #413 is Production accepted, audit the five existing Main task destinations (API, JSON, JWT, Conversion, Network); preserve API Studio as the full workspace flagship and API Debugger as the one-request quick path.
2. Select the next Main tool by a reproduced user-task gap and deliver function, professional terminology, concise guide, examples and recovery together.
3. Reconcile Forge Notes #36 (reading-time/date metadata) and #37 (EN/ZH hero proposition) onto current Main in one content/editorial batch. Preserve its independent publication identity and PR #31 Draft/noindex.
4. Continue API Studio canonical-flow reliability audit; do not duplicate History, auth inheritance or local assertion re-evaluation already delivered.
5. Keep StreamPlay/IP Locator issue-led, DigImg owner-gated by Windows Runner A–D, Fangdai MAINTAIN-ONLY, ImageForge/Draw and DigTTSReader HOLD, Geek Typing FROZEN.

## CURRENT CONTINUATION — 2026-12-03 (Main 1ad9ee4; API Studio and HTTP diagnostics accepted; homepage mobile first-fold active)

**Main HEAD:** `1ad9ee464139874d3350e3611f90fb62795857b6`. **Active candidate:** `feat/homepage-mobile-first-fold-disclosure`.

### Verified Main release baseline
- Main CI #47042491328 and Verify #47042491339 passed.
- API Studio Production smoke #47042833587, post-deploy SEO smoke #47042833614 and production crawl #47042833654 passed; the independent Pages `apistudio` deployment check completed before smoke.
- Latest crawl: 260 unique URLs; SiteOne 9.0/10 (performance 10.0, SEO 9.7, security 8.5, accessibility 8.4, best practices 8.5), no 404 or redirect failures. Remaining H1 findings are on noindex API Studio/legacy routes; form-label findings are on legacy archives. Do not reuse stale broad-accessibility counts or optimize noindex archives without a real task.

### Delivered since the stale c731751 handoff
- **PR #409 — API Studio auth inheritance:** Collection → nearest Folder → Request inheritance, explicit override and No Auth, Postman v2.1 auth import/export, backup v4 with v1–v3 restore, shared readiness/Send/Runner resolver, fail-closed unsupported auth and redaction; independent host `https://apistudio.digdevbox.com`.
- **PR #410 / issue #393 — HTTP Status Checker:** ordered redirect hops, method and per-hop timing, explicit Edge check time, three-hop/SSRF/privacy limits; Production accepted.
- **PR #411 — Main homepage responsive correction:** 320/360px privacy toolbar labels and fit fixed; visual E2E passed 8/8.
- **PR #412 — API Studio response feedback:** All / Passed / Failed filters and local assertion re-evaluation against the last explicit Send; no HTTP/Relay call or arbitrary test-script replay; original elapsed time retained, in-memory-only response snapshot, redacted output; Production accepted on `1ad9ee4`.
- **PR #408 — SEO crawl artifact contract** fixed without relaxing the quality gate.
- **PR #406 — Actions:** nine workflows / 59 action references migrated to Node 24; application runtime remains Node 22.16.0 / pnpm 9.11.0.
- **PR #388 / #390 — Unit Converter** SI/IEC distinctions and localization accepted.
- **PR #407 — Crontab Generator** timezone-aware five-field workbench accepted.

### Active homepage work
Production Playwright artifact `production-homepage-visual-47039135519` measured:
- 320×740: hero 841px; demo y=577–944; CTA bottom 931; first featured card y=1419.
- 360×800: hero 737px; CTA bottom 827; first featured card y=1283.
- 390×844: hero 712px; CTA bottom 802; first featured card y=1238.
The mobile first screen is consumed by the entire live demo even though search, quick queries and the API Studio CTA already work. The active branch retains JSON/JWT/Regex behavior but places the demo behind a keyboard-operable native disclosure at 320–600px; desktop remains expanded. This is a candidate only until exact-head CI, Verify, both site Preview lanes and post-merge Production checks pass.

### Portfolio order — preserve earlier commitments
1. Finish the homepage slice and review the five existing task destinations (API, JSON, JWT, Conversion, Network); no duplicate Popular/Featured grid.
2. Complete selected Main tool vertical slices where a real task gap exists: correct behavior, trustworthy output, expert terminology, concise purpose/input/output/limits, practical steps, examples, error recovery, EN/ZH, keyboard/touch and Production acceptance. Percentage Calculator, Unit Converter, Crontab and HTTP Status Checker already received recent focused work; do not rebuild them.
3. Forge Notes: reconcile PR #36/#37 against live Main and intervening commits; recover the old empty-step Actions issue only on a refreshed branch. Keep #31 Draft/noindex.
4. StreamPlay and IP Locator: issue-led playback, parsing, network/data-quality and mobile fixes only.
5. DigImg: retain Windows Runner owner security gates A–D; no runner dispatch or trust-boundary changes without owner proof.
6. Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN. Ten product experiences are nine core products plus independent API Studio; scope is not proof that ten redesigns are complete.

### CI and delivery policy
- One coherent product-code WIP; batch related changes, freeze one final tree SHA and run one exact-head CI / Verify / required Preview set.
- Reuse Main checks only for a tree-identical merge; keep independent API Studio validation for shared/API Studio changes. Merge after required gates are terminal-success, then verify Production.
- PR checks may cancel stale heads. Do not add PR `queue:max`, raise workers, duplicate full dispatches or poll non-existent runs. The current evidence does not establish queue wait as the bottleneck; the runner's limited CPU makes indiscriminate browser parallelism risky.
- Issue #400's event-driven Cloudflare gate is phase-0 only. Do not replace the safe poller before a real provider event confirms App ID/name/branch/SHA and GitHub `check_run` recursion behavior.
- Automated tests are the release gate; screenshots/layout metrics are review artifacts, not requests for owner manual testing.

### Scheduled task attribution
Product Execution run `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was a source/competitor audit, not implementation. Weekday Product UX QA run `093bb19b-b5d8-8332-b2f7-e6c5401c8459` reviewed the then-failing auth candidate, not all ten products. Both schedules remained unchanged; verify fresh run IDs before attributing new outcomes.

### Reusable methodology
Identify the user's job → inspect live Production → compare mature competitors by workflow, not skin → record the task gap → deliver a vertical slice combining function, precise copy, concise tutorial, recovery and privacy/network boundaries → test desktop/mobile, keyboard/touch, localization and output correctness → merge by exact SHA → verify Production → record evidence and next friction. Share the method, not a universal design skin.

---

## HISTORICAL CHECKPOINT — 2026-12-02 full portfolio and CI reconciliation (superseded by current continuation above)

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

# CURRENT CONTINUATION — 2026-12-02 (Main 991d666; Crontab #407 shipped; crawl report fix PR #408)

**Repository:** `yqh-core/dev-tools` · **Main:** `991d66696ea635da7dea0f303ff4e9be4b7a35e2` · **Release:** [PR #407](https://github.com/yqh-core/dev-tools/pull/407) · **Next product:** [API Studio issue #303](https://github.com/yqh-core/dev-tools/issues/303)

## Confirmed release
- PR #407 merged 2026-12-02 from exact head `3cc1dcf85dfa59a948550ddce5f03fc9de93e115`. PR CI #46905208855 and Verify/build #46905208790 passed; exact-head CoderKit Preview passed.
- Merge-SHA CI #46907097242 and Verify #46907097241 passed; Cloudflare Pages checks for `coderkit` and `apistudio` passed.
- Postdeploy run #46907181566 passed. Production smoke verified the exact Main build, homepage routes/metadata and Crontab Generator route: HTTP 200, self-canonical, indexable, five-field Unix scope. Homepage visual smoke passed.
- Crontab Generator is shipped. Do not reopen absent a reproduced defect.

## SEO crawler — verified result and separate aggregator defect
- Main crawl in #46907181485 succeeded and uploaded artifact #15616544775. I downloaded and inspected the archive: `main.json` is at its root.
- Report: **260 URLs, all HTTP 200; zero 404s, redirects, HTTP errors or crawler transport errors**. robots.txt loaded successfully; required title, meta description and canonical checks are all OK. SiteOne raised only title/description length notices for some pages.
- The aggregation job failed with ENOENT because one matching artifact is extracted directly to the download path, while the gate expected an artifact-named subdirectory. This is a report-layout defect, not a failed crawl.
- PR #408 sets `merge-multiple: true` for collision-free slug-prefixed reports and reads `reports/<slug>.json`; it retains every quality assertion.

## API Studio remains the highest product priority
- The independent product remains at `https://apistudio.digdevbox.com`; Collection Run History Production acceptance #46881675429 passed 8/8 on desktop/mobile. Do not duplicate delivered History or response-inspector behavior.
- Product Execution automation run/result `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` completed today's source and competitor audit. Next P1 is #303 Collection / Folder / Request auth inheritance: a pure resolver, explicit No Auth break, legacy request-local migration, safe Postman import/export and backup migration, fail-closed unsupported imports, zero Relay calls during passive editing/readiness/history, and explicit Send/Run only.
- Keep API Studio's navy/mint workbench identity; use mature competitor task patterns, not wholesale visual or feature copying.

## CI and portfolio order
1. Complete PR #408 exact-head CI/Verify; merge only when terminal-success.
2. Build #303 as one complete product slice: source, schema migration, tests, UI, import/export, backup, Runner/Send consistency, concise help and methodology.
3. Keep #400 event-driven Pages orchestration deferred until an authorized Cloudflare owner configures Project updates and a real webhook payload proves immutable Production deployment/SHA identity. Retain the safe bounded poller in the meantime.
4. Continue improving all ten distinct product experiences (nine core sites plus API Studio); do not claim all ten have been redesigned. Each site keeps its own art direction, competitors, first-fold task message, tool layout, professional terminology, guides and responsive acceptance. Preserve existing HOLD/FROZEN/MAINTAIN-ONLY and account/runner owner gates.
5. Low-sample GSC/GA4/AdSense stays monitor-only; technical crawl is a regression gate, not a recurring analytics project.

## Automation reconciliation
- API Studio Product Execution: run and latest result both `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3`, completed; source/competitor audit only, no implementation/tests claimed.
- Weekday Product UX QA: latest completed run/result `60f06897-6cdc-832c-b16b-448ad7e1673f` is 2026-12-01 Unit Converter SI/IEC review only, not a ten-site sweep.
- Both tasks remain enabled; schedules and timezones were not changed.

---

# HISTORICAL CHECKPOINT — 2026-12-02 (Main abd8a098; API Studio History accepted; Crontab PR #407 active)

**Repository:** `yqh-core/dev-tools` · **Main:** `abd8a098c0f7dba67c96359a81ca33f129a68477` · **Current product PR:** [#407 — Crontab Generator](https://github.com/yqh-core/dev-tools/pull/407)

## Verified completed work

- PR #406 (59 Node 24-compatible Action references across nine workflow files) is merged. App Node remains 22.16.0 and pnpm 9.11.0.
- API Studio Collection Run History product PR #403 is merged at `2902372d4b9218a649e3f1dbc4378850e1d5c393`; production acceptance PR #405 is merged at `c5f98b149433c27820e3f8521e044a74a39ea86c`.
- API Studio custom-host smoke #46881675429 passed **8/8** across 1440px desktop and 390px mobile. It verified nested runs, PASS/FAIL/NOT SENT, deliberate repair/rerun, bounded local history persistence/reload/filter/delete/clear, no sensitive request/response content in stored records, and zero Relay calls from History-only actions. Do not reopen without a reproduced defect.
- Main merge SHA #406 `abd8a098`: Main CI #46888309680, Verify #46888309626 and API Studio Production smoke #46888394740 passed.

## Active product WIP — Crontab Generator #398 / PR #407

- One complete five-field Unix Cron workbench is assembled: expression validation, structured editor/presets, natural-language meaning, next-five runs, searchable IANA timezone, UTC comparison, DST/leap-day behavior, EN/ZH guidance, desktop/mobile E2E and Production route contract.
- The correct English title is `Crontab Generator — Unix Cron Schedule`; its machine title lock was updated to match. Standard five-field Unix is the only default dialect; Quartz/Spring, AWS EventBridge and GitHub Actions retain distinct semantics.
- Candidate history exposed two test-contract defects, not product-function failures: a stale keyword title lock (fixed), then a CI ownership assertion that contradicted the manual `workflow_dispatch` recovery build. The assertion was corrected to validate the sole manual-only build guard without removing any validation lane.
- The current live PR head is authoritative. Re-read it and its exact-head CI/Verify/Preview states before merge; never reuse results from older SHAs.

## Next product sequence

1. Finish PR #407's current exact-head CI, Verify and relevant Preview. Merge only on terminal success; then verify Main merge SHA, deployment and live Crontab route contract.
2. Resume API Studio #303's next proposed P1: collection/folder authentication inheritance. Source review found auth only on request nodes today; Postman/Bruno support parent auth with child overrides. The design and acceptance matrix are in the latest #303 comment. Do not begin a second product-code PR before #407 is accepted.
3. Issue #400 remains phase-0 only. Prove an actual Cloudflare Pages Production event payload and bind it to an immutable deployment/Main SHA before changing release orchestration. Keep the current safe poller meanwhile.
4. Continue the ten-product matrix by user-task value and investment tier. Main homepage already has five task groups, API Studio flagship, API Debugger quick one-request path, three local demos and the full `/tools` catalogue; do not create a duplicate Popular grid or reopen a broad redesign without a reproduced discovery issue.

## Operating rules

- One coherent product slice (implementation + unit/browser tests + copy + guide + method notes) → one frozen PR head → one exact CI/Verify/required Preview set.
- Fix a demonstrated failure once, batch closely related corrections, and do not repeatedly poll or rerun superseded SHAs.
- Preserve Main and independent API Studio validation ownership, stable required checks, fail-closed aggregation, privacy/security/accessibility coverage and Production acceptance.
- All ten products retain their own visual identity. Share competitor research, content and quality methods—not a universal skin.
- Low-sample SEO/GSC/GA4/AdSense remains monitor-only; technical route/privacy/release checks remain gates.
- Do not change Cloudflare account settings, DNS, secrets, Workers/Pages bindings, billing, WAF or production Relay configuration in this product slice. Do not invent traffic, revenue, users or usability-study claims.

# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

# CURRENT CONTINUATION — 2026-12-02 (Main 79715b7; API Studio #397 final consolidated candidate)

**Current Main HEAD:** `79715b7137d0db94542c02b79fc22424602ce4`.

## Confirmed release state

- Main PR #395 shipped the bounded HTTP Status Checker redirect trace and Edge check time; Main CI / Verify, Pages deployment and Production smoke passed. Route-specific redirect-trace EN/ZH Production contract remains a follow-up.
- PR #396 merged at Main `79715b7`. Exact-head CI #46812355950 and Verify #46812355961 passed. It supplies the standalone API Studio environment → scoped variables → nested Collection → Runner → PASS / FAIL / NOT SENT → recovery integrated E2E; test-only, not a runtime release.
- API Studio PR #385 response inspector remains Production-accepted at `2853fadc`: Body / Headers / Tests, accessible navigation, MIME-aware JSON and safe text rendering.

## Active candidate — Collection Run History (#397 / PR #403)

- PR: https://github.com/yqh-core/dev-tools/pull/403
- Branch: `feat/api-studio-local-collection-run-history`; final consolidated candidate will be one commit ahead of Main, zero behind, with the same 13-file product/test/docs diff. Resolve the exact final SHA from the live PR metadata; earlier branch SHAs are historical only.
- Previous candidate `1ee9f1e9614e4351836e8d2a0b0b7c4c5c7a0584`: CI #46828293551 SUCCESS and both Cloudflare Previews SUCCESS; Verify #46828293533 API Studio lane FAILED at `toBeInViewport` (viewport ratio 0) for desktop/mobile. Main validation was still in progress at the last observation. Do not reuse those results for the consolidated SHA.
- Final helper removes the fixed `.api-editor` assumption. From the history summary it walks live ancestors, collects elements only when computed `overflow-y` is auto/scroll/overlay and measured vertical range is positive, scrolls all qualifying ancestors inner-to-outer, includes the document scroller where needed, and verifies measured offsets, viewport intersection and center hit-test before a real bounded click. It runs before initial open and after reload.
- No `force: true`, DOM-side click, blanket timeout increase, removed assertions, weakened lint or privacy change. History persistence/redaction/zero-Relay/delete-clear/quota checks remain.
- The consolidated SHA has not yet received its exact-head CI / Verify / applicable Preview set. Do not merge or claim Production acceptance until all required checks are terminal-success; then verify merge-SHA and the API Studio Production task flow.

## Product and privacy contract

- Versioned browser-local Collection Run History: 25 runs / 30 days, 100 summaries per run, 512 KiB serialized envelope.
- Allow-listed metadata and sanitized labels only; never persist URLs/query values, headers, request/response bodies, response headers, scripts, data-file values, environment values or raw errors. localStorage is not encrypted, synchronized or a secret vault.
- History inspection/filter/export/delete is read-only with zero Relay calls. Only explicit Run starts network requests. Storage quota failure must keep the current live result visible.

## CI / execution method

- Keep independent Main and API Studio validation lanes, fail-closed `build` aggregation, stable required check identities, and all privacy/security/accessibility/browser coverage.
- Diagnose failed browser cases from one job log and one relevant trace. Verify real scroll ancestors using computed overflow AND measured range; a CSS class or declaration alone is not proof. Scroll the nested chain, then verify offsets, viewport intersection and center hit-test before pointer interaction.
- Current evidence favors candidate fragmentation/redundant starts, not proven hosted-runner saturation: serial 847 vs parallel 686 runner-seconds, critical path ~725s vs ~396s, zero observed queue wait in both one-off samples. Measure queue, runner, artifact and Pages times separately.
- One complete code/tests/copy/docs batch → one frozen PR SHA → one CI / Verify / required Preview set. Do not close/reopen PRs merely to retrigger events, micro-commit during heavy workflows, or busy-poll.
- #400 remains phase-0 only: prove a real Cloudflare App 85455 `Cloudflare Pages: coderkit` `check_run.completed` for `main` with event payload `head_sha`; retain the existing safe poller until actual delivery is proven.
- #404 tracks Node 24-compatible Actions major versions across nine workflows, sequenced as one workflow-only batch after #403.

## Ordered product work

1. Finish PR #403 exact-head validation; merge only when CI / Verify / applicable Preview are terminal-success, then verify merge-SHA and API Studio Production task flow.
2. #400 no-side-effect Cloudflare event proof; event-driven production join only after real event delivery and ordering/idempotency are proven.
3. #404 Node 24 action migration as one workflow-only PR after #403; preserve `.nvmrc` Node 22.16, pnpm 9.11, validation graph, check identities, artifacts and release gates.
4. Main Crontab Generator #398: strict five-field Unix default; explicit dialect boundary; next-five schedule preview with IANA timezone and DST; concise professional EN/ZH instructions.
5. Forge Notes #36/#37 fresh-Main consolidated content batch; #31 remains draft/noindex.
6. Continue selective work across ten product experiences according to the matrix.

## Homepage and ten-product principles

- Main homepage's API / JSON / JWT / Conversion / Network task groups, API Studio flagship, API Debugger quick request path and full `/tools` catalogue are already implemented. Do not add a duplicate grid or fabricated counters.
- Ten products = nine core sites plus independent API Studio. Preserve each product's own visual identity, audience, palette, type and design system; share research, copy, accessibility, functional and release methods, not a universal skin.
- Assess each tool/site against commercial competitors on first-screen hierarchy, functional completeness, workflow clarity, professional terminology, instructions, mobile accessibility and overall visual coherence.
- DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai/Mortgage Calc maintain-only; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN. Low-sample GSC / GA4 / AdSense is monitor-only; technical production and privacy acceptance remain gates.

## Scheduled-task reconciliation

- API Studio Product Execution ID 6b07931a698c8191a5a948c912d627ba, enabled daily, America/Chicago. Last completed run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 (Dec 1) reviewed an earlier #385 candidate; it is not today's #397 result.
- Weekday Product UX QA ID 6b07931b2678819186ee54e818945c69, enabled weekdays, America/Chicago. Last completed run 60f06897-6cdc-832c-b16b-448ad7e1673f (Dec 1) was a Unit Converter-only review, not a ten-site audit.
- The last-run IDs match their latest-result IDs. Schedules, enabled states, task IDs and timezones remain unchanged. An attempted automation prompt update returned Action not found; saved prompts were not modified. Weekly SEO automation presence remains UNKNOWN.

## Read next

1. AGENTS.md
2. strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md
3. strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md
4. strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md
5. strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md
6. strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md
7. strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md
8. DEVELOPER_HANDOFF.md

---

## Previous continuation (2026-12-02 — PR #392 merged; CI topology measured; product queue refreshed)

- **Current Main HEAD:** `9e323f58036c6d139a433bee4097262533f15ef3`.
- **Unit Converter:** PR #388 / #390 shipped. Main Production run [#46780828643](https://github.com/yqh-core/dev-tools/actions/runs/46780828643) passed the no-cache route/content contract and EN/ZH browser journey at 320 / 360 / 390 / 1440.
- **API Studio:** PR #385 remains Production-accepted at `2853fadc`; response Body / Headers / Tests, accessible tabs, MIME-aware JSON display, safe text rendering and local response navigation are shipped.
- **CI benchmark:** [PR #392](https://github.com/yqh-core/dev-tools/pull/392) merged at `9e323f5`. Exact head `47ba849`: CI, both Verify lanes, aggregate and both Pages Previews passed. Main retained 23 E2E entries and 11 diagnostic artifact groups; API Studio build/E2E stayed independent. The Production detector now skips PR / failed Verify events before allocating a runner, while preserving successful Main push and manual dispatch.
- **Measured sample:** 686 runner-seconds / 396s CI-Verify path, versus historical PR #388 serial sample 847 runner-seconds / ~725s. Directional reduction ~19% runner time / ~45% critical path; queue wait was 0s in both samples. One sample per topology, not p50/p95. Do not busy-poll.
- **Merge-SHA state:** exact-tree Main CI/Verify reuse succeeded without repeating product lanes. The workflow-only merge's post-deploy wait/smoke and API Studio Pages merge check were in progress at the last checkpoint; PR #392 itself does not claim a new application release.
- **API Studio next:** Issue #303 joins environment/base URL setup → nested ordered requests → Runner → FAIL / NOT SENT explanation → manual repair and deliberate rerun. Existing subflows are shipped; the joined path is an acceptance gap, not a reproduced bug. Preserve local-first, explicit-run-only traffic, redaction and Relay owner gates.
- **Next Main tool:** Issue #393 adds a single-URL HTTP Status Checker redirect trace and honest edge-hop timing. Preserve three followed redirects, per-hop SSRF, HEAD-first / GET-only-on-transport-failure, no cookies, Set-Cookie omission and 60-header cap. No bulk scans/monitoring.
- **Homepage:** retain API / JSON / JWT / Conversion / Network, API Studio flagship, API Debugger quick path and /tools. No duplicate grids or invented counters.
- **Ten products:** nine core sites plus API Studio, each with its own art direction. DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Automation:** Product Execution run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` is an old PR #385 review; UX QA run `60f06897-6cdc-832c-b16b-448ad7e1673f` found the Unit Converter copy issue subsequently closed by #46780828643. Both schedules remain enabled and unchanged; neither narrow run was a ten-site audit.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only. Technical crawl remains a release gate.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current Main, active PR and blockers.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — tiers, distinct visual systems and next actions.
3. [Engineering efficiency method](strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md) — batch delivery, layered validation and benchmark rules (v1.8).
4. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — ten-site homepage/tool/guide standard (v1.19).
5. [API Studio competitor UX review](strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md) — Abacus.AI, JetBrains, Primer, Postman and Bruno.
6. [Long-term execution roadmap](strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md) — current sequence after #390 and the measured CI experiment.
7. [CI architecture benchmark Issue #386](https://github.com/yqh-core/dev-tools/issues/386) — separate evidence-led workflow experiment.
8. [Unit Converter PR #388](https://github.com/yqh-core/dev-tools/pull/388) and [Production guard PR #390](https://github.com/yqh-core/dev-tools/pull/390) — shipped change and route-specific acceptance.
9. [API Studio roadmap Issue #303](https://github.com/yqh-core/dev-tools/issues/303) — follow-on product backlog.
10. [Current delivery and efficiency session](ops/engineering-sessions/2026-12-02-production-route-and-ci-efficiency-handoff.md) — exact merge, checks, production uncertainty and next sequence.
11. [Latest CI audit](ops/engineering-sessions/2026-12-01-github-actions-efficiency-audit.md) — trigger, cancellation, duration and cache evidence.
12. [API Studio product README](product-api-studio/README.md) — production routes, local-first model and release gates.
13. [Relay security gate](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) and [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) — owner-only production evidence.

## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.


# CURRENT CONTINUATION — 2026-12-03 (supersedes prior snapshots above)

**Main HEAD:** `0b348f855efd40b5ed4ddbaf06663835cdbc08ca` (PR #408 merged).  
**Active API Studio product candidate:** [PR #409](https://github.com/yqh-core/dev-tools/pull/409), branch `feat/api-studio-auth-inheritance`. At the snapshot before this handoff sync, its head was `9fc80b0ad7c21def583404e910d3ded5cf02687f`, 14 commits ahead / zero behind Main, 23 changed files.

## Current release evidence

- Main CI [#46929905833](https://github.com/yqh-core/dev-tools/actions/runs/46929905833) and Verify [#46929905876](https://github.com/yqh-core/dev-tools/actions/runs/46929905876): SUCCESS on the exact Main SHA above.
- API Studio post-deploy smoke [#46932643970](https://github.com/yqh-core/dev-tools/actions/runs/46932643970), Main post-deploy SEO smoke [#46932643958](https://github.com/yqh-core/dev-tools/actions/runs/46932643958), and technical crawl + quality aggregation [#46932643981](https://github.com/yqh-core/dev-tools/actions/runs/46932643981): SUCCESS on that Main release.
- PR #409 has successful Cloudflare CoderKit and API Studio Preview checks. The exact candidate still has zero GitHub Actions CI/Verify runs and zero Actions status contexts; tests added to the branch have **not** been executed. A close/reopen attempt did not produce a run. Do not merge or describe the feature as shipped until exact-head CI + Verify and applicable Previews pass, followed by the independent `https://apistudio.digdevbox.com` Production smoke.
- The current candidate commit messages contain no GitHub skip-check instruction. The Main `.github/workflows/ci.yml` and `verify.yml` both declare `pull_request`. The cause of missing runs is not established; do not label it a product-code failure or assume repository-wide Actions outage.

## API Studio competitor position and product direction

- **Postman v12:** visible Inherited auth selector, Edit in Parent, inherited Collection/Folder auth, generated-auth placement inspection; generated auth headers/query parameters are not saved as ordinary request values. Official reference: https://learning.postman.com/latest-v-12/docs/use/send-requests/authorization/specifying-authorization-details
- **Bruno v4.4.0 (2026-11-24):** improved nested-folder auth inheritance and No Auth; Collection auth in OpenAPI import/sync; preserves existing values during OpenAPI sync; 1Password secret manager and clearer sensitive-field warnings; more robust collection Runner. Official changelog: https://www.usebruno.com/changelog
- **Hoppscotch release page:** v2026.11.0 (2026-11-23) distinguishes personal from shared workspaces and adds export/migration capabilities. Use this as a later collaboration/portability benchmark, not a reason to make login/team sync a prerequisite: https://hoppscotch.com/releases
- **API Studio's adopted P1:** Collection → nearest Folder → Request override, explicit No Auth break, visible effective source, explicit parent editing/override, consistent Send/Runner resolution, Postman v2.1 import/export, backup v4 and v1-v3 restore, fail-closed unsupported auth, secret redaction and no inherited credential persistence. Supported auth remains No Auth/Bearer/Basic/API Key (header/query); no OAuth or Vault parity is claimed.
- Existing product foundation includes the independent product host, request editor/sender, Body/Headers/Tests response inspection, collections/folders, environments/scoped variables, the documented `pm.*` scripting subset, ordered Collection Runner, request and Collection Run History, Postman/OpenAPI import, conflict-aware local OpenAPI refresh and portable backup/restore. Verify parity from the support matrix before changing scope; do not clone competitor feature counts.
- Priority after #409: exact-head validation and Production acceptance first; then task-based reliability improvements (OpenAPI refresh edge cases, auth diagnostics and recovery, runner result navigation and script/test feedback). OAuth2/PKCE and managed secret integration need a separately reviewed credential lifecycle. GraphQL/gRPC/WebSocket/MQTT, cloud/team sync and hosted vault remain demand/security/cost gated.

## Ten-product execution order

1. API Studio core workflow, exact release validation and the next highest-value task gaps.
2. Main homepage's existing five task groups — API, JSON, JWT, Conversion and Network — refine first-screen hierarchy and actual task discovery. Keep API Studio as flagship, API Debugger as quick single-request path, full `/tools` catalogue, and do not add duplicate grids, invented usage counts or fake live video.
3. Selected Main tools: implement complete feature + concise expert-reviewed explanation/tutorial + empty/error/success/recovery states + desktop/mobile E2E + Production route acceptance before promotion to the homepage.
4. Forge Notes: original content quality, technical accuracy and editor workflow.
5. StreamPlay and IP Locator: only reproduced user-task, network or responsive defects.
6. DigImg: maintain the Windows Runner security gate; no dispatch/rebase/secret or persistent-runner mutation before owner gates close.
7. Preserve the original HOLD / FROZEN / MAINTAIN-ONLY investment rules for the remaining products.

Ten products means nine core sites plus the independent API Studio. Keep each brand's own visual direction; share the improvement method, not a universal skin. Do not claim all ten have been redesigned or commercially validated.

## Working method — reduce waste, not quality

- One coherent product batch: source + tests + visible copy/tutorial + responsive behavior + method/handoff. Freeze the candidate SHA before running CI.
- Run CI and Verify once in parallel on the exact SHA, then wait for terminal outcomes. Inspect one actionable failing job/trace and batch evidence-backed fixes; do not commit one small change per check cycle or busy-poll.
- Cloudflare Preview proves only the rendered branch build. It is not unit, type, browser or Production acceptance.
- After merge, verify merge-SHA checks and only affected production surfaces. Keep Main and independent API Studio build lanes distinct. Reuse only successful exact-tree checks under existing fail-closed rules.
- Do not reduce CI concurrency or weaken safety gates without measured evidence. Historical samples showed zero queue wait; current waste signal is fragmented candidate heads / repeated starts rather than proven runner saturation.
- Automated browser/unit/production acceptance is the release gate; do not require a separate manual user test as a substitute, but do not claim checks that did not run.
- Scheduled Product Execution run `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was a source/competitor audit only, not implementation or QA. Weekday UX QA run `60f06897-6cdc-832c-b16b-448ad7e1673f` was Unit Converter SI/IEC only, not a ten-site sweep. Both existing schedules remain enabled and unchanged.

**Detailed execution record:** [2026-12-03 API Studio and ten-product continuation](ops/engineering-sessions/2026-12-03-api-studio-and-ten-product-portfolio-continuation.md)  
**Authoritative product backlog:** [Issue #303](https://github.com/yqh-core/dev-tools/issues/303)  
**Portfolio program:** [Issue #325](https://github.com/yqh-core/dev-tools/issues/325)  
**HTTP Status Checker Production acceptance:** [Issue #393](https://github.com/yqh-core/dev-tools/issues/393)  
**Cloudflare event-driven release-gate investigation:** [Issue #400](https://github.com/yqh-core/dev-tools/issues/400)

## 2026-12-03 second exact-head refinement

The exact-head run for dd67779cad44e3c9eda60f721e585cfc4dbda03d completed CI SUCCESS, both Pages previews SUCCESS, and API Studio validation safely SKIPPED. Verify Main E2E completed with **200 passed / 1 failed**. The only failure remained the 390×844 preview summary first-fold assertion: bottom edge 848.09375px versus viewport 844px (4.09px overflow); the 320/360 disclosure checks, real demo interactions and palette tests passed.

The next compact-mobile refinement is intentionally limited to vertical rhythm above the preview:
- .home-hero padding changes from 14px 16px 10px to 10px 16px 10px (4px).
- .hero-search top margin changes from 10px to 8px (2px).
- .hero-quick-search top margin changes from 6px to 4px (2px).
Total expected reduction is 8px, preserving the 44px summary/control targets, 10px card bottom breathing room, brand typography and all desktop values. These are layout corrections, not relaxed test thresholds.

The prior SHA's green checks are stale. Re-run a full exact-head CI/Verify/Pages set for the corrected commit and merge only after Verify/Main E2E is terminal-success.

## 2026-12-03 third exact-head diagnostic — DOM viewport geometry

Exact head be51944957809ecf65be519d43ac4a8f381d84b4: CI SUCCESS, both Cloudflare Pages previews SUCCESS, API Studio validation SKIPPED by exact classifier; Verify Main E2E failed one task-discovery assertion. The test reported teaser bottom 856.28125px, while the first-fold artifact from the same run measured the same DOM summary using getBoundingClientRect() at:
- 390×844: y=513–557 (44px high)
- 360×800: y=521–565 (44px high)
- 320×740: y=570–614 (44px high)

The visual baseline itself passed the strict viewport bottom assertion and emitted screenshots. This is inconsistent with the task test's Locator.boundingBox measurement. Do not make further CSS changes on this evidence alone.

The next candidate changes only the E2E measurement: await document.fonts.ready, use the browser DOM getBoundingClientRect() viewport geometry, assert initial scrollY=0 and actual innerHeight, and attach the metrics JSON. Apply the same coordinate model to 320/360 and the expanded CTA. The viewport threshold and 44px hit-target assertions remain strict. The implementation CSS remains as-is pending this diagnostic run.
