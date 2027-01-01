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

# CURRENT DEVELOPER HANDOFF — 2026-12-03 (Main 1ad9ee4; homepage compact-demo candidate)

Main `1ad9ee464139874d3350e3611f90fb62795857b6` has exact CI #47042491328 / Verify #47042491339 SUCCESS. API Studio Production smoke #47042833587, SEO smoke #47042833614 and crawl #47042833654 all passed; independent Pages `apistudio` deployment completed before smoke.

## Delivered and accepted
- PR #409: Collection / nearest Folder / Request auth inheritance, explicit override and No Auth, Postman v2.1 import/export, backup v4/v1–v3 restore, fail-closed unsupported auth and Send/Runner/redaction parity.
- PR #412: All / Passed / Failed assertion filters and local re-evaluation against the last explicit response; no HTTP/Relay call or arbitrary script replay; original elapsed time and snapshot privacy invalidation preserved.
- PR #410 / issue #393: HTTP Status Checker redirect-hop trace and Edge check time; Production accepted.
- PR #411: 320/360 privacy-toolbar responsive correction; Production visual E2E 8/8.
- PR #408: crawl artifact contract fixed; latest 260-URL crawl quality gate passed.
- PR #406: Node 24 Actions migration (nine workflows, 59 references); application runtime stays Node 22.16.0 / pnpm 9.11.0.
- PR #388/#390 Unit Converter SI/IEC, PR #407 Crontab Generator, PR #403/#405 Collection Run History accepted; do not duplicate.

## Active candidate
Branch `feat/homepage-mobile-first-fold-disclosure` contains the Main homepage mobile disclosure. Native `details/summary` keeps the truthful local JSON/JWT/Regex demo but collapses the detailed workbench at 320–600px; desktop stays expanded. The 320/360/390/1440 task and visual E2E cases are updated. Read the current branch SHA before attributing checks. No merge/Production acceptance is claimed until exact-head CI, Verify, both site Preview lanes and post-merge Production checks pass.

## Portfolio continuation
Finish homepage, review five task destinations, select Main tools by real task gaps, then reconcile Forge Notes PR #36/#37 against live Main and recover the Actions empty-step issue in one consolidated branch. StreamPlay/IP Locator remain issue-led. DigImg remains behind Windows Runner owner gates A–D. Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

Latest crawl #47042833654: 260 URLs, 9.0/10 overall (performance 10, SEO 9.7, security 8.5, accessibility 8.4, best practices 8.5), no 404/redirect failures. Remaining findings are on noindex API Studio/legacy or archive routes; no broad crawl-score remediation is warranted.

## Execution rules
One active code WIP; batch related changes; freeze one SHA; one exact-head CI/Verify/Preview set; no duplicate dispatch/polling; reuse only tree-identical checks. Do not raise CI parallelism without queue evidence. Issue #400 event-driven Pages gate remains unproven; keep the safe Production gate. Read `START_HERE.md`, the ten-product matrix and latest dated engineering-session record before continuing.

Scheduled run attribution: Product Execution `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was source/competitor audit; UX QA `093bb19b-b5d8-8332-b2f7-e6c5401c8459` reviewed an auth candidate, not portfolio-wide UX. Existing schedules remain unchanged.

---

# HISTORICAL DEVELOPER HANDOFF — 2026-12-02 (post #406 / #407; #408 current; superseded)

Read the 2026-12-02 full portfolio and CI reconciliation block in START_HERE.md first. Main is 991d66696ea635da7dea0f303ff4e9be4b7a35e2. PR #403/#405 History and Production smoke, PR #406 Node 24 migration, and PR #407 Crontab Generator are all merged and exact acceptance evidence is recorded. PR #408 is the only current candidate, head 54830087b9ccff03f1016a18865bef99750e206f, for the single-artifact crawl path fix; no exact-head terminal CI/Verify result has been observed at last inspection.

API Studio #303 remains the next product implementation. Use its latest comments for the source map and full auth inheritance acceptance. Do not redo History; do not claim auth inheritance code has shipped. #400 event path requires a real Cloudflare Pages Project updates payload plus authorized account configuration; retain the safe poller in the meantime. Both scheduled QA tasks remain enabled and unchanged; their latest results and scopes are recorded in START_HERE.

---

# CURRENT DEVELOPER HANDOFF — 2026-12-02 (Main 991d666; Crontab shipped; PR #408 pending)

Read this current block before older handoff snapshots. Main is `991d66696ea635da7dea0f303ff4e9be4b7a35e2`. PR #407 is merged and its Crontab Generator Production route check passed in #46907181566. The Main SiteOne crawl produced 260/260 HTTP-200 URLs with no 404, redirect, HTTP or crawler-transport errors; only its aggregation step failed on a single-artifact directory assumption. PR #408 fixes that artifact topology while keeping all SEO checks intact.

After #408 passes exact-head checks, API Studio #303 auth inheritance is the next complete product-code batch. Use the latest issue comments for schema, legacy data, Postman import/export, backup v4, fail-closed unsupported authentication, zero passive Relay calls and desktop/mobile acceptance. Product Execution run/result `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was audit-only; no code implementation is claimed.

Weekday UX QA's latest completed run/result `60f06897-6cdc-832c-b16b-448ad7e1673f` covered only the Unit Converter SI/IEC case on 2026-12-01; it is not a ten-site QA result. Both task schedules remain unchanged. Keep one complete WIP at a time, avoid repeated Actions polling, and preserve the #400 Cloudflare account gate and all product hold tiers.

---

---

# HISTORICAL DEVELOPER HANDOFF — 2026-12-02 (PR #406 merged; Crontab Generator PR #407 active)

**Repository:** `yqh-core/dev-tools` · **Main baseline:** `abd8a098c0f7dba67c96359a81ca33f129a68477` · **Issue:** [#398](https://github.com/yqh-core/dev-tools/issues/398) · **PR:** [#407](https://github.com/yqh-core/dev-tools/pull/407)

## Release facts

- PR #406 merged from exact head `ce0a99a3b19d8144422b28bb31651476919d7113`; CI #46886523324 and Verify #46886523296 passed.
- Main merge SHA `abd8a098c0f7dba67c96359a81ca33f129a68477`; CI #46888309680 and Verify #46888309626 passed. API Studio Production smoke #46888394740 passed. SEO Production smoke #46888394554 and SEO crawl #46888394747 were in progress at the recorded snapshot.
- API Studio Collection Run History is shipped through PRs #403/#405. No open API Studio product-code WIP is being continued from that feature.

## Current Crontab Generator candidate

- PR #407 branch: `feat/crontab-generator-workbench`, based on current Main. It contains the full product slice plus two consolidated correction commits.
- Main implementation files:
  - `src/tools/crontab-generator/crontab-generator.vue` — responsive workbench, expression editor, presets, structured field editor, advanced display switches, live explanation, next-five preview, IANA timezone selector and UTC comparison.
  - `src/tools/crontab-generator/cron-schedule.ts` — deliberately narrow five-field Unix parser and browser-local next-run evaluator.
  - `src/tools/crontab-generator/cron-schedule.test.ts` — field bounds, names, lists/ranges/steps, aliases/macros, Sunday 0/7, DOM/DOW OR semantics, UTC results, DST transitions, leap days and impossible dates.
  - `src/tools/crontab-generator/crontab-generator.e2e.spec.ts` — desktop/mobile task flow, structured-field round-trip, keyboard copy/focus, preset/timezone changes, @reboot, invalid-expression recovery, EN/ZH summary, privacy and responsive widths.
  - `src/tools/guides.en.ts`, `src/tools/guides.zh.ts`, `locales/en.yml`, `locales/zh.yml` — concise but technically explicit bilingual copy.
- Grammar decision: five-field Unix cron only. English month/day names and common @hourly/@daily/@midnight/@weekly/@monthly/@yearly/@annually macros are supported; @reboot is valid but event-based, so no calendar preview. Six-field seconds syntax is intentionally rejected. GitHub Actions uses five fields but UTC and platform limits; Quartz/Spring and AWS EventBridge are distinct scheduler formats.
- Next-five evaluator uses browser Intl IANA timezone data, explicitly handles spring-forward nonexistent times and fall-back ambiguous times, and searches up to 40 years so sparse leap-day schedules can still return five results. The preview does not guarantee a particular daemon's DST policy.
- No new cron runtime dependency was added. cRonstrue supplies natural-language explanations; a separate bounded evaluator computes runs. cron-parser remains the preferred replacement if future requirements expand into multiple scheduler dialects or stronger compatibility guarantees.

## Validation wiring and current state

- `verify.yml` runs the Crontab Generator Playwright spec in the Main browser lane and uploads responsive screenshots.
- `post-deploy-seo-smoke.yml` runs the Crontab route contract smoke after the exact Main deployment.
- `scripts/lib/crontab-generator-production-smoke.mjs` checks HTTP 200, final URL, canonical, title/H1, five-field grammar, next-five copy, meta description and indexability.
- The smoke script/helper are excluded from deployable paths but included in Production smoke control paths. Script-only changes run the smoke without an unnecessary Pages deployment; product source/locale/guide changes still trigger deployment.
- `workflow-validation-ownership.check.mjs`, `site-file-classifier.test.mjs`, `detect-post-deploy-release.test.mjs` and `workflow-action-runtime.node-check.mjs` protect the workflow wiring and exact action inventory.
- Verify's independent API Studio build/E2E lane is path-scoped: API Studio product/shared runtime/build changes run it; Main-only tool/locale/guide changes skip it; unknown shared source paths fail closed.
- Initial CI found lint formatting issues and one expected action-count mismatch caused by the new screenshot artifact reference. Both have been corrected; latest exact-head CI/Verify is pending. No pass or Production release is claimed yet.

## Next actions

1. Inspect PR #407's latest exact-head CI, Verify and applicable Cloudflare Pages Preview once they reach terminal state. Avoid repeated polling.
2. If a check fails, fetch only that failed job's logs and fix the demonstrated cause in one consolidated follow-up. Do not weaken tests or split docs/tests into extra PRs.
3. Merge only when all required gates pass; then verify the merge SHA and Production route smoke.
4. Continue #400 phase-0 only after #398 is accepted.

## Boundaries

No Cloudflare account configuration, DNS, secret, Worker binding, billing, WAF or Production Relay changes. Do not claim human testing, traffic, revenue or customer validation that has not occurred.


# PREVIOUS CONTINUATION — 2026-12-02 (Main 9e323f5; PR #392 merged; product queue refreshed)

This section is authoritative. Older continuation blocks are historical unless explicitly superseded here.

## Verified release and workflow state

- Main HEAD: `9e323f58036c6d139a433bee4097262533f15ef3`.
- API Studio PR #385 remains Production-accepted; response inspector and local-first API workspace shipped.
- Unit Converter PR #388 / #390: route and EN/ZH 320/360/390/1440 Production acceptance passed on #46780828643.
- PR #392 merged at `9e323f58036c6d139a433bee4097262533f15ef3` from exact head `47ba84980a17e272e4c24d6bd31554fb58af0928`.
- Exact PR head: CI #46792914845 SUCCESS; Verify #46792914871 SUCCESS; Main + API Studio lanes, aggregate and both Pages Previews SUCCESS.
- Parallel Verify benchmark: 686 runner-seconds / 396s CI-Verify path vs historical PR #388 serial baseline 847 runner-seconds / ~725s. Observed queue wait was zero in both one-off samples. Retain split; no p50/p95 claim. Main exact-tree merge reuse passed; post-deploy wait/smoke and API Studio Pages merge check were still pending at last checkpoint.
- PR #392 only changes workflow topology/trigger filtering; do not claim a new app production release from it.

## CI rules

- CI retains lint, Relay/Worker checks, unit tests and typecheck.
- Verify owns Cloudflare-compatible Main build and selected Main browser tests; API Studio build/E2E is a separate lane.
- Fail-closed aggregate preserves required `build`; Main keeps 23 E2E entries and 11 diagnostic artifacts.
- Production detector filters PR/failed Verify before runner allocation; successful Main push and manual dispatch remain supported, downstream release checks intact.
- Keep PR cancellation; no `queue: max` for cancellable checks. One final head and one CI/Verify/Preview set. Separate queue, runner and deployment time.

## Product queue

1. API Studio Issue #303: integrated environment → ordered collection run → FAIL / NOT SENT → manual repair and explicit rerun. Add code only if joined fixture reproduces friction.
2. Main Issue #393: single URL redirect trace and truthful Edge check time; preserve three-hop cap, per-hop SSRF, HEAD/GET semantics, no cookies and header limits.
3. Audit homepage Featured tools without duplicating five task groups or /tools.
4. Improve one Main tool end-to-end: layout, precise terminology, states, example, concise guide, accessibility, 320/360/390/1440.
5. Reconcile Forge Notes #36/#37 (each four commits behind) on a fresh branch; preserve standalone VitePress + embedded output.
6. Continue all products by investment tier.

## Ten-product scan

- DigImg Main `2cb0721d`; #38 open; #40/#41/#42 drafts; Windows Runner A–D owner gate.
- StreamPlay `012676b4`; #1 HLS/DASH workbench open; selective.
- IP Locator `a6b9974e`; no open PR observed.
- Forge Notes `69a4b7f2`; #36/#37 from `d0c2811`, four commits behind; #31 article open.
- ImageForge `a3b9cc18`; #16 diagnostics only (HOLD).
- DigTTSReader `27dfabd6`; #23/#1 open (HOLD).
- Geek Typing `a307018a`; FROZEN.
- Fangdai / Draw repo ids unverified; preserve MAINTAIN ONLY / HOLD.
- Each site keeps its own visual identity; share methodology only.

## Automation

- Product Execution `34aa1ebb-ace0-8327-8207-1fa04e665fa2` completed; its PR #385 pending output is superseded.
- Weekday UX QA `60f06897-6cdc-832c-b16b-448ad7e1673f` completed; Unit Converter-only SI/IEC defect later closed by #46780828643.
- Both schedules remain enabled and unchanged. Neither narrow run was a ten-site audit.
- Low-sample GSC / GA4 / AdSense remains monitor-only.

## Boundaries

No Relay account/cost/capacity, DNS, WAF, Worker/DO, secrets/billing, branding/legal, Windows Runner or frozen-product gate was changed. No secrets/credentials committed.

# CURRENT CONTINUATION — 2026-12-01 (Main 2853fadc; API Studio shipped; Unit Converter active)

This is the authoritative current handoff. Older continuation blocks below are historical records and must not override this section.

## Verified release state

- Main: 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad.
- API Studio response inspector PR #385 merged from exact tested head 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac. Main merge-SHA CI #46672789988 and Verify #46672790093 reused successful PR checks for the identical tree. API Studio Production smoke #46672857734 passed 6/6; Main post-deploy smoke #46672857707 and nine-site technical crawl/quality gate #46672857754 passed.
- API Studio is live at https://apistudio.digdevbox.com. Shipped response inspection includes Body / Headers / Tests, WAI-ARIA tablist with roving focus and arrow/Home/End navigation, strict application JSON formatting, safe text-only content, searchable key/value headers, mixed assertion reporting and zero additional Relay requests during local section switching.
- Current product WIP is Unit Converter PR #388, exact head 6637416924af2f61c8fdd20f87cd6605a88e0022, Main base 2853fadc. CI #46681835241 SUCCESS. Verify #46681835943 was IN_PROGRESS at the last job snapshot during Main Chromium browser regression. CoderKit Preview succeeded. Do not infer terminal Verify, merge or Production status from that snapshot.
- PR #388 localizes all 14 categories and unit names in EN/ZH; corrects SI decimal versus IEC binary data units; distinguishes Mass from Force; preserves Chinese customary units; keeps temperature affine; improves input/result hierarchy; and adds concise worked guides and responsive browser tests. See Issue #387.

## CI findings and operating method

- PR #383 measured parallel baseline: CI 465s + Verify 177s = 642 runner-seconds; all-green critical path 465s.
- PR #384 first layout: CI 119s + Verify 608s = 727 runner-seconds; Main and API Studio browser suites were serialized in Verify.
- PR #385 terminal release: CI 114s + Verify 578s = 692 runner-seconds. This is one comparable run, not proof of a repeatable speedup. Verify still dominates the critical path.
- Historical sampling did not establish queue saturation as the primary cause: run creation and start timestamps were generally equal in the sampled PR runs. The clearer evidenced waste was seven intermediate PR heads across about 63 minutes, producing 14 CI/Verify starts, six stale cancellations and five intermediate failures.
- Do not push every small edit. Keep one active product-code WIP; research and read-only audit may proceed independently. Bundle implementation, tests, help copy and methodology into one coherent candidate. Push one final head; allow one CI/Verify/Preview pair to complete. Inspect the exact head at meaningful milestones, not in a polling loop.
- Current CI owns Lint, Relay/DO checks, unit tests and typecheck. Verify owns Cloudflare-compatible Main build, Main browser regression, independent API Studio build and its browser suite. Preserve check identities, classifiers, coverage, screenshots and production gates.
- Issue #386 is the separate CI architecture benchmark after PR #388 is accepted. Evaluate parallel Main/API Studio jobs while retaining a Cloudflare-compatible Main build and stable required check identity; record queue delay, wall-clock critical path, job/step durations, runner-seconds, artifact transfer, retries/flakes and runner resource limits. Do not blindly increase workers, add browser cache, use queue:max for cancellable PR validation, or move artifacts without measurement.
- Current setup-node already caches pnpm dependencies. Measure cache-hit and install time before adding another cache layer. Use artifacts for produced outputs and diagnostics, not as a substitute for dependency caching. Never cache secrets.
- Docs-only changes use the fail-closed classifier; required CI/build contexts must remain satisfied and not Pending. Documentation validation is not product Production acceptance.

## Portfolio and next order

1. Finish PR #388 exact-head CI/Verify/Preview. Merge only the tested head; then verify exact Main SHA, deployment and Production regression gates.
2. Start Issue #386 as a separate, bounded workflow experiment only after #388 is accepted.
3. Audit the five existing Main homepage destinations (API, JSON, JWT, Conversion, Network). Choose tools by task value, trustworthiness, completeness, privacy/performance, mobile usability and instruction quality. API Studio stays the full API workspace; Main API Debugger stays the quick one-request tool. Keep /tools intact; do not duplicate Featured/Popular grids.
4. Improve one selected Main tool page as a vertical slice: hierarchy, labels, input/output, error and empty states, realistic example, accurate limits and concise guide.
5. Continue the ten-product matrix by investment tier. Preserve each site's own visual identity; do not claim all ten have been redesigned.

## Automation truth and hard boundaries

- Product Execution run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 is COMPLETED and the latest result ID matches. Its earlier PR #385 findings are superseded by the actual release evidence above.
- Weekday UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d is COMPLETED with matching result ID. It tested Collection readiness on an older Main SHA; it was not a ten-site audit.
- Exactly two enabled automations remain; schedules, timezones and enabled states are unchanged. No Weekly SEO Growth Review exists. Do not manually rerun a scheduled task merely to refresh status.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl is a release regression gate.
- API Studio Relay capacity, account cost/quota, independent network path, lease expiry and Main-project rollout remain owner-gated under #221. API Studio naming/trademark/CNIPA remains UNKNOWN under #219. No account settings, secrets, DNS, WAF, billing, load tests, production Relay policy or persistent Windows Runner changes were made.
- DigImg Windows Runner audit A–D remains owner-gated; design-system PR #28 remains fail-closed; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

---

# CURRENT CONTINUATION — 2026-12-01 (PR #385 response-inspector correction)

- Current Main: `eb673909814e08dda0014459082ce3190189b334`. PR #384 is merged; exact merge-SHA CI/Verify, Main post-deploy smoke, nine-site technical crawl and API Studio Production smoke are SUCCESS.
- PR #385 is OPEN, not shipped. Previous exact head `f366a4cd64845a74a5f94f01b003d82b60f35087`: independent-site Verify #46663644465 passed 42 cases and both Page Previews passed; Main CI #46663643889 failed 1/193. Failure: Main-hosted API Studio assertion E2E read the report in Body instead of selecting Tests. 192 Main tests passed and diagnostic artifacts uploaded.
- Product Execution run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` completed 2026-12-01 14:20:14Z with matching result ID. It found incomplete WAI-ARIA tabs, broad +json detection and the stale Main-hosted assertion journey.
- PR #385 is product-only. Restore CI/Verify workflow files and workflow contract tests to exact PR #384 Main content. Defer parallel-lane work to a separate post-release architecture review; keep measured CI history in the efficiency method.
- Final acceptance: tablist/tab/tabpanel, active-only tabindex, Left/Right wrap, Home/End, strict application JSON media types, raw text for text +json, malformed/missing MIME, mixed single-request PASS/FAIL, both Main and independent-site E2E open Tests, no extra Relay requests.
- Use one atomic Git tree/commit and move the branch once. Avoid per-file Contents API commits on an open PR because each starts a new CI/Verify pair.
- Next Main batch: Unit Converter localization/14 categories/SI-vs-IEC units/tutorial/Playwright; see Issue #325. Then audit the five existing homepage destinations; do not create another Featured/Popular grid.
- Automation QA run `81ac3d01-4118-8328-a735-03bab4bd105d` completed Collection readiness QA on older Main; live Production explicit-Send journey remains UNKNOWN. Product Execution run `34aa...` is current and completed. No schedules changed.

---

# CURRENT CONTINUATION — 2026-12-01 (after CI PR #384 merge; next unified PR being prepared)

This is the authoritative current continuation. Earlier snapshots remain historical; use this block and `START_HERE.md` before resuming.

## Release state and measured CI findings

- **Main:** `eb673909814e08dda0014459082ce3190189b334`.
- **PR #384 merged:** https://github.com/yqh-core/dev-tools/pull/384
  - PR-head CI #46655041002 SUCCESS; Verify #46655040928 SUCCESS.
  - The PR's selected Main browser regression (22 spec files / 193 tests), API Studio independent-site browser acceptance, required static ownership tests and both CoderKit / API Studio Page Previews passed.
  - Main merge-SHA CI #46658546527 and Verify #46658546492 SUCCESS via exact-tree reuse; the two downstream heavy jobs were correctly skipped after matching successful PR checks.
  - API Studio Production smoke #46658592971 SUCCESS.
  - Main post-deploy SEO smoke #46658592716 and nine-site technical crawl #46658592713 both completed SUCCESS; CoderKit and API Studio Pages checks also succeeded.
- **Measurement exposed a correction:** exact PR #383 baseline jobs were CI 465s and Verify 177s (642 combined runner-seconds, parallel). PR #384's first placement was CI 119s and Verify 608s (727 combined), because Main E2E became serialized before API Studio E2E. The PR improved early CI feedback but worsened all-green completion and measured compute. Do not present it as an overall speedup.
- **Corrective workflow shape on this active branch:** CI builds Main once, runs its existing 22-spec / 193-test Chromium suite against that same `dist/`, and uploads all ten Main screenshot/trace groups. Verify builds and tests only the independent API Studio product site. The two independent product lanes run in parallel. No tests or diagnostic artifacts are removed; no second Main build is retained. Existing required check identities `ci` and `build`, PR-specific cancellation and exact-tree reuse stay intact.
- Old PR head cancellation root cause: downstream `always()` allowed an obsolete cancelled Verify job to continue expensive E2E. PR #384 replaced it with `!cancelled()`, preserving full validation when classification fails but stopping superseded PR work.

## Active unified batch — API Studio response inspector + parallel CI lanes

- Branch: `feat/api-studio-response-inspector-v2`, based on the merged Main SHA above.
- API Studio's core capabilities already exist: request editor/send, collections/folders, environments/variables, auth, scripts/assertions, ordered Runner, retry/filter navigation, history/backup and OpenAPI import/refresh. Do not duplicate those features.
- Current product gap: response Body/Headers/Tests were crowded together, response headers were hidden inside a disclosure/raw JSON, and JSON-looking text was formatted without considering the upstream media type.
- Implemented on the branch:
  1. Explicit Body / Headers / Tests sections; default Body on each new response; counts, active state, keyboard operation and >=44px touch targets.
  2. Pretty-print only valid `application/json`, `text/json` and `+json` responses; preserve malformed JSON, missing content type and non-JSON as raw text.
  3. Readable key/value headers with case-insensitive search across names and values, retaining original spelling/order.
  4. Exact label "displayed UTF-8" to avoid confusing displayed redacted/pretty text bytes with wire size or Content-Length.
  5. HTML/SVG/script response content remains escaped text, never previewed or executed. No response persistence, new Relay request or changed SSRF boundary.
  6. Unit and browser tests for MIME variants, malformed/missing type, plain-text JSON lookalikes, HTML as text, empty body, keyboard, header search, no extra Relay calls and 320/390/1440 widths.
- Updated first-request guide, source-checked competitor review and product UX/content method v1.18. No check on the final branch has run yet. The branch is not Production-shipped.
- The next single PR will contain the response-inspector product slice and the evidence-backed CI lane correction, so both are accepted on one stable head instead of triggering multiple fragmented PR pipelines.

## Ordered next execution

1. Finish updating the current entry docs and dated engineering-session record on this branch, then open one unified PR.
2. Wait for its exact-head CI, Verify and both Page Previews. Inspect terminal state once at a meaningful milestone; correct only evidence-backed failures.
3. Require CI Main build + all selected Main tests/artifacts and Verify API Studio build + product browser tests to pass in parallel. Merge only the exact green head.
4. Confirm exact Main merge-SHA check reuse, deployment state, post-deploy Main smoke/crawl and API Studio Production smoke separately. Preview is not Production.
5. After API Studio's response inspection ships, resume the Main homepage flagship/recommended-tool decision: choose stable high-utility tools across API, JSON, JWT, Conversion and Network; keep API Studio as the full API flagship, API Debugger as quick one-request tool, preserve all `/tools`, and avoid duplicate Popular sections.
6. Continue the ten-product matrix by investment tier: Main CoderKit / API Studio active; DigImg only after owner-side Windows Runner security A–D; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

## Automation reconciliation

Read-only live schedule checks (IDs and settings unchanged):
- Weekday Product UX QA `6b07931b2678819186ee54e818945c69`: last run `81ac3d01-4118-8328-a735-03bab4bd105d` completed a focused API Studio Collection request-readiness review. Production live explicit-send journey remains UNKNOWN; do not overstate the outcome as a complete live first-request acceptance.
- API Studio Product Execution `6b07931a698c8191a5a948c912d627ba`: last run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler error and has no deliverable.
- No live Weekly SEO Growth Review exists; do not recreate it.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl is a release-regression check only.

## Guardrails

No Cloudflare account setting, Worker/DO quota, secret, DNS, WAF, billing, Relay policy, owner-side security gate or production load/capacity test was changed. Never weaken SSRF or expose credentials to make an E2E test pass.

# CURRENT CONTINUATION — 2026-12-01 (after JSON Workspace PR #383 merge; CI ownership PR active)

This is the authoritative current handoff. Older snapshots below are historical and must not override this block.

- **Current Main:** 00e52c5adc1ffe5884b2e5e2acce350257f1a0ad (PR #383 merge).
- **JSON Workspace Tree Inspector:** PR #383 merged from tested head da0498eb528d02036017a438e8cb8ee5d72990c2. Exact PR-head CI #46650889038 and Verify #46650888995 passed; both CoderKit and API Studio Page Previews passed. Main merge-SHA CI #46652312013 and Verify #46652311844 also passed through proven exact-tree check reuse.
- **Shipped JSON Workspace behavior:** searchable key/value tree with match navigation, active-result scrolling, JSONPath/value copy, selected-node details, expand/collapse all, keyboard and ARIA tree semantics. Search input retains focus while the selected match scrolls into view; empty/no-match search restores the root treeitem as the keyboard entry point.
- **PR #383 Production boundary:** Main post-deploy SEO smoke #46652354942 FAILED after successfully accepting the exact Production deployment SHA and homepage H1. Its only failure is a stale `/json-workspace/` description expectation: Tree Inspector copy shipped correctly but the smoke still expected the previous text. Main SEO technical crawl #46652354732 SUCCESS. The current PR #384 synchronizes the strict smoke expectation to the shipped English locale and adds a static regression assertion so the two cannot drift silently. API Studio smoke #46652354816 correctly skipped its production job because API Studio deployable files were not changed.
- **Current WIP — PR #384:** CI/Verify validation ownership redesign plus the Main post-deploy description-baseline correction described above. It moves the existing 22-file / 193-test Main Chromium suite and all ten screenshot/trace artifact groups to Verify immediately after the same Main dist/ build. CI retains Lint, Relay/DO checks, unit tests and tsconfig.vitest typecheck plus a manual-dispatch-only Main build. Verify reuses one Chromium install for Main and API Studio suites. Static contract tests lock specs, artifacts, step order, required identities and the JSON Workspace metadata/smoke copy contract. Do not merge until exact-head CI/Verify and both relevant Previews pass. The same PR also replaces the downstream job `always()` guard with `!cancelled()`: classifier failure still fails open to a full validation job, but a cancelled stale PR head no longer continues heavy build/browser work.
- **Measured baseline:** PR #383 exact-head CI Main build 111s + 193 Main E2E 318s; Verify Main build 98s + API Studio build 7s + API Studio 37-test E2E 40s. This is a measured one-head baseline, not a post-change speedup claim.
- **API Studio next product slice:** response-inspector hierarchy (Body / Headers / Tests), readable/searchable key-value headers, content-type-aware safe formatting, precise displayed-body byte labels, accessible responsive behavior and zero extra Relay calls while switching views. Existing Collection/Environment operations, safe OpenAPI refresh and Runner filters must not be duplicated. See issue #303.
- **API Studio Runner state:** PR #380 navigation and PR #382 All/Failed/Not sent filters plus safe error-origin/manual retry diagnostics are merged. PR #382 exact merge-SHA API Studio Production smoke #46628269753 passed; no automatic replay is allowed.
- **Ten-product direction:** nine core sites plus independent API Studio; preserve separate visual identities. Main retains API/JSON/JWT/Conversion/Network groups and API Studio flagship / API Debugger quick one-request distinction. Low-sample GSC/GA4/AdSense is monitor-only. Preserve DigImg owner-gated Windows Runner A-D; StreamPlay/IP Locator selective; Forge Notes editorial support; Fangdai MAINTAIN ONLY; ImageForge/Draw/DigTTSReader HOLD; Geek Typing FROZEN.
- **Automations:** exactly two enabled schedules; Weekday Product UX QA latest actual run 81ac3d01-4118-8328-a735-03bab4bd105d completed API Studio readiness QA; API Studio Product Execution 87c53430-1df0-8330-9bf2-bc2b93c7624c failed generically with no deliverable. Both prompts were refreshed in place; IDs, recurrence, timezone America/Chicago and enabled states preserved. No automation was manually rerun.
- **Hard gates:** Relay/account/cost/capacity #221; API Studio name/CNIPA #219; DigImg Windows Runner; design-system access audit. No unauthorized DNS, WAF, secret, billing, Worker/DO, production account or owner-operated runner changes.

Read START_HERE, execution board, ten-product matrix, Product UX/content method v1.16, Engineering efficiency method v1.4, API Studio competitor review and latest dated engineering-session records before a new WIP.

---
# CURRENT CONTINUATION — 2026-12-01 (after API Studio PR #377; second efficiency pass active)

This is the authoritative handoff. Older snapshots below are historical evidence.

- **Current Main:** `874bb1b86130cbe4540c63bc602ee3e2aded89bf`.
- **Efficiency PR #375:** merged as `52570599acf243a336b888fc74a5a0cb0580c466`. It added Main-only SEO crawl triggering, PR supersession cancellation and fail-closed docs-only PR fast path. Main CI #46589166095 / Verify #46589166055 passed.
- **API Studio PR #377:** merged at current Main. Exact PR-head CI #46589115813 / Verify #46589115806 and both Cloudflare Pages Preview checks passed. Preview screenshots were inspected at 320 / 390 / 1440.
- **API Studio Production result:** merged-SHA smoke #46591009655 failed one stale theme-color assertion (expected old #08111d, actual light first-fold #f8f8fc); other five checks passed. The test-only correction is in PR #378. Do not call Production acceptance complete until corrected smoke passes.
- **PR #378:** extends docs-only classification to exact Main before/after push compare, and gates Main post-deploy smoke to deployable Main files or its own safety controls. Docs/API Studio-only changes skip Main smoke; unknown / incomplete diff fails open. Dedicated API Studio Production smoke remains. Exact-head checks pending.
- **API Studio next P1:** after corrected Production smoke, implement response diagnosis / recovery (transport vs Relay vs upstream), then safe Collection / Environment contextual actions. Preserve no-auto-send, one deliberate Relay call and current SSRF behavior.
- **Main portfolio:** broad homepage redesign and five selected group leads already exist (API Studio / API Debugger, JSON Workspace, JWT Parser, Percentage Calculator, HTTP Status Checker). Next Main work should be one measured tool-page improvement, not a redundant home rebuild.
- **Ten-site direction:** distinct identities for all ten. Preserve DigImg owner gates, StreamPlay / IP Locator selective, Forge Notes editorial, Fangdai maintain-only, ImageForge / Draw / DigTTSReader HOLD, Geek Typing FROZEN.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only.
- **Automation:** UX QA run `81ac3d01-4118-8328-a735-03bab4bd105d` tested API Studio readiness only; Product Execution `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with no deliverable. Two enabled schedules remain unchanged.
- **Hard gates:** API Studio Relay capacity/account spend/second network under #221; trademark/CNIPA #219 UNKNOWN; DigImg Runner audit A-D owner-gated. No account, billing, DNS, WAF, secret or runner changes through UX work.

Read the execution board, engineering efficiency method, API Studio competitor review, ten-site matrix and latest reconciliation before continuing.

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

## LATEST CONTINUATION — 2026-11-30 20:42 Asia/Taipei

This block supersedes all older status rows and checkpoint notes below.

### Production facts
- Main `main` remains `ea207eb675ac4145be071379a5f5d0936708db1b`.
- API Studio PR #353 is merged. Main CI #46415411025 PASS 28/28; Verify #46415410992 PASS 19/19; exact standalone Production smoke [#46416073732](https://github.com/yqh-core/dev-tools/actions/runs/46416073732) PASS 4/4 on `https://apistudio.digdevbox.com`; artifact #15376533114. Issue #340 is CLOSED.
- Main `coderkit` Pages deployment for `ea207eb` succeeded (#141843060943). However, the Main post-deploy SEO smoke [#46416073469](https://github.com/yqh-core/dev-tools/actions/runs/46416073469) **FAILED in its deployment-wait step**, not in its crawler assertions. It was triggered from superseded SHA `7b17f76`, waited only for that exact old SHA's `Cloudflare Pages: coderkit` check, while the live Main marker advanced through `7d96a313` to `ea207eb`. It timed out after 90 attempts / 15 minutes. The workflow never reached robots.txt, sitemap, canonical, social card, or page assertions; do not describe this as an SEO page failure.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) is OPEN for a fail-closed fix: prove the live current Main SHA and trigger ancestry before continuing, retain all crawler checks, and fail quickly on unrelated/not-ready deployments. Do not accept arbitrary newer hashes or weaken identity checks.

### Current open pull requests
- **PR #355** Guide 03 scripts/assertions tutorial, exact head `faca09060d2e57b2656eb1aa206b0dcc8b5d42d0`: Verify/Build #46418079510 SUCCESS (19/19). Generic CI #46418079567 remains IN_PROGRESS in broad E2E (13/27 completed at last observation, no failure). Earlier lint error `arrow-parens` was fixed in this exact head; do not refer to the old lint run as current. Wait for exact CI and any required `apistudio` Preview before merge; then run standalone Production smoke.
- **PR #354** handoff/method/matrix refresh; latest branch head `3b6d9a1ed9e66a58b2fd6e7d33fb3d7acce6966c`: Verify/Build #46418258238 SUCCESS (19/19); generic CI #46418257937 IN_PROGRESS at last observation (10/27, build step); `Cloudflare Pages: apistudio` Preview still IN_PROGRESS. Refresh checks for this exact head before merge.
- PR #354 records UX method v1.5 and the user's preferred bot.abacus.ai color/font coordination direction. Each product keeps its own style and information architecture; do not apply a universal skin.

### Next sequence and governance
1. Finish PR #355 exact CI/Preview, merge only after all required checks pass, then verify the merged guide on the actual `apistudio.digdevbox.com` Production host.
2. Complete PR #354 exact CI/Preview and merge only on terminal success.
3. Fix #356 stale-trigger logic with ancestry/live-marker fixtures, then rerun Main crawler smoke so the full crawler suite actually executes.
4. Resume API Studio Issue #303 P2: collection-run result comprehension/reuse, recoverable errors and first-use task friction, protocol-accurate guides.
5. Keep one product-code WIP. DigImg remains Tier A but owner-gated by Windows Runner security audit A–D. Preserve all site-specific priority tiers.
6. Issue #221 Relay capacity/cross-path/multi-IP/lease/rollback remains owner/account-gated; no Worker, DO, secret, WAF, spend or account changes. Issue #219 naming screen remains UNKNOWN; no legal-clearance claim. Strategy PR #27 remains blocked by confirmed C01 and UNKNOWN rulings; no gate bypass.
7. Low-sample GSC/GA4/AdSense remains monitor-only; CI/crawls are technical release QA, not traffic/revenue evidence.

---

## ABSOLUTE LATEST CONTINUATION — 2026-11-30 20:30 Asia/Taipei

This block supersedes prior snapshots below. Use exact merge SHA, workflow IDs and deployment evidence; never infer Production from Preview.

### Main and API Studio — latest verified state
- **Current Main `main` SHA:** `ea207eb675ac4145be071379a5f5d0936708db1b` (PR #353 merge).
- **PR #353 / Issue #340:** Workspace Settings now groups Appearance (Light/Dark) and direct Data & privacy guidance in the API Studio workbench. It preserves the existing `api-studio:theme` key, request/Relay behavior, storage schema, credential treatment and separate privacy boundary. No cookie wall, analytics or new network call.
- **PR #353 feature evidence:** exact-head Verify #46414067729 PASS (36/36 Chromium); generic CI #46414067706 PASS; output-contract checks PASS (58); API Studio and Main/CoderKit Previews passed. Artifact #15374459604 was reviewed at 320/360/390/1440px. The 320px overflow was traced to a stale mobile media-query override; the final override accounts for full border/padding box, and the viewport-boundary assertion remains.
- **PR #353 merge-SHA evidence:** Main CI #46415411025 PASS; Main Verify #46415410992 PASS (19/19).
- **Independent API Studio Production:** run #46416073732 SUCCESS on merge SHA `ea207eb`, exact Pages deployment confirmed; custom host `https://apistudio.digdevbox.com` served the expected homepage/privacy/noindex markers and **4/4 Chromium Production checks passed**. Those checks cover seven public routes/sitemap, real privacy-guide storage/redaction disclosures, `/app/` noindex/no automatic request/320px, and the homepage at desktop/mobile. Production artifact #15376533114.
- PR #351 Environment Manage is already Production-verified: merge `7b17f76`, Verify 36/36, independent Production run #46411611373 4/4.
- Main `coderkit` Pages deployment for `ea207eb` succeeded (#141843060943). The post-deploy SEO smoke #46416073469 was still waiting for the classifier-selected Main Pages deployment marker at this snapshot; do not convert a completed classifier into a claimed homepage crawl.

### Current bounded follow-ups
- **StreamPlay Issue #39 / PR #40:** mobile analytics consent Accept/Reject controls raised from 36px to 44px; saved-state Privacy choices reopen control also 44px. Existing opt-in/out/withdrawal and path-only page_view boundaries are unchanged. The first exact Verify exposed a static gate still requiring `min-height:36px`; the gate was deliberately upgraded to require 44px and check the reopen control, not removed. Latest branch head `c15ff33d19e8ba48de264497b921558a22634975`; Verify #46417224411 PASS. Cloudflare Pages Preview was still Building. Do not merge or call it Production until that Preview reaches terminal success and screenshots are reviewed.
- **IP Locator Issue #29:** same mobile touch-target audit queued independently. Preserve its site-local consent key, no-GA-before-consent, path-only telemetry and never send lookup IP/results/query values. No code PR yet.
- **Other preference surfaces found by read-only scan:** DigTTSReader reader drawer + Preferences form; ImageForge canvas Settings; Geek Typing theme/practice preferences; Draw/dev-toolbox auto/light/dark theme; StreamPlay/IP Locator/DigImg site-local consent. Keep per-site brand/persistence/privacy semantics. DigTTSReader, ImageForge and DigTTSReader remain HOLD; Geek Typing FROZEN; DigImg remains Tier A but owner-gated by Windows Runner security A–D. Do not create broad restyles or bypass gates.
- **API Studio Guide 03:** PR #355 is open to turn Scripts & assertions into a reproducible validation tutorial. Review examples against `docs/api-studio/PM_SUPPORT_MATRIX.md`; no full Postman compatibility or malicious-code sandbox claim.

### Ten-site priorities and governance
- Main stays task-first with five task categories, API Studio as the flagship API workspace, API Debugger as the one-request fast path and the complete `/tools` catalogue. Preserve curated leads and don't add a duplicate Popular grid.
- Ten products share research/content/accessibility/release method, not one visual skin. Bot Abacus remains the user's preferred color/font coordination reference, translated into each product's own palette and type system.
- Issue #340 remains OPEN while StreamPlay/IP Locator equivalent privacy surfaces and lower-investment settings are dispositioned; Main (#350) and API Studio (#351/#353) work are complete.
- Issue #221 remains owner-gated: do not change Main Relay mode, Worker/DO bindings, secrets, WAF, capacity, billing or spending controls without measured proof and separate authorization.
- Issue #219 is not legal clearance; CNIPA remains UNKNOWN.
- Two enabled automations only: Product Execution last produced generic scheduler failure/no deliverable; Weekday UX QA last covered only Main ETA Calculator #250; no Weekly SEO Growth Review was present. GSC/GA4/AdSense low-sample reporting remains monitor-only.

### Immediate continuation
1. Finish StreamPlay #40 exact Preview/screenshot check, then merge and verify its public production host.
2. Complete IP Locator #29 as an independent narrow consent-touch-target PR and verify its own Privacy/GA4 boundaries.
3. Review PR #355 script tutorial for protocol-accurate examples and compatibility limits; merge on exact checks.
4. Continue API Studio P2 #303 only after the above bounded releases; one product-code WIP at a time.
5. Continue the portfolio matrix in priority order; keep DigImg owner gate and HOLD/FROZEN investments intact.

---

## ABSOLUTE LATEST CONTINUATION — 2026-11-30 20:22 Asia/Tokyo

This snapshot supersedes older continuation notes. Exact merged SHA and production proof are now recorded.

### Main and API Studio release — completed
- **Current Main `main` SHA:** `ea207eb675ac4145be071379a5f5d0936708db1b`.
- **PR #353** Workspace Settings / Data & privacy merged at this SHA. It adds accessible persisted Light/Dark choices and a direct privacy/data guide entry without changing consent semantics, request routing, credentials, analytics or Relay behavior.
- Feature exact-head: generic CI #46414067706 SUCCESS (28/28); API Studio Verify/Build #46414067729 SUCCESS (58 output-contract checks; 36/36 Chromium); `apistudio` and `coderkit` previews #141836168408 and #141835731965 SUCCESS. Screenshot artifact #15374459604 manually reviewed at 320/360/390/1440.
- The earlier measured 320px overflow (popup x=-18/-20 while the page itself did not scroll) was fixed with `box-sizing: border-box` and a narrower mobile panel; exact geometry assertions and keyboard/persistence/privacy/zero-Relay tests pass.
- **Merge-SHA checks:** Main CI #46415411025 SUCCESS (28/28); Verify #46415410992 SUCCESS (19/19).
- **Actual standalone Production proof:** run [#46416073732](https://github.com/yqh-core/dev-tools/actions/runs/46416073732) SUCCESS on exact merge SHA `ea207eb`. The workflow's exact-deployment wait passed; `https://apistudio.digdevbox.com` served the merged homepage, privacy boundary and noindex workspace; Production Chromium passed 4/4. Screenshot/trace artifact #15376533114.
- [Issue #340](https://github.com/yqh-core/dev-tools/issues/340) is CLOSED as completed. PR #351 Environment Manage remains production-verified separately (#46411611373, 4/4).

### Current next product slice
- API Studio P2 roadmap [Issue #303](https://github.com/yqh-core/dev-tools/issues/303) remains open. Current bounded improvement: [PR #355](https://github.com/yqh-core/dev-tools/pull/355) expands Guide 03 into a tested scripts/assertions tutorial with actual supported examples, run order, scope and limitations. It is still awaiting exact-head CI/Verify/Preview; do not claim merged or production.
- Read `docs/api-studio/PM_SUPPORT_MATRIX.md` before any compatibility claim. Don't chase Postman feature-count parity; keep the browser-native personal workflow accurate and safe.
- Preserve one shared code WIP. DigImg Tier A remains gated by owner-side Windows Runner security audit A–D; Forge Notes editorial support; StreamPlay/IP Locator selective; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.

### Portfolio and governance
- Ten products share research, accessibility, content and release methods, while retaining their own information architecture, typography, density and brand expression.
- The user's preferred visual reference is bot.abacus.ai: contemporary color/font coordination, calm surfaces, restrained violet/blue/teal accents and readable contrast. Use this as direction, not a literal copy or universal CSS skin.
- Main remains task-first: API, JSON, JWT, Conversion and Network groups; API Studio flagship; API Debugger one-request path; search and full `/tools` catalogue. Broad homepage redesign remains closed.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical checks are release QA, not traffic/revenue evidence.
- Issue #221 remains owner/account-gated; no Main Relay mode, Worker binding, secret, WAF, spend or capacity changes. Issue #219 remains naming-risk review; CNIPA UNKNOWN and no legal-clearance claim.
- Strategy repo PR #27 remains blocked by confirmed C01 baseline assertion gap and UNKNOWN candidate rulings; do not bypass or weaken the governance gate.
- Only Product Execution and Weekday UX QA were observed enabled. Last outputs were generic failure/no deliverable and partial Main ETA #250 review; Weekly SEO Growth Review absent/UNKNOWN.

---
---
---
---
---


---

## AUTHORITATIVE CONTINUATION — 2026-11-30 (latest live state; supersedes earlier snapshots below)

**Main `main` HEAD:** `279376286f4ba3b471f5048bda90412df500e3fd`. **Latest exact Main Production proof:** post-deploy run [#46389184783](https://github.com/yqh-core/dev-tools/actions/runs/46389184783) succeeded on that SHA. Exact build marker, visible hero H1 `Tools for real developer tasks.`, canonical, robots, sitemap, legacy noindex, selected product/tutorial routes and six 1200×630 social cards passed. Main CI #46388600527 and Verify #46388600452 also passed. Homepage visual artifact #15362736464 includes 390×844 mobile and 1440×900 desktop screenshots. Issue #338 is closed.

### Merged code and release facts
- **PR #346** → `ebba379`: deploy-input classifier, saved locale restore, true 10-second exact Pages polling. Its Main production proof is superseded by the newer successful `279` proof above.
- **PR #347** → `117eb8c`: API Studio contextual Copy body / Copy headers. Body copies complete formatted content even when search narrows visible text; headers copy full JSON. Clipboard denial has usable fallback. No re-send, no extra Relay call and no response persistence. Exact CI + Verify passed 35/35 Chromium cases, including light/dark, 320/390/1440, keyboard and no-extra-network checks.
- **PR #342** → `7c2c55b`: `/api-studio/` application shell is `noindex,follow`, excluded from sitemap and has no canonical/hreflang. Historical `legacy/` archive is skipped before current indexed-link redirect checks, avoiding 384 old-link false positives.
- **PR #349** → `2793762`: post-deploy smoke checks out the classifier-selected deployable SHA, not the docs/control workflow trigger SHA. This prevents smoke imports from a non-deployable documentation commit.
- **Production proof for #347 is not yet complete.** API Studio run #46389182262 was deliberately skipped by the exact API Studio change detector because the triggering `279` change did not touch product source. A skipped job is not proof. PR #351 changes API Studio product code; after it merges, its exact custom-host smoke is expected to verify both #347 and #351 together.

### Current open PRs and checks
- **PR #350 — Main privacy settings acceptance**: [PR #350](https://github.com/yqh-core/dev-tools/pull/350), branch `test/consent-responsive-dialog-20261130`, current head `5029da4bbe96862ce7c6de411fc2f2afae693b03`, base `117eb8c`. Exact Verify #46392704371 passed. Full CI #46392704335 was still running grouped E2E checks at this snapshot. Changes are test-only: first-use prompt and native settings dialog at 320/360/390/1440, no overflow, all three actions ≥44px, screenshots, sequential Tab/Shift+Tab order, Escape dismissal and focus restoration. No consent state, GA4 gate, measurement ID or analytics behavior is changed.
- **PR #351 — API Studio environment entry usability**: [PR #351](https://github.com/yqh-core/dev-tools/pull/351), branch `fix/api-studio-environment-entry-accessibility`, current head `b742a21f55822190bcd5c727d66dd11f2ac764ce`, base `2793762`. Adds a 44px Manage target, visible focus, state-aware accessible label, persistent `aria-controls`/`aria-labelledby` relationship and keyboard Space activation. Keeps existing environment/local-storage semantics unchanged. Exact CI #46393292782, Verify #46393292870 and Cloudflare Pages `apistudio` check were still in progress at this snapshot.
- **PR #352 — durable handoff/method refresh**: [PR #352](https://github.com/yqh-core/dev-tools/pull/352), current branch `docs/update-handoff-after-release-fixes-20261130`. Earlier CI #46389933346 and Verify #46389933284 passed, but this documentation refresh must rerun against its updated head. Merge only after its latest checks pass.
- **Issue #340 remains open** until both Main privacy settings and API Studio environment/settings acceptance are complete. PR #350 is Main-only; PR #351 is API Studio-only.

### Exact API Studio mobile-layout diagnosis
- The first #351 revision kept a 44px Manage target but exposed a 6px vertical overflow in the mobile collection sidebar: the first collection row / expanded data-tools root extended beyond the fixed sidebar boundary. This was not horizontal document overflow.
- Root cause: increasing the environment bar control height by 16px while leaving 6px top/bottom environment-bar padding consumed too much of the height-bounded mobile tree region. The final #351 patch keeps the 44px control and changes only mobile `.api-envbar` vertical padding from 6px to 3px, releasing 6px for the tree; the tests retain explicit row/root-vs-sidebar bounds. Verify this exact current head; do not relax the row-boundary assertions.

### Product/portfolio strategy
- Main keeps its five task groups (API, JSON, JWT, Conversion, Network), API Studio as API flagship, API Debugger as quick one-request path, and full `/tools` catalogue. No broad homepage redesign reopening. Improve task-card clarity, real examples and routes when evidence warrants it.
- API Studio remains an independent developer workbench: collection tree, request editor, environment controls and response inspection. Use contextual actions, keyboard focus, compact mobile reflow, readable status/time/size and actionable error states. Do not chase Postman breadth or cloud sync until secure identity/storage/retention/cost design exists.
- Shared quality method does not mean shared visual theme. Main stays light/violet and task-first; API Studio retains its independent workbench identity; each other site must have its own competitor benchmark and art direction.
- DigImg remains blocked by its owner-side Windows Runner security gate. ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes original and tested editorial support. Do not bypass Issue #221 Relay/account/security/cost gates.

### Automation and analytics truth
- Live automation inventory remains exactly two enabled tasks in America/Chicago. Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` ended in a generic failure/no deliverable. Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` reviewed Main ETA Calculator #250 only. Weekly SEO Growth Review is absent from the live inventory; do not claim it ran or recreate it by assumption.
- Low-sample GSC/GA4/AdSense remains monitor-only. Technical route/canonical/robots/sitemap and exact deployment smoke are release engineering gates, not traffic-growth analysis.

### Next execution order
1. Finish PR #350 exact CI and review screenshots; merge if current-head checks are green.
2. Finish PR #351 exact CI/Verify/Cloudflare Preview. Inspect 320/360/390/1440 environment-manager screenshots and confirm Manage 44px, focus/Space, no overflow, collection row/root within sidebar. Merge only when the current head passes.
3. After #351 merge, verify exact `Cloudflare Pages: apistudio` deployment and custom-host Production smoke at `https://apistudio.digdevbox.com`. This is the missing Production proof for #347 plus #351.
4. Close Issue #340 only after both Main and API Studio are verified.
5. Merge this refreshed handoff only after docs PR exact CI/Verify pass. Then resume one bounded task at a time from the ten-site matrix.

### Continuation rules
- Before the next code change, re-read this block, latest Main HEAD, open PR heads and exact workflow runs.
- Mark each item source-verified, CI-verified, Preview-verified or Production-verified; never treat skipped, unrelated or stale-head runs as proof.
- One Main product-code WIP at a time; API Studio may run one separate bounded WIP. Do not bypass security/runner/Relay/production gates.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (post-release-fix reconciliation)

**Current Main source HEAD:** `279376286f4ba3b471f5048bda90412df500e3fd`. This includes the workflow fix that makes production smoke check out the classified deployable SHA. The latest deployable product source under active Production verification is `7c2c55b474e8af3f7699c84cb048be3074b58f02`; do not mark it Production-verified until the exact post-deploy smoke completes.
**Last fully recorded Main Production-verified product-code baseline:** `ebba379173990edb9d77fe59ee5f6612ea20aba8`. Issue #338 is closed based on its exact build marker, rendered H1 and 390/1440 visual evidence. Do not reopen unless a later release breaks that proof.

### Merged work since the previous handoff
- **PR #346** merged as `ebba379`: shared site/deploy-input classifier, persisted locale restoration and real 10-second deployment polling. CI/Verify and Main + API Studio Pages Preview passed. Main Production smoke on the deployable SHA also passed: the live HTML build marker matched `ebba379`, H1 was exactly `Tools for real developer tasks.`, canonical and crawler-facing routes passed, six route social cards returned valid 1200×630 PNG metadata, and visual captures at 390×844 / 1440×900 had no horizontal overflow. Issue #338 closed with the evidence comment.
- **PR #347** merged as `117eb8c2f2e325a0de892dae72b81a97d3bcff9f`: contextual Copy body and Copy headers in API Studio. Exact CI and Verify passed; 35/35 Chromium browser checks passed, including full-body-copy while search is active, header JSON, clipboard denial, no additional Relay requests, keyboard activation, light/dark screenshots and 320/390/1440 reflow. Production proof for exact API Studio deployment SHA `117eb` is still pending in run #46387500136; a later API Studio smoke triggered by `7c2` skipped its production step because no API Studio source changed in that later commit, so do not use that skipped job as proof for #347.
- **PR #342** merged as `7c2c55b474e8af3f7699c84cb048be3074b58f02`: `/api-studio` app shell remains `noindex,follow`, excluded from sitemap and without canonical/hreflang. The internal redirect audit excludes only the archived `legacy/` directory before scanning, avoiding 384 false positives from historical noindex pages while still checking current indexed pages. CI/Verify passed. Main post-deploy smoke for `7c2` is still running in #46388535376; require its exact deployment result.
- **PR #349** merged as `279376286f4ba3b471f5048bda90412df500e3fd`: post-deploy production smoke now checks out `needs.detect-site-changes.outputs.deploy_sha`, not the triggering workflow commit. New regression test locks checkout and TARGET_SHA to the same classified deployable commit. CI/Verify and both Cloudflare Preview checks passed before merge. This fixes the docs-only trigger / missing deployment helper false failure. Main verify after merge passed; Main CI and the corresponding deployment/status checks were still active at this handoff.

### Active focused UX work
- **PR #350** — Main privacy consent/settings responsive acceptance. Branch `test/consent-responsive-dialog-20261130`, head `4fc2d18dc277ff8453c4bba8cd366882e8f8fe78`, based on `117eb`. The first 320/360/390/1440 geometry + keyboard test build passed; exact Verify #46388556060 passed. CI #46388555945 was still running its full Main E2E groups. The two earlier CI failures were corrected: supply Playwright `testInfo` to the dialog test, and add required parentheses around the geometry callback. No consent behavior, stored values, measurement IDs or analytics requests were changed. Update/rebase to current Main before merge if required, then review screenshot artifacts.
- **PR #351** — API Studio environment-management entry accessibility. Branch `fix/api-studio-environment-entry-accessibility`, current head `8b07ef45bdc951f3acffea801372556ef3b04182`, based on Main `2793762`. Raises the Manage control from 28px to 44px, adds focus ring and explicit accessible name/`aria-controls`, gives the panel a stable id, and tests 320/360/390/1440, no overflow, Space activation, expanded state and panel visibility. Initial lint-only failure was caused by one extra blank line; fixed in current head. New exact CI #46389264983 and Verify #46389265057 were running; merge only after terminal success and screenshots.
- **Issue #340 remains open** until both Main consent and API Studio settings/environment acceptance are proven. PR #350 is Main-only; PR #351 is API Studio-only. No forced theme redesign.

### Production verification and exact run refs
- Main exact production smoke on `ebba379`: #46386442540 success; exact Pages Coderkit deployment check #46386442609 success; visual artifact #15360937394. Build marker / hero H1 / canonical / sitemap / robots / social cards all passed.
- Main run for `7c2c55` is #46388535376 (still in progress at handoff); deployable target from the classifier must be recorded from its job outputs. Main CI #46388034531 passed; Verify #46388034537 passed.
- API Studio response-copy commit `117eb`: production smoke #46387500136 remained in progress while waiting for exact API Studio Pages deployment; exact API Studio Pages check `8b410e2a-1421-4b20-9ee7-fc6568fa893a` remained in progress. No Production claim for response copy until this exact smoke passes.
- API Studio and Main Pages Preview on PR #350: both Coderkit and API Studio Preview had succeeded; Main Verify passed, CI still in E2E at handoff.
- Main/API Studio build checks after PR #349 commit `2793762` were still running; exact Main Verify #46388600452 passed.

### Competitor pattern audit converted to implementation rules
- **Abacus AI Bot:** current homepage leads with a task question, concrete action categories, example prompts, and a live session/result preview. Apply the same *task-first + demonstrable output* principle to Main landing sections and API Studio onboarding; do not copy its colors or product shell.
- **GitHub Primer:** treat color, typography, components and workflow patterns as one system; build accessible focus, empty/loading/error states and responsive component patterns, but preserve each product's own visual identity.
- **JetBrains IntelliJ:** docked and named tool windows, distinct editor/sidebar/status regions, contextual actions and a compact mode show how complex workbenches can stay navigable. Apply to collection tree, request editor, environment controls and result panel; do not copy dense desktop-only dimensions to mobile.
- **Postman:** response viewer exposes body, headers, cookies, status, size, response time, search/filter and test results, with refresh of tests without resending requests. Prioritize task-critical response inspection/reuse before adding breadth.
- **Hoppscotch:** explicit response copy and download, visible headers and raw/preview modes reinforce the value of putting actions beside the response object. Our Copy body/headers implementation follows this interaction principle, with complete-source semantics and no hidden network work.
- Reference URLs and detailed acceptance are in `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md` §14.

### Automation and measurement snapshot
- Live inventory remains exactly two enabled automations in America/Chicago. Product Execution (`6b07931a698c8191a5a948c912d627ba`) last run `87c53430-1df0-8330-9bf2-bc2b93c7624c` was a generic failure/no deliverable. Weekday UX QA (`6b07931b2678819186ee54e818945c69`) last run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` reviewed Main ETA Calculator #250 only. Weekly SEO Growth Review remains absent from live inventory; do not claim or recreate it.
- Low-sample GSC/GA4/AdSense stays monitor-only. Technical route/canonical/robots/sitemap and exact production deployment checks remain release engineering gates, not traffic-growth analysis.

### Next execution order
1. Finish exact production smoke for Main `7c2c55` and API Studio response-copy `117eb`; if a deployment check is waiting, inspect the exact Cloudflare event and target SHA rather than accepting an unrelated green Preview.
2. Finish PR #350 full CI and rebase/update against current Main; review 320/360/390/1440 prompt + dialog screenshots, then merge.
3. Finish PR #351 full CI + standalone API Studio Verify + Pages Preview; inspect four viewport screenshots and confirm 44px Manage action, keyboard Space and no overflow, then merge and run exact custom-host smoke for its merge SHA.
4. Close Issue #340 only when both product surfaces satisfy their tests and privacy/environment storage boundaries remain clear.
5. Resume ten-site portfolio matrix with one bounded task per site; no broad Main redesign, no HOLD/FROZEN reactivation without evidence and no DigImg runner gate bypass.

### Handoff rules
- Re-read this block, current Main HEAD, open PRs and exact CI/Verify/Pages/Production refs before making more source changes.
- Distinguish source-verified / CI-verified / Preview-verified / Production-verified. A skipped job is not Production proof; a green Preview is not a Production deploy.
- One Main code WIP at a time; API Studio may have one independent bounded WIP. Never bypass Relay/account/security/runner gates or production smoke.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (response-copy WIP and release-state reconciliation)

**Main branch HEAD at this handoff:** `97fa9bba205385d7d0fd90cc1b0d0786106df5b6`.
**Last fully recorded Main Production-verified product-code baseline:** `8ac81527a9de87f6de8d5e4c87ce3604445019c8`. Do not treat `97fa9bb` as Production-verified until the exact Pages build marker, visible hero H1 and post-deploy browser smoke pass.
**API Studio latest recorded custom-host Production smoke before this WIP:** run [#46350825292](https://github.com/yqh-core/dev-tools/actions/runs/46350825292), 4/4 on `https://apistudio.digdevbox.com`; the new response-copy PR has not yet passed CI/Verify or Production smoke.

### Active GitHub work — reconciled against live refs
- **PR #347 — API Studio response copy:** open, branch `feat/api-studio-response-copy-20261130-b7d4`, exact head `d6ae834912f125fe0128812429a9b4af63852bcc`, based on Main `97fa9bb`. Adds contextual Copy body / Copy headers. Body copy uses the complete formatted response source, independent of active body-search filtering; headers copy the full JSON map. Clipboard success/failure uses the existing banner. Two Playwright tests cover complete data, zero additional `/api/apiproxy` calls, clipboard denial, 320/390/1440px reflow, 44px controls and keyboard activation. Exact Verify run [#46384972933](https://github.com/yqh-core/dev-tools/actions/runs/46384972933) and CI run [#46384972936](https://github.com/yqh-core/dev-tools/actions/runs/46384972936) were **in progress at handoff**. No merge or Production result is claimed.
- **PR #346 — release classifier, locale restoration and exact deployment polling:** open, branch `fix/release-and-classifier-regressions-20261130`, head `7a97b533839b8bfc34345a5c0b308c57bc152fcb`, base `97fa9bb`. It addresses Issues #343/#344/#345: classify actual site-output inputs separately for Main and standalone API Studio; restore valid saved `en`/`zh` preference; reinstate the 10-second exact Pages polling delay with a deterministic injected-sleep test. Merge only after exact-head CI/Verify and appropriate release checks.
- **PR #342 — app-shell index disposition and redirect-hop cleanup:** open, head `1016fd37c860e5ddb63af5e70a307902978a33de`. Its latest recorded Cloudflare Pages Coderkit check reported Build failed. Diagnose and rerun Preview; do not merge based only on code review or another PR's green checks.
- Main homepage task-first H1 (`Tools for real developer tasks.` / `面向真实开发任务的工具。`) is in the `97fa9bb` source line and Issue #332 is closed, but Issue #338 remains open because exact production delivery proof was inconsistent. Post-deploy run [#46370989831](https://github.com/yqh-core/dev-tools/actions/runs/46370989831) failed after polling 90 times in about 37 seconds; the live H1 was correct while the exact build-SHA marker had not appeared. The exact Pages check completed after that smoke timed out. PR #346 repairs the polling interval; rerun the smoke and close #338 only when exact marker + actual H1 + browser evidence agree.
- API Studio Issue #331 (Collection empty-state mobile clipping) and Main Issue #332 are closed. Issue #340 (consent/settings presentation) remains open and non-blocking. Keep security issues #195/#259 evidence-led: no broad CSP/CORS or Cloudflare header changes until source and real consumers are mapped.

### API Studio source-of-truth and product direction
- API Studio is the independent tenth product at `https://apistudio.digdevbox.com`; its response viewer already has status, timing, full-body size, searchable formatted body, response headers, assertions and retry/error-origin distinction.
- PR #347 is a focused task-quality improvement. Do not broaden it into protocol expansion, response persistence, analytics, auth changes, request-history schema changes or automatic retry.
- Keep its workbench professional and task-first: docked/collapsible collection tree, visible request labels, clear method/URL/body hierarchy, contextual result actions, distinct status/latency/size metadata, helpful empty/error/success states, useful keyboard focus and 44px mobile actions. Light neutral/violet marketing surface; dark-capable workbench; no generic portfolio-wide skin.
- Keep API Studio's commercial work owner-gated: Issue #221 remains a no-go for shared Main Relay, billing/WAF/secrets or wider Relay activation absent account capacity, spend, cross-path and rollback evidence.

### Homepage, ten-product portfolio and release order
1. Finish PR #347 exact-head CI/Verify, inspect the response-copy screenshots and test results, then merge only when the checks are terminal-success. After merge, confirm the exact `Cloudflare Pages: apistudio` deployment and custom-host Production smoke; record the exact merge SHA and do not equate Preview with Production.
2. Finish PR #346 and rerun Main exact-SHA post-deploy smoke. Verify `digdevbox-build-sha`, the English/Chinese rendered H1, saved locale after reload, 320/390/1440 responsive behavior and exact `Cloudflare Pages: coderkit` check. Resolve Issue #338 only from that evidence.
3. Diagnose PR #342's Cloudflare Preview build failure separately; preserve `/api-studio/` application-shell `noindex,follow`, sitemap exclusion and avoid adding canonical/hreflang to the client-rendered app shell.
4. Continue Issue #340 for consent/settings presentation as the next Main/standalone settings UX audit after the current release work; keep the consent surface non-blocking, Accept/Reject equally clear, keyboard/focus and persistence covered.
5. Continue the ten-product sequence from `DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md`. The shared method does not imply a shared theme. DigImg stays blocked by its owner-side Windows Runner gate; ImageForge/Draw and DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes original, tested editorial support.

### Automation and analytics audit — actual live inventory
- Exactly two enabled automations were returned by live `peek`: Product Execution (`6b07931a698c8191a5a948c912d627ba`) and Weekday Product UX QA (`6b07931b2678819186ee54e818945c69`); both retain America/Chicago and existing schedules.
- Product Execution latest recorded run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with `There was a problem with your scheduled task.` and produced no product result. Treat as failed/no deliverable, not a completed execution.
- Weekday UX QA latest completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator Issue #250 only; it is not evidence that API Studio or all ten sites were reviewed.
- Weekly SEO Growth Review was absent from the current live automation inventory. Its existence/state is unknown; do not recreate it or claim a run. GitHub technical crawl is a release gate, not an SEO growth report.
- Low-sample GSC/GA4/AdSense remains monitor-only. Reopen only after a meaningful data window or a material indexing/ad-serving incident. Continue technical route, canonical, sitemap, privacy and post-deploy smoke checks as engineering release gates.

### Handoff rules
- This block supersedes older status snapshots below. Before every new code change, read this block, the execution control board, current open PRs and the latest exact workflow refs. Update this block after each meaningful merge or release.
- Record facts by evidence class: source-verified, exact-head CI-verified, Preview-verified, Production-verified, externally UNKNOWN and owner decision pending.
- One Main product-code WIP at a time; API Studio can run a separate bounded WIP when it does not overlap the Main work. No security, runner, spend, secrets, production config or deployment-gate bypass.
- Main homepage broad redesign is not reopened. Preserve the five existing task groups (API, JSON, JWT, Conversion, Network), API Studio as the API flagship, API Debugger as the quick one-request path and the full `/tools` catalogue. Promote a small set of tools only when the task is mature, reliably useful and demonstrable.

---
## CURRENT CONTINUATION OVERRIDE — 2026-11-30 (after portfolio UX method merge)

**Main repository HEAD:** `7c03653556d1d4c4a036256b9eb4ea90ad192709` (CI-only detector allowlist follow-up).
**Main Production-verified product-code SHA:** `8ac81527a9de87f6de8d5e4c87ce3604445019c8`.

### Main production delivery
- [PR #324](https://github.com/yqh-core/dev-tools/pull/324) merged the archive-wide legacy mixed-content remediation: the obsolete IE<9 HTTP html5shiv/respond.js block was removed from **163 legacy HTML pages**. Archive-wide regression test remains enabled. Page body, title/description, canonical/OG, routes and `/legacy/*` `noindex, follow` were preserved.
- Main merge-SHA CI [#46356217656](https://github.com/yqh-core/dev-tools/actions/runs/46356217656) SUCCESS; Verify [#46356217647](https://github.com/yqh-core/dev-tools/actions/runs/46356217647) SUCCESS; Production post-deploy smoke [#46356523042](https://github.com/yqh-core/dev-tools/actions/runs/46356523042) SUCCESS; homepage visual at 390px/1440px passed.
- Nine-site Production technical crawl [#46356523036](https://github.com/yqh-core/dev-tools/actions/runs/46356523036) SUCCESS: all nine site crawls and aggregate quality gate passed. This is release QA, not traffic growth.
- Direct Production spot-checks of `/legacy/aesencrypt/`, `/legacy/htmlfromcsv/`, `/legacy/random/` returned expected pages; sampled legacy noindex headers remained.
- Security issue #195 remains open for CORS provenance and CSP consumer mapping; #259 remains open for coordinated accessibility. Wildcard ACAO source remains UNKNOWN. No global CSP/CORS or Cloudflare changes.

### Ten-product UX/content program
- [Issue #325](https://github.com/yqh-core/dev-tools/issues/325) is active program. [PR #326](https://github.com/yqh-core/dev-tools/pull/326) MERGED at `03e7dd5b40414a09a8f7c1ecc10d0eb0b15c8706`.
- Durable method: `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md`. Site-by-site identity/priority matrix: `strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md`.
- Method covers homepage first fold, task discovery, tool input/action/output hierarchy, settings/cookie consent, accessibility and responsive QA, concise professional copy/tutorials, Forge Notes reproducible editorial, competitor translation and exact-SHA release evidence.
- Competitor patterns: GitHub Primer for hierarchy/accessibility; JetBrains for docked work surfaces/context actions/settings; Abacus.AI Bot for task-led examples and result storytelling. Keep the ten brands visually distinct.
- Main preserves five task groups (API, JSON, JWT, Conversion, Network), API Studio as API flagship, API Debugger quick one-request path, search and full `/tools` catalogue. Broad homepage redesign remains closed.
- Screenshot review: Main H1 `Free Online Developer Tools` is accurate but generic; #332 proposes a bounded English/Chinese copy improvement while retaining subtitle, metadata and layout. API Studio Production screenshot shows a small mobile Collection empty-state clipping issue tracked in #331.

### API Studio CI and product state
- API Studio is live independently at `https://apistudio.digdevbox.com`. Issue #214 CLOSED. Latest product-code Production smoke #46350825292 passed 4/4 on product SHA `951790f0b12089bd65b10f2ff0f286177aed45f8`.
- Shared SQLite-backed Relay limiter is enabled on independent `apistudio` only; Main `coderkit` remains local mode. Issue #221 remains open for account capacity/spend, second-network cross-path, bounded multi-IP, deployed lease/expiry and rollback evidence.
- Workflow false-wait bug: [PR #328](https://github.com/yqh-core/dev-tools/pull/328) merged at `ef6b8bae63d71196d7fd26ea8a861a6d6114c50e`; Issue #327 CLOSED. Detector now inspects the exact Verify commit. API smoke run [#46357796782](https://github.com/yqh-core/dev-tools/actions/runs/46357796782) completed SUCCESS with `production-smoke` skipped, confirming an unrelated CI/workflow commit no longer waits for a historical product SHA.
- Follow-up [Issue #329](https://github.com/yqh-core/dev-tools/issues/329) / [PR #330](https://github.com/yqh-core/dev-tools/pull/330) **MERGED** at `7c03653556d1d4c4a036256b9eb4ea90ad192709`; Issue #329 CLOSED. It adds `src/themes/api-studio.ts` to the exact changed-file allowlist and adds a regression assertion. Exact-head Verify #46357598683 and CI #46357598708 passed. The Pages preview check was still pending at merge, but no product UI/build asset or production setting changed. Merge-SHA API Studio detector run #46358590418 SUCCESS; `production-smoke` correctly SKIPPED for this scripts-only commit.
- Production screenshot issue [#331](https://github.com/yqh-core/dev-tools/issues/331): Collection sidebar empty-state text clipped at 320/390px. Preserve 44px controls, keyboard tree semantics and no automatic Relay dispatch.

### Automation and analytics
- Product Execution ID `6b07931a698c8191a5a948c912d627ba`: enabled, daily-flexible, America/Chicago; latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable.
- Weekday Product UX QA ID `6b07931b2678819186ee54e818945c69`: enabled, Mon–Fri flexible, America/Chicago; latest completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered older Main ETA #250 only.
- Both prompts refreshed to reference #325 and new method; IDs, enabled states, schedules, timezone unchanged. No manual runs.
- Weekly SEO Growth Review absent from live inventory; existence/state unknown; do not recreate.
- Low-sample GSC/GA4/AdSense is monitor-only. Revisit only after meaningful data accumulation or a material indexing/ad-serving incident.

### Cross-repo control PR
- `digdevbox-design-system` [PR #27](https://github.com/yqh-core/digdevbox-design-system/pull/27) upgrades the existing v1.3 acceptance standard to v1.4 and reconciles START_HERE/control board/automation register to current facts.
- Its audit-gate `enforce-gate` failed on pre-existing A0/A4/A5/P0 historical evidence documents (BASE-01/SCOPE-01/STR-01). Unit tests, gate fixture clean and selfcheck passed. None of those historical files is changed by PR #27; do not bypass the gate. The new v1.4 standard and current handoff should remain reviewable; resolve the separate historical evidence wording before merging that PR.

### Current next actions
1. Finish merge-SHA CI/Verify #46358569882 / #46358569795 and post-deploy smoke #46358590485; confirm API Studio skip behavior remains green.
2. Implement Main homepage H1 copy #332 as a narrow bilingual copy-only slice; preserve SEO title/description/canonical, search, demo, featured groups and catalogue.
3. Implement API Studio mobile Collection empty-state clipping #331 as a separate product-code WIP after #330.
4. Continue #195/#259 source-backed CSP/CORS/accessibility work only with a proven response source and compatible browser regression matrix.
5. Use #325 for the next one-at-a-time product/site UX review; no simultaneous ten-site reskin.

The historical snapshots below are retained for chronology and are superseded by this continuation override.

---
# AUTHORITATIVE DEVELOPER HANDOFF — 2026-11-30

## AUTHORITATIVE PRODUCTION CHECKPOINT — after API Studio PR #322 (2026-11-30)

**Current Main / Production-verified code SHA:** `951790f0b12089bd65b10f2ff0f286177aed45f8`.

### Delivered and closed
- [PR #322](https://github.com/yqh-core/dev-tools/pull/322) **MERGED**; [Issue #321](https://github.com/yqh-core/dev-tools/issues/321) CLOSED.
- Feature head: `338e87f5d07e34e7a5833cec122fb25bd7560f9f`; merge SHA: `951790f0b12089bd65b10f2ff0f286177aed45f8`.
- API Studio single-request failures now distinguish browser-to-Relay network failure, Relay HTTP response and unreadable successful Relay response. Local validation stays local; upstream HTTP responses remain in the normal Response panel. Retry remains manual and only appears for the existing retryable status/network cases.
- Error-origin metadata is transient UI state only. No request-history/backup schema, Relay payload, Workers/DO behavior, Cloudflare setting, secret policy or analytics path was changed.
- First-request guide now explains Relay-vs-upstream status and safe manual retry.

### Exact-head evidence
- Feature-head generic CI [#46349729728](https://github.com/yqh-core/dev-tools/actions/runs/46349729728) SUCCESS; Verify [#46349729737](https://github.com/yqh-core/dev-tools/actions/runs/46349729737) SUCCESS, API Studio product browser acceptance **33/33**.
- Merge-SHA Main CI [#46350435910](https://github.com/yqh-core/dev-tools/actions/runs/46350435910) SUCCESS: lint, Relay/DO lint, no-deploy Worker bundle, unit tests, typecheck, build and **188/188** targeted Chromium E2E. The E2E set includes the five new Relay-origin/local-validation/manual-retry cases.
- Merge-SHA Main Verify [#46350435890](https://github.com/yqh-core/dev-tools/actions/runs/46350435890) SUCCESS: Main typecheck/build, standalone API Studio product build, **33/33** API Studio browser checks, output-contract validation and artifact uploads.
- CoderKit Pages deployed the exact merge SHA successfully. API Studio Pages also had an exact-SHA successful deployment followed by the custom-host smoke below.
- API Studio custom-host production smoke [#46350825292](https://github.com/yqh-core/dev-tools/actions/runs/46350825292) SUCCESS, **4/4** browser checks at `https://apistudio.digdevbox.com`: homepage, privacy page, noindex `/app/` workspace and no automatic request dispatch. Production screenshot/trace artifact [#15346510670](https://github.com/yqh-core/dev-tools/actions/runs/46350825292/artifacts/15346510670).
- Main Post-deploy SEO smoke and responsive visual [#46350825163](https://github.com/yqh-core/dev-tools/actions/runs/46350825163) SUCCESS. Production homepage captured at 390px and 1440px; no horizontal overflow, primary CTA remains 44px and consent panel does not overlap the hero/demo. Screenshots/geometry artifact [#15346480806](https://github.com/yqh-core/dev-tools/actions/runs/46350825163/artifacts/15346480806).
- Nine-site production technical crawl [#46350825207](https://github.com/yqh-core/dev-tools/actions/runs/46350825207) SUCCESS; all nine site jobs and aggregate **Enforce production SEO crawl quality gates** passed. Evidence artifacts: Main [#15346492144](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346492144), DigImg [#15346570472](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346570472), IP Locator [#15345619657](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15345619657), StreamPlay [#15346436672](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346436672), ImageForge [#15345569997](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15345569997), TTS Reader [#15345838861](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15345838861), Fangdai [#15346600895](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346600895), Geek Typing [#15346187290](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346187290), Forge Notes [#15346117493](https://github.com/yqh-core/dev-tools/actions/runs/46350825207/artifacts/15346117493).

### Deployment observation
A second Cloudflare Pages `apistudio` check-run for the same source SHA (`141625603320`, started 2026-11-30 04:09:16 UTC) completed successfully at 2026-11-30 04:16:01 UTC. It was a duplicate/rebuild check for the same source, not a new code change. The earlier exact-SHA deployment and 4/4 custom-host production smoke had already passed; the duplicate check is now also green.

### Next execution order
1. **One Main hardening WIP: [Issue #195](https://github.com/yqh-core/dev-tools/issues/195).** Start with read-only, URL/resource-level evidence: trace the production wildcard CORS source, map legitimate cross-origin consumers, inspect effective CSP consumers and remove the known plain-HTTP compatibility script references from the three intentionally noindex legacy pages only after verifying replacements/removal safety. Preserve noindex. Do not loosen CSP, add broad wildcards, change Cloudflare settings or alter response headers until provenance and browser consumers are proven.
2. Keep the overlapping accessibility findings in [Issue #259](https://github.com/yqh-core/dev-tools/issues/259) linked but do not open parallel Main implementation work. Reconcile exact form labels, heading order, main landmark and legacy-route disposition during a single evidence-based pass.
3. Keep [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) owner-gated: no shared Relay enablement on Main `coderkit`, billing/WAF/secret changes or load test until account capacity, same-IP cross-path, bounded multi-IP and lease/rollback evidence is approved.
4. API Studio #303 remains the P2/P3 product roadmap; only open the next code WIP after the current work is closed and only for a reproducible user task. No broad homepage redesign, feature-count expansion or unsupported protocol parity.
5. Preserve portfolio boundaries: DigImg #41 remains blocked on owner-side Windows Runner security A–D; ImageForge/Draw/TTS Reader HOLD; Fangdai maintenance-only; Geek Typing frozen; StreamPlay/IP Locator selective; Forge Notes editorial support.

A nine-site technical crawl is release QA, not an organic-traffic/growth claim. Low-sample GSC/AdSense remain monitor-only. The older baseline below is historical and must not supersede this checkpoint.

## Historical production baseline — before PR #322

- **Main SHA / Production-verified product-code SHA:** `bf4102e8657c31e87827c93c6266088a88df0b6d`.
- **Main generic CI:** [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339) SUCCESS — lint, Relay/DO lint + no-deploy bundle, unit tests, typecheck, Main build, targeted tool-page E2E and screenshot/artifact uploads all passed.
- **Main independent Verify:** [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370) SUCCESS — build/typecheck, independent API Studio product build, 29/29 product browser acceptance and artifacts passed.
- **API Studio production smoke:** [#46347176944](https://github.com/yqh-core/dev-tools/actions/runs/46347176944) SUCCESS for exact SHA `bf4102e8657c31e87827c93c6266088a88df0b6d`; exact `Cloudflare Pages: apistudio` deployment passed, custom host homepage/privacy/noindex workspace markers passed, Production Chromium browser checks **4/4**, screenshots/traces artifact [#15344751501](https://github.com/yqh-core/dev-tools/actions/runs/46347176944/artifacts/15344751501).
- **Main post-deploy smoke + homepage visual:** [#46347176933](https://github.com/yqh-core/dev-tools/actions/runs/46347176933) SUCCESS, including live 390px/1440px captures and geometry checks.
- **Nine-site production technical crawl:** [#46347176935](https://github.com/yqh-core/dev-tools/actions/runs/46347176935) SUCCESS; all nine site crawl jobs and the aggregate evidence/quality gate passed. This is technical release acceptance, not a growth metric or reason to resume low-sample SEO reporting.

## Latest product deliveries

### API Studio — Collection tree keyboard navigation
- [PR #316](https://github.com/yqh-core/dev-tools/pull/316), [Issue #315](https://github.com/yqh-core/dev-tools/issues/315), merged at `8fc1ec7` and Production verified. Collection/Folder/Request tree supports managed focus, arrow/Home/End, Left/Right expand/collapse, Enter/Space, type-ahead and ARIA hierarchy/sibling metadata. Existing storage/request model unchanged; navigation sends no Relay request.

### API Studio — searchable response-body inspection
- [PR #319](https://github.com/yqh-core/dev-tools/pull/319), [Issue #318](https://github.com/yqh-core/dev-tools/issues/318), merged at `bf4102e8657c31e87827c93c6266088a88df0b6d` and Production verified.
- Reuses tested shared `searchBody`, `utf8Bytes`, `formatBytes`; case-insensitive line search; matched/total lines and occurrence count; no-match; clear-to-restore; query resets on new response/request selection.
- `full body` size is the UTF-8 byte count of the complete formatted, post-redaction response body, not wire `Content-Length`. Search only reads content after `redactAuthSensitiveText`; assertions continue using the original response. Filtering does not mutate request/response/history/assertions or send a Relay request.
- Feature-head CI [#46345561829](https://github.com/yqh-core/dev-tools/actions/runs/46345561829) and standalone Verify [#46345561821](https://github.com/yqh-core/dev-tools/actions/runs/46345561821) SUCCESS; 29/29 browser tests. Exact Main merge-SHA CI/Verify and Production smoke also passed above.

## Historical long-term execution memory — before PR #322

- **Current handoff branch/PR:** [PR #320](https://github.com/yqh-core/dev-tools/pull/320), branch `docs/2026-11-30-handoff-after-response-search-merge`, based on current Main `bf4102e8657c31e87827c93c6266088a88df0b6d`. Its Verify [#46347046379](https://github.com/yqh-core/dev-tools/actions/runs/46347046379) SUCCESS; CI [#46347046364](https://github.com/yqh-core/dev-tools/actions/runs/46347046364) was still running its existing targeted tool-page E2E at the time of this refresh. Re-read this exact head before merge.
- Stale-base PR #317 was closed as superseded by #320; content was carried forward on a clean branch based on current Main.
- Main broad homepage redesign is closed. #257 privacy/consent layout fix and #258 task-led homepage walkthrough are merged; production responsive visual baseline passed. Do not repeat a broad reskin.
- Ten products share one evidence-led UX/release method, not one visual template. Preserve each brand's typography, color, information density and audience.
- Portfolio guardrails: DigImg #41 blocked on owner-side Windows Runner security A–D; ImageForge/Draw/TTS Reader HOLD; Fangdai maintenance-only; Geek Typing frozen; StreamPlay/IP Locator selective; Forge Notes editorial support.
- Automation reality: Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable; weekday Product UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA #250 only; Weekly SEO Growth Review absent from current live inventory (existence/state unknown). No manual reruns or schedule changes.
- SEO/GSC/AdSense low samples remain monitor-only. Production technical crawls are release gates, not recurring low-value growth reporting.

## Previous next-work sequence — superseded by the authoritative checkpoint above

1. Finish PR #320 exact-head CI; merge only when its latest CI/Verify are terminal-success.
2. Continue API Studio #303 P2/P3 from reproduced user tasks: response/error comprehension, clear recoverable failure states, retry semantics and concise protocol-accurate tutorials. Avoid feature-count expansion without a clear user task.
3. Keep #221 Relay account spend/capacity, same-real-IP cross-path, separate multi-IP distribution, four-lease/20-second expiry and rollback decisions separate and owner-gated. Main `coderkit` remains local mode until those gates pass.
4. Then choose one other ACTIVE portfolio product for one scoped product-quality improvement; inspect current branch/issues/deployment SHA first.
5. After every material change, record exact Main/feature SHA, CI/Verify, Preview vs Production, regression artifacts, remaining blockers and next owner action.

---
## Historical handoff snapshots

All older dated snapshots below are retained for chronology. They do not supersede the authoritative production baseline or current execution order above.

Historical handoff snapshots below are retained for chronology; they do not override this checkpoint.

---

---

# LIVE DEVELOPER HANDOFF — 2026-11-30 (authoritative over older snapshots below)

- **Current repository main SHA:** `748316475dfd1debef05a29cc6dcda3c002209d8` (includes the documentation-only PR #310 merge). **Latest deployed product/code baseline:** `67e5f1f6321dba8028b603005ec4d63b13f12f84`; PR #310 changed only long-term operating memory, not site code or production assets.
- **Latest merged product slice:** API Studio request-history JSON sensitive-field redaction, [PR #307 MERGED](https://github.com/yqh-core/dev-tools/pull/307), merge SHA `10ec572bc42e2341e86ca70fb57d005634dd0af6`; [Issue #306 CLOSED](https://github.com/yqh-core/dev-tools/issues/306). Full delivery record: `ops/engineering-sessions/2026-11-30-api-studio-request-history-privacy-delivery.md`.
- **Latest Main visual slice:** [PR #309 MERGED](https://github.com/yqh-core/dev-tools/pull/309) at main `bf7a17ad3381fac2db8d94cf552bc8a23acfd16a`. Sidebar hero gradient/waves now use Main semantic violet palette; only SVG colors and a palette regression test changed. Exact-head CI #46290255294 SUCCESS (27/27), Verify #46290255298 SUCCESS (19/19), CoderKit and API Studio Pages checks SUCCESS. Screenshot artifact #15321992089 reviewed at desktop expanded/collapsed and mobile 390px.
- **API Studio #307 exact feature-head checks:** CI [#46288434705](https://github.com/yqh-core/dev-tools/actions/runs/46288434705) SUCCESS: 130 test files / 1,496 unit tests and 188 Chromium E2E. API Studio Verify [#46288434714](https://github.com/yqh-core/dev-tools/actions/runs/46288434714) SUCCESS: 58 output-contract checks and 28 product Chromium E2E. Merge-SHA Verify #46289266633 SUCCESS (19/19), general CI #46289266596 SUCCESS (27/27). Both Pages checks for `coderkit` and `apistudio` completed on merge SHA `10ec572`; Pages URLs are not custom-host production proof.
- **Main production-gate repair:** [PR #312 MERGED](https://github.com/yqh-core/dev-tools/pull/312) at `820b7e6cd9c2c3616a8e333c7109a6e143fdf69b`; [Issue #311 CLOSED](https://github.com/yqh-core/dev-tools/issues/311). Exact-head CI #46330061176 SUCCESS (27/27), Verify #46330061182 SUCCESS (19/19). Both `post-deploy-seo-smoke.yml` and `seo-production-crawl.yml` now match exact-SHA `Cloudflare Pages: coderkit`, with legacy generic-name compatibility and no acceptance of `apistudio`; Percentage Calculator title and sequential-adjustment copy markers match production. On merge SHA, Post-deploy SEO Smoke [#46331466276](https://github.com/yqh-core/dev-tools/actions/runs/46331466276) SUCCESS (production-smoke 5/5; homepage visual 12/12), and SEO Production Crawl [#46331115642](https://github.com/yqh-core/dev-tools/actions/runs/46331115642) SUCCESS (all nine site crawls completed; final quality gate 6/6). Production screenshot artifact [#15337872845](https://github.com/yqh-core/dev-tools/actions/runs/46331466276/artifacts/15337872845) retained.
- **Long-term memory sync:** [PR #310 MERGED](https://github.com/yqh-core/dev-tools/pull/310) at `748316475dfd1debef05a29cc6dcda3c002209d8`. Final feature-head CI #46334196844 SUCCESS (27/27), Verify #46334196790 SUCCESS (19/19), and both CoderKit and API Studio Pages Preview checks SUCCESS. It synchronizes `DEVELOPER_HANDOFF.md`, the execution control board, the 90-day roadmap and the dated engineering-session log.
- **API Studio custom Production host smoke:** [PR #313 MERGED](https://github.com/yqh-core/dev-tools/pull/313) at `67e5f1f6321dba8028b603005ec4d63b13f12f84`; [Issue #308 CLOSED](https://github.com/yqh-core/dev-tools/issues/308). Feature-head `12160a143e6589dce4d4ceb11f7dc390fdcc71d2` CI #46331331698 SUCCESS (27/27), Verify #46331331771 SUCCESS (19/19). Actual custom-host workflow [#46332596012](https://github.com/yqh-core/dev-tools/actions/runs/46332596012) SUCCESS (15/15): exact-SHA `Cloudflare Pages: apistudio` wait passed, `https://apistudio.digdevbox.com` homepage/privacy/workspace markers passed, and Playwright production acceptance was 4/4. It verified seven public canonical routes, robots/sitemap, Guide 04 privacy boundary, `/app/` noindex/empty state, 1440/390/320 widths and no `/api/apiproxy` request on first open. Artifact [#15338439181](https://github.com/yqh-core/dev-tools/actions/runs/46332596012/artifacts/15338439181) has five screenshots; desktop/mobile homepage and desktop/mobile/320px workspace captures were manually inspected. No real Send or Cloudflare/Relay setting changes were performed.
- **API Studio — by DigDevBox:** independent tenth product, Production host `https://apistudio.digdevbox.com`. Main `coderkit` Relay remains local; independent `apistudio` project Relay uses shared SQLite DO mode. Issue [#221](https://github.com/yqh-core/dev-tools/issues/221) remains open for actual spend/alerts/usage bounds, same-real-IP across paths, bounded multi-IP, deployed four-lease/20-second expiry and rollback evidence. No load tests or account setting changes before limits and owner authorization.
- **API Studio 90-day task backlog:** [Issue #303](https://github.com/yqh-core/dev-tools/issues/303). Product includes request/response, collections/folders/environments, auth, assertions/scripts, collection runner, Request History, Postman/OpenAPI import, conflict-aware safe OpenAPI refresh, backup/restore and five guides. Homepage walkthrough is illustrative/sample-only and makes no live request. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before script feature work; some `pm.*` APIs are partial/unsupported and the documented sandbox is not an absolute malicious-code boundary.
- **Main featured-task decision:** preserve existing five groups—API, JSON, JWT, Conversion, Network. API Studio primary; API Debugger quick one-off. JSON Workspace, JWT Parser, Regex demo, HTTP Status/Headers and conversion routes remain featured within groups. Three local demo tasks are JSON/JWT/Regex; JWT sample says signature is NOT VERIFIED. Preserve `/tools`; no duplicate Popular grid or broad homepage redesign.
- **Portfolio order:** DigImg Tier A first reliability work but PR [#41](https://github.com/yqh-core/digimg/pull/41) cannot be rebased/pushed/dispatched until owner closes Windows Runner security audit A–D. Main is focused-maintenance only. StreamPlay/IP Locator selective; Forge Notes support asset; ImageForge/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN. Keep each site's individual brand and audience.
- **Automation inventory:** Product Execution ID `6b07931a698c8191a5a948c912d627ba` (daily-flexible) and Weekday Product UX QA ID `6b07931b2678819186ee54e818945c69` (Mon–Fri flexible), both enabled / America/Chicago. Latest Product Execution run `87c53430-1df0-8330-9bf2-bc2b93c7624c` FAILED with generic message/no output. Latest UX QA run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250 only, not API Studio or all ten sites. Weekly SEO Growth Review is absent from live task list; existence/state UNKNOWN; historical Nov 23 run failed without SEO output. Prompt overrides refreshed 2026-11-30; IDs/schedules/timezone/enabled states preserved. No manual run triggered. Low-sample GSC/AdSense is monitor-only.
- **Governance boundary:** control repo `yqh-core/digdevbox-design-system` still has stale README/START_HERE/AUTOMATION_REGISTER statements. Do not bypass audit gate C18/#25 with direct pushes; product repo records and issue #13 correction remain interim until a normal governance PR path is restored.
- **Single next-action order:** (1) continue #221 with owner-authorized account usage/spend/alert evidence, same-real-IP cross-path validation, bounded multi-IP evidence, deployed lease-expiry proof and rollback plan; no unbounded load tests or Main shared-Relay flip; (2) prepare and run a consented API Studio task evaluation under #303 when developers are available, recording only observed friction and participant-authorized quotes; (3) keep DigImg #41 frozen until Runner audit A–D and isolated `ghrunner` identity/proxy readiness are verified; (4) select one next product-quality WIP only when supported by reproducible user/task evidence. Main and API Studio production release gates are green; no broad homepage redesign is planned.

Historical handoff snapshots below are retained for chronology and must not override this section.

---

# CURRENT DEVELOPER HANDOFF — 2026-11-29 12:45 UTC+8

- Product: API Studio — by DigDevBox. Target: https://apistudio.digdevbox.com. Legacy Main path remains fallback.
- Latest merged guide: PR #294 / Issue #293 completed. Merge SHA f9051d1b39d049fb56d2e6e6cc04b5b285755d5f. Exact-head CI #46221241765 + dedicated Verify/Build #46221241763 passed; Cloudflare Preview succeeded; artifact #15293983119 reviewed at 320/360/390/1440.
- Account-side launch gates #221 and #214 are still open. No Cloudflare-specific app or account path is connected. Do not attempt/claim DNS, Pages project, Worker, DO Production binding, HMAC, WAF, billing or Production mode changes without authorized account-side access.
- Relay Production remains API_RELAY_RATE_LIMIT_MODE=local. Shared DO architecture and source-level tests are present but real Production cross-isolate/restart/fail-closed/capacity/spending tests remain unverified.
- Independent Pages: repository-root project, pnpm run build:api-studio, dist-api-studio output, preserve root functions/api/apiproxy.js. Configure Custom Domain in Pages before CNAME.
- Brand: retain/qualify API Studio — by DigDevBox; IBM has adjacent product use; official candidate-specific USPTO record set not retrieved, WIPO manual query/counsel required; no legal clearance.
- Detailed continuation: yqh-core/digdevbox-design-system/ops/engineering-sessions/2026-11-29-api-studio-release-gate-preflight.md and ops/runbooks/API_STUDIO_CLOUDFLARE_RELEASE_RUNBOOK_2026-11-29.md.

---

# FINAL LIVE HANDOFF — 2026-11-29 post-deploy verification

**Main code SHA:** `61c7f62cdd3ca062dd5ed8b9f69242906e378e60`

## API Studio first-request/mobile UX — MERGED

- PR [#288](https://github.com/yqh-core/dev-tools/pull/288) MERGED; Issue #288 CLOSED.
- Merge SHA: `61c7f62cdd3ca062dd5ed8b9f69242906e378e60`.
- Feature head: `33350ae8311f964a231f9a1c0af4664ca24fa202`.
- Feature-head CI #46216972430 SUCCESS: 130 test files / 1,490 unit tests; 188 Chromium E2E.
- Feature-head dedicated API Studio Verify/Build #46216972440 SUCCESS; Pages Preview SUCCESS.
- Artifact #15291529117 manually reviewed at 320×844, 360×800, 390×844 and 1440×900. The 360px collection row clipping was fixed with `height: min(36dvh, 280px)` and covered by a passing row-bound regression assertion.
- The new sample GET request is local-only, uses reserved `https://api.example.test/v1/users`, instructs users to replace the reserved URL and makes no Relay call before explicit Send. Empty-state actions have 44px minimum touch height and stack on narrow screens.

## Merge-SHA and production verification — ALL SUCCESS

- Merge-SHA CI #46217875410 SUCCESS: 130 test files / 1,490 unit tests and 188 Chromium E2E.
- Dedicated Verify/Build #46217875383 SUCCESS, including standalone API Studio product build, Chromium acceptance and artifact upload.
- Cloudflare Pages Main deployment SUCCESS; wait-for-deploy #46218085694 SUCCESS; Main-site production smoke #46218085666 SUCCESS.
- Main homepage production visual #46218085666 SUCCESS; artifact #15292727705 manually reviewed at 1440×900 and 390×844, light/dark modes.
- Nine-site technical crawl and evidence/quality gate #46218085694 SUCCESS for Main, DigImg, StreamPlay, TTS Reader, ImageForge, IP Locator, Forge Notes, Fangdai and Geek Typing.

## Production homepage visual measurements

- Desktop 1440×900: hero y=120–510; preview CTA y=424–468 (44px); inline privacy panel y=536–654. No consent/preview or consent/featured-card overlap.
- Mobile 390×844: hero y=120–832; preview CTA y=758–802 (44px); privacy panel starts y=850 after the hero; document width is 390px with no horizontal overflow.
- Light-first neutral/lavender surface, violet action color, task-led hero, local sample preview and primary “Open API Studio” path remain intact. Dark-mode captures were also reviewed.

## Remaining API Studio release gates — OPEN

- #214: independent Pages Production project and `https://apistudio.digdevbox.com`; host-specific canonical/robots/sitemap/OpenGraph/JSON-LD; direct route refresh for `/`, `/app/`, `/docs/` and guide routes; asset/Functions/Relay/origin checks; reversible migration and rollback. Main-site production smoke validates DigDevBox Main and existing `/api-studio/`, **not** this independent host.
- #221: shared Relay Production remains disabled; `API_RELAY_RATE_LIMIT_MODE=local`. Worker deploy, Production Durable Object binding, HMAC secret, WAF/capacity review and deployed cross-isolate/restart/429/fail-closed evidence remain.
- #220 backup/restore is CLOSED. #219 naming/trademark screen remains OPEN/preliminary; no legal clearance is claimed.
- No Cloudflare account connector/write access was available during this run. No DNS, Production DO binding, HMAC secret, WAF, billing or Production mode was changed. Keep `/api-studio/` as reversible fallback.

## Automation and long-term handoff

- Product Execution `6b07931a698c8191a5a948c912d627ba` and Weekday Product UX QA `6b07931b2678819186ee54e818945c69` prompts refreshed to this final state. IDs, enabled states, schedules and America/Chicago timezone preserved.
- Historical runs: Product Execution `b20049ed-ffc4-832a-9279-b7d663fbf534` (2026-11-28) predates #287/#288; Weekday UX QA `e7fcdae2-5814-8329-9901-01c6c9be6b2f` (2026-11-27) covered ETA Calculator #250 only. Weekly SEO automation remains UNKNOWN.
- Cross-conversation source of truth: `yqh-core/digdevbox-design-system` main. PR #20 merged at `224f1b92b1c7f7a3cfd59ae9214a74b5a403e7d0`, #21 at `90e519d0d1c66322e042999a6a0ad3b1548bae2b`, and #22 at `1b763903f8ea24930c49da6ecafa89a45ccb844a`.
- Keep low-sample SEO/GSC/AdSense monitor-only; post-deploy technical crawls are release safety checks. Preserve the nine-site investment order and independent art directions. API Studio remains the tenth product.
- Next: resolve #221 and #214 account-side gates; only after first-request, Relay and independent-host flows are stable, produce the 45–75 second captioned/transcript-backed walkthrough video.

---

## Main #258 exact-head status update — 2026-11-28T13:55:01.478Z

- Branch/head `feat/home-task-story-demo-20261128` / `52d0db6b4bcf5b6bdbb0bc443f4c822090d7dc0e`; PR #258 OPEN; latest mergeable observation true.
- Verify/Build #46151447367 **SUCCESS**.
- Cloudflare Pages #141000100428 **SUCCESS**, exact Preview https://d8300146.coderkit.pages.dev/ (branch alias https://feat-home-task-story-demo-20.coderkit.pages.dev/). This is Preview, not Production.
- Generic CI #46151447365 still **IN_PROGRESS**. Lint, Relay/DO lint/bundle, unit tests, typecheck, Main build and Chromium install are SUCCESS; the combined targeted Chromium E2E step remains RUNNING. No failed step recorded. Screenshot artifact uploads are downstream and still PENDING; no current exact-head desktop/mobile screenshot has been reviewed.
- Next gate: terminal CI + inspect fresh homepage visual artifacts / post-run CTA measurements at 390×844 and desktop 1440×900. Do not merge before both conditions.

---
## Verification refresh — 2026-11-28T13:53:37.289Z

### API Studio merge SHA
- Main CI run #46151113582: **SUCCESS** (job completed; browser regression and screenshot uploads terminal-success).
- Merge-SHA Build #46151113569 / check #140997751328: **SUCCESS**; Cloudflare Pages #140997669682: **SUCCESS**; production smoke #140998715906: **SUCCESS**; production homepage visual #140998793158: **SUCCESS**; comprehensive crawl gate #140999219137: **SUCCESS**.
- A second site-crawl dispatch is active: StreamPlay and IP Locator succeeded; DigImg succeeded; TTS Reader and Main were in progress; Forge Notes, ImageForge, Fangdai and Geek Typing were queued on last read. The first completed matrix of nine site tasks was all successful. This second dispatch is not evidence of an error, but remains in progress until terminal.

### Main homepage task demo — exact head 52d0db6
- PR #258 remains OPEN; exact head `52d0db6b4bcf5b6bdbb0bc443f4c822090d7dc0e`; latest PR mergeable observation `true`.
- Verify/Build #46151447367 / check #140998763641: **SUCCESS**.
- Generic CI #46151447365 / check #140998763467: **IN_PROGRESS**. Lint, worker lint/bundle, unit tests and typecheck succeeded; main production build was still running. The Chromium regression steps are downstream of this build and have not been observed as complete.
- Cloudflare Pages check #140998746685: **IN_PROGRESS**.
- Latest artifacts for #258 were not yet available at last read. Post-run 390×844 CTA bounds, keyboard scrolling and 1440×900 screenshots therefore remain **NOT YET VERIFIED**. No merge until exact-head CI + Pages complete and real screenshots are reviewed.

Do not change current single-WIP rule: #258 is the only active shared-repo code PR. Do not start a competing Main or API Studio code PR.

---
## Live handoff override — 2026-11-28 2026-11-28T13:50:00.231Z

### API Studio safe OpenAPI refresh (#283) — MERGED
- PR #283 merged successfully at `1495ab1da6ec86815043eab71a11eabaf05da9ca`; linked Issue #280 is CLOSED / completed.
- Exact feature HEAD `d7c83d5022e31649d1822492e719acf7e9d8dad4`: generic CI #46150370635 **SUCCESS** (129 test files / 1,466 unit tests, 186 Chromium E2E passed); independent Verify/Build #46150370618 **SUCCESS**; Cloudflare Pages check #140995978047 **SUCCESS**.
- Exact-head visual artifact #15265133469 was reviewed at 1440×900 and 390×844. The OpenAPI refresh preview clearly discloses local-only parsing, preserved removed operations, Keep Current default and explicit Use Spec; mobile scrolling exposes source server, conflict selector, Cancel and Apply; no horizontal overflow observed.
- Merge-SHA `1495ab1da6ec86815043eab71a11eabaf05da9ca` follow-up: Build check #140997751328 **SUCCESS**; Cloudflare Pages #140997669682 **SUCCESS**; production smoke #140998715906 **SUCCESS**; the first production homepage visual #140997868680 **SUCCESS**. A later CI check #140997751183 and duplicate homepage visual/crawl checks were still running/queued at latest poll. Do not claim all post-merge site-wide checks terminal until refreshed.

### DigDevBox Main task-demo homepage (#258) — CURRENT SINGLE WIP
- PR #258 remains OPEN and GitHub reports mergeable. Branch `feat/home-task-story-demo-20261128`; exact HEAD `52d0db6b4bcf5b6bdbb0bc443f4c822090d7dc0e`. Linked base remains the original #257 merge SHA, but code tree now includes #282's identical shipped Home-page/API-card changes; PR changed-file list remains the same four intended files.
- Original current-head mobile failure was state-dependent: after running a local demo, the `.hero-preview-link` bottom reached 865.4375px in a 390×844 viewport. The initial homepage screenshot itself fit; output expansion pushed the CTA below the fold.
- Reconciliation with #282 is complete on the PR branch: API Studio is the primary API-card action, legacy API Debugger remains a secondary link, route assertions and EN/ZH labels are included.
- Fix in `52d0db6`: after Run, the preview now shows the compact result instead of duplicating input + output; result area is keyboard-scrollable and mobile text density/height are constrained. No palette or broad homepage architecture changes.
- New exact-head checks: CI #46151447365, Verify/Build #46151447367, Cloudflare Pages #140998746685 were **IN_PROGRESS** at latest poll. PR comment #7240204431 records the current QA contract. Do not merge until all three finish successfully and latest desktop/mobile screenshots prove JSON, JWT and Regex outputs plus their tool CTAs remain accessible within the 390×844 viewport.
- Main's broad homepage redesign stays CLOSED. This is the bounded task-demo slice only; do not add video here.

### Shared sequence / release gates
1. Finish PR #258 exact-head CI/Verify/Pages and inspect post-run screenshots, especially CTA viewport bounds, keyboard scrolling and EN/ZH parity. Fix only evidence-backed issues; preserve #282 API Studio / legacy API Debugger routes.
2. Merge #258 only after exact-head gates pass. Then verify merge-SHA CI, Build, Pages, smoke and production visual separately.
3. Re-read this live board after #258; choose the next bounded issue by portfolio investment tier. Do not open another shared-repo code WIP while #258 is open.
4. API Studio separate host/Relay/migration/rollback remain distinct production gates (#214/#221); successful shared Pages Preview does not prove `apistudio.digdevbox.com` is production live.

Older checkpoint text below is historical and is superseded by this override. Always re-fetch exact live heads/checks before acting.

---
# DigDevBox live continuation — 2026-11-28 2026-11-28T13:40:50.128Z (authoritative override)

## Current execution state
- Shared engineering repository: yqh-core/dev-tools. Observed main SHA: 3b1eff8a17b965979aed96e419d6e484b6c7470a.
- Single active code WIP: API Studio Issue #280 / PR #283, branch feat/api-studio-openapi-safe-refresh-20261128, exact HEAD d7c83d5022e31649d1822492e719acf7e9d8dad4. PR is OPEN and mergeable at last poll.
- Commits 065b80ebbc0ca0915a17f89e7c75eb39d2d2ae59 and d7c83d5022e31649d1822492e719acf7e9d8dad4 correct test-only expectations: supported assertion operator eq, and the non-destructive rule that Replace duplicates cannot delete source-managed requests.
- Exact-head CI #46150370635 and Verify/Build #46150370618 were IN_PROGRESS at last poll. Cloudflare Pages check was SUCCESS. Re-fetch current exact-head checks and preview before claiming completion. No merge yet.
- Previous browser failures were test-fixture/expectation issues, not proven product defects: invalid operator equals was rejected by strict parser; the older test expected destructive replacement despite the source-managed-request guard. Updated tests must pass on the current exact SHA.
- A desktop refresh-conflict screenshot from the immediately preceding code-equivalent run was inspected at 1440x900. Latest exact-head artifact and mobile 390x844 refresh-preview/action screenshots still require review.

## Next shared-repository sequence
1. Finish #283 exact-head CI, independent API Studio Verify/Build Chromium E2E, Cloudflare Preview and current desktop/mobile screenshot review. Merge only when all required gates are terminal-success, then verify merge-SHA workflows and deployment separately.
2. Resume existing DigDevBox Main PR #258 only after #283 merge. Its old branch is 364f15617b1d8f3cfe056cd02f7165807d94d22d, old base 00408c45cd476d9e4df3f8401911aa349a561d00. Refresh/rebase it against the new main before coding.
3. PR #258 old Verify/Build #46121920478 and Pages deployment were SUCCESS, but generic CI #46121920510 FAILED a mobile first-fold task-preview test: vertical content measured 865.4375px against an 844px viewport. Inspect the trace and repair the actual mobile fit; do not weaken the viewport assertion or call this PR green.
4. After #258, follow the live portfolio board for one bounded next task; no overlapping code PRs.

## Ten-product identity and investment rules
- Ten product experiences share research, terminology and acceptance methods, not a common visual template.
- DigDevBox Main: ACTIVE / Tier A discovery workbench; light-first neutral surfaces, readable ink, restrained violet. Main #252 HTTP semantics, #253 JSON Workspace, #257 Consent/Settings and #263 color refinement are complete. Broad homepage redesign stays closed. Preserve existing search, shortcuts, Browse All, API Studio CTA, JSON preview and five task groups.
- API Studio: independent tenth product with its own light-neutral/violet marketing surface and dark developer workbench. #279 helper readability and #282 Main acquisition route are merged. Separate host, Relay and migration/rollback remain release gates #214/#221; shared Preview is not Production.
- DigImg: Tier A but #41 remains blocked by Windows Runner identity/credential isolation. Never bypass. StreamPlay and IP Locator: selective maintenance/growth. Forge Notes: supporting editorial. ImageForge and DigTTSReader: HOLD. Fangdai: maintain only. Geek Typing: frozen except critical fixes.
- Abacus Bot's useful transferable pattern is try-before-open task storytelling: concrete task, actual interface, visible progress/state, real result, next action. Do not copy its brand/assets/copy or imply autonomous-agent capability. GitHub Copilot reinforces issue-to-execution-to-review continuity; JetBrains tool windows reinforce contextual and adaptable work panels.
- Video is a later format after real workflows stabilize: self-hosted, truthful 45–75 seconds, captions/transcript, user-controlled playback, reduced-motion support, no audible autoplay or forced mobile download, and measured transfer/LCP/CLS.
- Technical copy must be concise and precise: purpose/job, inputs and accepted formats, steps, expected output, error recovery, limitations/privacy, references. Define unfamiliar terms once. Blog copy separates cited facts from analysis. EN/ZH meaning stays aligned.
- Low-sample SEO/GSC/AdSense analytics are monitor-only; retain technical crawl/HTTP/build gates and investigate concrete regressions or account/policy signals.

## Scheduled task reconciliation
- API Studio Product Execution ID 6b07931a698c8191a5a948c912d627ba remains enabled, daily flexible, America/Chicago. Actual Nov 27 run 41bb4e78-aabc-8324-bc7e-71e431dbbc0f FAILED; surfaced result run_id dc61c254-6270-8332-a315-da77675202f1 is stale Nov 26 DigImg content. Cause/output/delivery UNKNOWN; do not attribute it to API Studio.
- Weekday Product UX QA ID 6b07931b2678819186ee54e818945c69 remains enabled, weekday flexible, America/Chicago. Matching run e7fcdae2-5814-8329-9901-01c6c9be6b2f completed ETA Calculator #250 only: 1,416/1,416 unit tests, 167/167 Chromium E2E, Verify/Build 19/19, Pages Preview deployed; it found consent obstruction later covered by #257. It was not a ten-site audit.
- Both saved automation prompts were updated successfully to follow the live board, enforce the single-WIP rule, preserve unique visual identities and reconcile exact run IDs. Task IDs, enabled state, schedules and timezone were preserved; no run was manually triggered.
- Weekly SEO Growth Review did not appear in live automation peek; existence/deletion UNKNOWN. Do not create a duplicate.

Older snapshots below are historical. Re-fetch live branches, exact SHAs, checks, previews and task run IDs before acting.
---
## API Studio — current developer handoff — 2026-11-28 13:18 UTC

- PR #279 merged (`f518533`); PR #282 merged (`c45fac7`); #278/#281 closed. Main acquisition card sends primary API traffic to Studio and keeps API Debugger as localized secondary. #282 mainline post-merge CI #46146863756, Verify #46146863742, Pages #140984707272 all SUCCESS.
- Current API feature PR #283 / Issue #280: https://github.com/yqh-core/dev-tools/pull/283; branch `feat/api-studio-openapi-safe-refresh-20261128`; latest exact HEAD `3c336587a294cd0b436bb0ebf7ba184a23e8f5cf`, OPEN/mergeable. Prior head `4d43184` exact-head Lint/unit/type passed, Pages Preview #140990019395 succeeded, but product Verify E2E failed a case-sensitive text assertion. Trace showed UI correctly says “Conflict default: keep your current value”; test expected capitalized “Keep your current value”. Fixed to case-insensitive in `3c33658` without changing UI copy.
- New current checks: CI #46148922968 running from Lint; Verify/Build #46148922998 type/build in progress; Pages Preview #140990950997 building. Don't merge until this latest SHA passes all gates, refresh-conflict E2E, mobile/desktop screenshots, and merge SHA checks.
- Source-link safety retained: only one refreshable OpenAPI source per collection v1; a second file import cannot silently re-associate, and cannot delete a source-managed request through duplicate Replace. Extra imported requests are explicitly disclosed as not managed by Refresh OpenAPI; E2E proves association retention.
- PR #283 includes source identity, local SHA-256 baselines, three-way preview, Keep Current default, Use Spec explicit, stale-preview protection, never silently delete, backup v2/read v1, Postman export isolation, no auto-Send/remote fetch/cloud sync/telemetry.
- Import preview visuals inspected from artifact #15264473904: desktop 1440×900 and mobile 390×844. Latest refresh-conflict visual artifact from #46148922998 still needs review.
- Daily Product Execution automation prompt updated successfully; existing ID, enabled state, daily flexible America/Chicago schedule unchanged. It now resumes #283, not stale #282. Latest automation result/run mismatch from Nov 27 remains an UNKNOWN, not credited as successful Studio work.
- Separate production host remains unverified; #214 second Pages Production/DNS/TLS/SEO/routes/migration/rollback/smoke; #221 shared relay Production binding/HMAC/WAF/cross-isolate/fail-closed; #219 preliminary name-risk screen. No account-side config or production secrets changed.

---
## API Studio — current developer handoff — 2026-11-28 13:16 UTC

- PR #279 merged (`f518533`); PR #282 merged (`c45fac7`); #278/#281 closed. Main API flagship CTA now opens Studio, old Debugger remains a localized secondary link.
- Post-merge #282 checks: CI #46146863756 SUCCESS; Verify/Build #46146863742 SUCCESS; shared Main Pages #140984707272 SUCCESS.
- Active API feature: PR #283 / Issue #280, branch `feat/api-studio-openapi-safe-refresh-20261128`, exact HEAD `4d431844da3b99778754a181f23d69da52780889`, OPEN/mergeable. Exact-head Pages Preview #140990019395 SUCCESS. CI #46148615612 and Verify/Build #46148615577 are still running; CI has passed Lint, Relay lint/bundle, unit tests and is at typecheck; Verify is at typecheck/build. Do not merge until both complete and product E2E/screenshots are reviewed.
- PR #283 implements local-only OpenAPI source refresh, operation identity and dirty fingerprints, three-way diff, Keep Current default, explicit Use Spec, backup v2/v1 restore, Postman export isolation and no-send/cancel E2E.
- New source-link protection in HEAD `4d431844`: only one refreshable source association per collection in v1. A second import preserves existing link and explains additional requests are not refresh-managed; replacement is blocked if it would delete a request owned by existing source. E2E now covers this.
- Competitor decisions and sources: Bruno v4.4.0 safe OpenAPI sync/value preservation; Hoppscotch v2026.11.0 free personal vs paid team collaboration; Postman API lifecycle/Git/CI/agent ecosystem. No-account personal core stays useful; do not claim feature parity.
- Separate production host `https://apistudio.digdevbox.com` is not verified live. #214/#221/#219 remain separate deployment/security/name risk gates. Do not confuse shared Pages Preview with separate-host production.
- Next: finish exact-head CI/Verify/Preview + visual review, merge if fully green, recheck merge-SHA checks; then continue #214 or the next highest-value product slice. Keep one active code PR at a time.

---


## API Studio latest checkpoint — 2026-11-28 13:00 UTC
- PR #279 merged (`f518533`), Issue #278 closed. PR #282 merged (`c45fac7`), Issue #281 closed. Main API card primary CTA now enters Studio; legacy Debugger remains secondary and searchable.
- PR #282 exact-head CI/Verify/Preview all passed; mobile/desktop screenshots reviewed. Post-merge Verify/Build #46146863742 and Pages #140984707272 SUCCESS. CI #46146863756 still running broad Chromium E2E (12 steps success, 1 E2E in progress, 13 screenshot/cleanup steps pending).
- Issue #212 corrected, renamed and closed as completed; #214 remains the operative host deployment issue with selected host `https://apistudio.digdevbox.com`. No separate registrable domain is needed.
- API Studio Product Execution automation prompt was refreshed while preserving its ID and daily schedule.
- Next code slice Issue #280 must wait for #282 merge-SHA CI terminal success.
## API Studio — latest developer handoff — 2026-11-28 12:53 UTC

- PR #279 merged: `f518533ccb81259164a8d1653692ed3b725ed5fd`; helper text now uses theme-aware soft text, 12px and 1.5 line-height. Exact-head and post-merge CI/Build/Preview/Suite checks passed.
- PR #282 merged: `c45fac72c2d8366bd471db540710e594c5b8a366`; Issue #281 closed. API Studio is now the Main API featured-card primary CTA; legacy API Debugger is a labeled secondary en/zh link. Product homepage hero CTA and featured API card now agree.
- PR #282 exact-head checks: CI #46146254182 SUCCESS; Verify/Build #46146254180 SUCCESS; Cloudflare Preview #140982841806 SUCCESS. Artifacts #15264066030 (product visuals) and #15263594165 (Main homepage visuals) visually inspected at 1440×900 and 390×844; E2E covers keyboard primary CTA and secondary legacy link.
- Post-merge checks for merge SHA `c45fac72c2d8366bd471db540710e594c5b8a366` pending at 12:53 UTC: CI #46146863756 in progress; Verify/Build #46146863742 queued; Pages #140984707272 building. Recheck before claiming merged code successfully deployed to shared Main project.
- Next API product feature Issue #280: safe local OpenAPI refresh/sync with preview diffs, preserve local changes by default, explicit conflicts, no silent deletion or network Send side-effects. Implement after #282 merge SHA checks complete. Technical data-model contract and three-way merge rules are in the Issue #280 comments.
- Product baseline: core request/response, collections/folders, environments, assertions, collection runner/report, Postman v2.1 interchange, versioned backup, first-use journey, OpenAPI 3.x import (#275), private bounded Request History (#277), helper legibility (#279).
- Competitors researched 2026-11-28: Hoppscotch v2026.11.0 personal/free vs paid collaboration; Bruno v4.4.0 safe OpenAPI sync/value preservation; Postman full API lifecycle/Git/CLI/CI/agents. Full source and roadmap decisions in `docs/api-studio/COMPETITOR_REVIEW_2026-11-28.md`.
- Independent host `https://apistudio.digdevbox.com` remains unverified. Issue #214 requires separate Cloudflare Pages Production project, DNS/TLS, host-specific metadata and routes, origin data migration, Relay hardening, rollback/smoke. No Cloudflare account connector or account-side write access was available in this session.
- Shared Relay Production mode remains local until #221 shared DO + HMAC + WAF + cross-isolate/restart/fail-closed tests pass. #219 name screen is not legal clearance.
- Automation audit: API Product Execution failed Nov 27 with stale DigImg result-ID mismatch; cause/output/delivery unknown. Weekday UX QA ran Main ETA Calculator #250, not API Studio. Weekly SEO review absent in live peek (state unknown).

## API Studio — current developer handoff — 2026-11-28 12:43 UTC

- PR #279 merged at `f518533ccb81259164a8d1653692ed3b725ed5fd`; #278 closed. Exact-head CI #46145018949, Verify #46145019094 and shared Pages Preview #140978967074 passed. Artifact #15263352196 inspected (1440×900 and 390×844).
- Merge-SHA workflows now in progress: CI #46145737482, Verify #46145737448, Cloudflare Pages #140981280160; detect-site-changes, repository production-smoke and production-homepage-visual succeeded. This is not separate-host production acceptance.
- Active PR #282 / Issue #281: https://github.com/yqh-core/dev-tools/pull/282, branch `feat/main-api-studio-primary-flagship-20261128`, HEAD `ee005ddfa4f74a15ee4582ebd667584a87667a42`. API card primary route changed to `/api-studio/`, old API Debugger is secondary and localized en/zh; Hero CTA unchanged. E2E updates keyboard destination and checks legacy route. CI #46145884418, Verify #46145884392, Pages #140981680107 were in progress at checkpoint.
- Next Issue #280: safe local OpenAPI spec refresh/sync (provenance, preview diff, preserve local values by default, explicit conflicts, no silent removals or auto-sends). Source model and technical findings are in Issue #280.
- Product baseline and current competitor positioning stay as in the previous handoff: no-account useful core, team/server-side paid differentiation only after infrastructure/security/support exist.
- Separate product host remains unverified at `https://apistudio.digdevbox.com`; #214 is independent hosting gate, #221 Relay hardening, #219 name screening. Shared Pages preview is not independent host release.
- Do not parallelize more code PRs until #282 finishes; after #282 merges and post-merge checks pass, begin Issue #280 (unless a production gate is actively blocked).

---

## API Studio — latest handoff — 2026-11-28 12:42 UTC

- PR #279 `https://github.com/yqh-core/dev-tools/pull/279`, exact head `bd27a3c4672d60e2e8ac909cad60d55b6d724218`: Verify/Build #46145019094 SUCCESS; Cloudflare Pages #140978967074 SUCCESS (“Deployed successfully” for shared coderkit Pages preview). Main CI #46145018949 has all substantive tests through targeted Chromium E2E SUCCESS; workflow was still running non-blocking screenshot uploads at this checkpoint. Do not claim CI final success until its workflow conclusion is complete.
- Visual artifact #15263352196 inspected at desktop 1440×900 and mobile 390×844. Helper/privacy copy readable; main task CTA remains clear; no obvious mobile width issue.
- Main acquisition gap: five flagship card layout already exists, and Hero links to `/api-studio`, but API card primaryPath remains `/api-debugger`; Studio is currently a secondary API-card link. Issue #281 tracks promoting API Studio to primary API card action, retaining the old debugger deliberately as secondary.
- Next product slice Issue #280: local OpenAPI spec refresh with preview diff, preserve user edits, conflict resolution, no silent delete or auto-send.
- Existing merged baseline: Request/response editor; collections/folders; environments; assertions; runner/report; Postman v2.1 interchange; portable backup/restore; first-use journey; OpenAPI 3.x import (#275); private bounded request history (#277).
- Independent target host `https://apistudio.digdevbox.com` is not verified live. Issue #214, Relay production security #221, and descriptive name risk #219 are separate launch tracks. Shared coderkit Preview success does not satisfy independent-host production acceptance.
- Competitor evidence latest 2026-11-28: Hoppscotch v2026.11.0, Bruno v4.4.0 and Postman lifecycle/Git/CI/agent workflows are recorded in `docs/api-studio/COMPETITOR_REVIEW_2026-11-28.md`. User-value focus: no-account individual path first; charge only for real team/server-side value after implementation/security/support exist.
- After core flows and host acceptance, create a 45–60 second captioned product walkthrough, not a fake live demo. The current homepage preview uses deterministic fixtures and must say so; no autoplay/sound dependence.
- Automation audit remains as previously recorded: Product Execution actual run failed with a stale DigImg result mismatch; Weekday UX QA ran Main ETA Calculator #250, not API Studio; SEO Growth Review absent from live peek (existence unknown).

---

## API Studio — verification update — 2026-11-28 12:40 UTC

- PR #279 exact HEAD remains `bd27a3c4672d60e2e8ac909cad60d55b6d724218`.
- Verify run #46145019094 is **SUCCESS**. Types/build, independent `build:api-studio`, Chromium API Studio product E2E, product artifact validation and screenshot artifact upload all passed.
- Visual artifact #15263352196 was opened and checked: desktop 1440×900 and mobile 390×844 Request History/helper text is readable; first-request hierarchy remains clear and the mobile workspace does not show a visual horizontal squeeze. The PR's dedicated mobile overflow assertion is still in the main CI workflow.
- CI #46145018949 has passed Lint, Relay lint, Durable Object bundle, unit tests, typecheck and main build; it is currently at Chromium installation before the targeted E2E suite (which includes `src/tools/api-debugger/api-studio.e2e.ts`).
- Cloudflare Pages check #140978967074 remains IN_PROGRESS. No merge has been performed. Wait for exact-head CI and Pages to finish; recheck PR mergeability and branch HEAD immediately before merge.
- Next issue is #280 OpenAPI safe refresh/sync; source-code discovery is recorded in that issue's technical comment.

---

## API Studio — current handoff — 2026-11-28 12:35 UTC

- Current main at checkpoint: `1f25365ec334fa5586e8bc87a5589ad6172c0740` (documentation-only update after PR #277 merge).
- **PR #277 merged**: https://github.com/yqh-core/dev-tools/pull/277; merge SHA `d766acd2e7666f244cfaf658b8cc7ecced9e8fe3`. Merge-SHA CI #46142185638 SUCCESS, Verify/Build #46142185650 SUCCESS and shared coderkit Pages check #140971240637 SUCCESS. The Pages URL is `https://c103aba3.coderkit.pages.dev`; it does not establish that `apistudio.digdevbox.com` is live.
- **Current PR #279 / Issue #278**: https://github.com/yqh-core/dev-tools/pull/279. Branch `fix/api-studio-helper-readability-20261128`, exact HEAD `bd27a3c4672d60e2e8ac909cad60d55b6d724218`. Changed `src/pages/ApiStudio.page.vue` and `src/tools/api-debugger/api-studio.e2e.ts`; workspace helper hints now use theme-aware soft text at 12px and 1.5 line-height; Chromium test checks computed light theme style and 390px overflow. At checkpoint CI #46145018949 and Verify #46145019094 were not both terminal success; Pages #140978967074 was in progress. Wait for exact-head checks and inspect screenshots before merge.
- **Next queued Issue #280**: safe local OpenAPI spec refresh/sync for existing imported collections: preview added/changed/removed operations, preserve manual values and organization by default, explicit conflict decisions, no auto-send, backward-compatible import/export/backup.
- Product baseline already merged: request/response engine, collections/folders, environments, assertions, runner/reporting, Postman v2.1 interchange, portable backup/restore, guided first-use journey, OpenAPI 3.x import (#275), private bounded Request History (#277).
- Owner-approved product name/host: API Studio — by DigDevBox; `https://apistudio.digdevbox.com`; routes /, /app/, /docs/. Keep `https://www.digdevbox.com/api-studio/` fallback. Independent deployment remains issue #214; do not claim host is production until separate Pages project, DNS/TLS, canonical/robots/sitemap, deep-route, origin/storage migration, Relay and rollback/smoke acceptance pass.
- Relay issue #221 remains open: Production shared mode is not confirmed enabled. Do not activate before the account-side Worker/DO binding, HMAC secret, WAF, cross-isolate/restart and fail-closed verification are done. Name collision screen #219 remains preliminary; no legal clearance claim.
- Automation IDs/status: API Product Execution `6b07931a698c8191a5a948c912d627ba` enabled daily but Nov 27 actual run failed with stale DigImg result-ID mismatch; cause/output/delivery unknown. Weekday UX QA `6b07931b2678819186ee54e818945c69` completed Nov 27 Main ETA Calculator #250, not API Studio. SEO Growth Review absent from live peek; state unknown.
- Competitor sources current as of 2026-11-28: Hoppscotch v2026.11.0, Bruno v4.4.0 and Postman product/lifecycle; see `docs/api-studio/COMPETITOR_REVIEW_2026-11-28.md`.

---

## API Studio — current handoff — 2026-11-28 11:57 UTC

- Owner-approved product identity: **API Studio — by DigDevBox**, target `https://apistudio.digdevbox.com`, on the existing DigDevBox parent domain. Product routes: `/`, `/app/`, `/docs/`. A separate registrable domain is not required. Keep `https://www.digdevbox.com/api-studio/` as fallback until the independent-host acceptance gates pass.
- **PR #277 merged**: https://github.com/yqh-core/dev-tools/pull/277. Issue #276 is closed. Merge SHA: `d766acd2e7666f244cfaf658b8cc7ecced9e8fe3`; feature head `0d5e0a4f522a2dc858adcb646efb85bd823952b1`.
- Exact-head feature checks all passed: CI #46141634079, Verify/Build #46141634110, Cloudflare Preview SUCCESS. Verify included product build, browser acceptance, screenshots and artifact validation. Main CI included lint, Worker checks, unit tests, types/build and the main Chromium regression suite.
- **Post-merge checks still running at this checkpoint:** merge-SHA CI #46142185638, Verify/Build #46142185650 and Cloudflare Pages deployment check. Do not mark Production Verified until all merge-SHA checks and post-deploy Smoke/route/Relay checks finish.
- Request History: Studio-owned browser localStorage, max 50 entries, 30-day retention, newest first, single Send attempts only. Stores a sanitized request template, timestamp, upstream status if available and elapsed time. Removes credential-like headers, URL userinfo and sensitive query values, redacts current marked Secret values and preserves unresolved `{{variable}}` tokens. Does not store response bodies/headers, resolved Relay payload or raw Relay errors. Load as a new request; no auto-send. Remove/Clear all. LocalStorage is not encrypted; unmarked free-form secrets may remain; history is excluded from portable backup and Postman/OpenAPI interchange.
- Verified screenshots were inspected at 1440×900 and 390×844. Homepage CTA/first-fold and four-stage deterministic demo are good. Workspace helper text (including history privacy copy) needs a contrast/readability refinement. Visual QA and competitor/commercial strategy are recorded in design-system repo:
  - `strategy/SITE_PRODUCT_IMPROVEMENT_METHOD_v1.md`
  - `strategy/API_STUDIO_COMPETITOR_AND_COMMERCIAL_POSITIONING_2026-11-28.md`
  - `ops/visual-qa/API_STUDIO_VISUAL_QA_2026-11-28.md`
- Independent launch blockers: #214 host project/custom-domain/canonical/robots/sitemap/deep-link/Relay/origin-storage/redirect/rollback; #219 source-backed descriptive-name collision screening; #221 Production Relay Worker/DO/HMAC/WAF/cross-isolate/restart/fail-closed.
- Scheduled tasks: API Studio Product Execution ID `6b07931a698c8191a5a948c912d627ba` remains enabled daily flexible America/Chicago; actual Nov 27 run failed and surfaced output is stale Nov 26 DigImg material; failure cause/output/delivery UNKNOWN. Weekday Product UX QA ID `6b07931b2678819186ee54e818945c69` remains enabled weekdays flexible America/Chicago; latest matching Nov 27 run was Main ETA Calculator #250, not API Studio. Weekly SEO Growth Review did not surface; existence/deletion UNKNOWN. No automation was triggered or rescheduled.
- **Next action:** complete merge-SHA CI/Verify/Pages and post-deploy Smoke; then continue #214/#221 without bypassing account controls. Next product iteration: workspace helper-text contrast; then review API Studio homepage demo/recovery story separately from DigDevBox Main homepage PR #258. Preserve existing Main tool-recommendation backlog and its own sequence.

---

## API Studio — merged OpenAPI import handoff — 2026-11-28 10:08 UTC

- **Merged change:** PR [#275](https://github.com/yqh-core/dev-tools/pull/275) merged at 2026-11-28 10:02:33 UTC; issue [#274](https://github.com/yqh-core/dev-tools/issues/274) closed. Main and merge SHA: `0d525b1037a62aead7c145cf9ce62d126c4d9fdc`.
- **Pre-merge gates on exact feature SHA `d415ce04f0c99a9d1b54e5a62bfdbb8d04c45cdc`:** CI #46132511855 SUCCESS; independent Verify #46132511846 SUCCESS; Cloudflare PR Preview check #140940698696 SUCCESS at `https://3e55fd69.coderkit.pages.dev`.
- **Post-merge gates on exact main SHA `0d525b1`:** Verify #46133266604 SUCCESS. Push CI #46133266582 currently IN_PROGRESS at the final Main build step; Lint, relay/DO lint+bundle, all unit tests and typecheck have passed and no failed step is reported.
- **Main Pages deployment:** Cloudflare Pages `build` check #140942912415 was created at merge and initially reported Building. The final Cloudflare check-run result is not exposed through the available GitHub status interface at this checkpoint. Browser retrieval could not load `https://www.digdevbox.com/api-studio/`; therefore do not claim successful Main Pages deployment or Production smoke until separately verified.
- **Feature:** guided OpenAPI 3.x JSON/YAML import with local preview, global server selection, path/query/header/server variables, collection/folder destination, first 20 operations, explicit compatibility notes, 2 MB cap and skip/replace-all/append conflict policy. Import is local-only, makes no relay/send/network calls, does not fetch/resolve remote `$ref`, and persists once only after a complete successful draft. Postman v2.1 and backup formats unchanged.
- **Visual evidence:** exact feature artifact #15258052701 was manually inspected. Homepage first fold and desktop preview/folder import at 1440px; mobile OpenAPI action-state at 390×844 shows scroll-reachable server/destination, operation list, Cancel and Import. Replace-all test removed two duplicates and left one endpoint.
- **Commercial launch gates unchanged:** #219 final brand/domain and trademark/RDAP clearance; #214 separate Pages Production project/domain/canonical/SEO/migration/rollback; #221 Production shared Relay Worker/DO/HMAC/WAF/cross-isolate/restart/fail-closed. Keep `/api-studio/` fallback. No DNS/domain purchase, production secret, Worker/DO binding or relay mode setting changed.
- **Next action:** finish #46133266582; resolve Main Pages check/Production smoke with an authoritative reachable source. Only then progress the separate domain launch gates. Next useful feature candidate is Request History only after its Studio-owned retention, secret-redaction and backup-versioning model is defined.
- **Automation:** Product Execution ID `6b07931a698c8191a5a948c912d627ba` remains enabled daily flexible/America-Chicago; prompt updated, not run. Actual last run failed and surfaced prior-day DigImg result is stale. UX QA task unchanged; last completed run was unrelated ETA Calculator #250.

---
## LIVE API STUDIO HANDOFF — 2026-11-28 09:34 UTC

- **Current implementation repo/main:** [yqh-core/dev-tools](https://github.com/yqh-core/dev-tools), exact current main SHA c017c50209caa057e0445ecc23fe1a30d0ae2e36.
- **Most recent merged feature:** [PR #273](https://github.com/yqh-core/dev-tools/pull/273) verifies the Pages API relay path against the actual shared-limiter handler with burst 429/Retry-After, HMAC per-IP buckets/isolation and fail-closed 503-before-upstream behavior. Exact-head CI #46129940553 and Verify/Build #46129940559 passed; exact-head Preview https://1cb635d5.coderkit.pages.dev succeeded. This PR changes tests, not production configuration.
- **Release evidence boundary:** the merge commit has no recorded post-merge push workflow/status result in the available GitHub response (commit status returned pending with zero contexts). Do not infer a new Main Pages deployment or Production verification from green PR checks. PR #270's earlier visual feature and Main release gates did pass; the independent API Studio hostname has not launched.
- **Visual/product direction shipped:** #270/#269 replaced marketing/docs with a light-neutral canvas, readable dark typography and coordinated violet interaction states; the actual request/response workbench, code and product demo remain dark for developer readability. 1440×900 and 390×844 screenshots were reviewed, including no-overflow and fixture-label checks. #272 aligned documentation browser theme metadata.
- **Core workspace already delivered:** single-request editing/Send/response inspection, structured assertions, environment/collection/global variables, manual retry (no automatic replay), collection-run progress/cancel/per-request reports, Postman v2.1 import/export, validated portable backup/restore, first-use request journey, dedicated product homepage/docs/build output and responsive workspace. #213/#220/#222 are closed; do not reopen or rebuild these completed slices.
- **New next engineering slice:** [Issue #274 — guided OpenAPI 3.x import](https://github.com/yqh-core/dev-tools/issues/274). Reuse src/tools/api-debugger/openapi.ts and collection-tree helpers; add preview, destination/server choice, explicit conflict handling, compatibility warnings and desktop/mobile E2E. No network/relay calls during import. This is an issue/acceptance plan, not code shipped yet.
- **Commercial product positioning:** compete first on a focused, fast, no-signup browser workflow for individuals/small projects—not broad enterprise parity. Preserve browser-origin-local collections/environments, transparent first-party relay disclosure and user-controlled export. Defer accounts/team collaboration/cloud sync/monitoring/SSO/billing until independent launch, security and demand evidence justify them. Potential future paid value is collaboration, hosted sync, scheduled/CI runs and governance—not gating the current core workflow.
- **Independent launch gates:** #219 name/domain still unselected and uncleared; #221 shared limiter code/tests exist but Production still uses API_RELAY_RATE_LIMIT_MODE=local, and Worker/DO binding/HMAC/WAF/cross-isolate restart proof still require Cloudflare account-side setup; #214 second Production Pages project, selected registrable host, host-specific canonical/robots/sitemap, URL mapping and cutover/rollback remain open. #220 backup/restore and #222 collection-run UX are closed. Keep /api-studio/ as the reversible old-origin entry. No domain purchase, DNS, account secret, production binding or Production relay-mode change is authorized by code-level approval alone.
- **Automation prompt refresh (2026-11-28 09:36:51 UTC):** API Studio Product Execution prompt was aligned to Issue #274 and the current evidence-led workflow. The existing task ID, daily flexible America/Chicago schedule, and enabled state were preserved; no run was triggered.
- **Scheduled-task reconciliation:** API Studio Product Execution 6b07931a698c8191a5a948c912d627ba remains enabled, daily flexible, America/Chicago. Actual last run 41bb4e78-aabc-8324-bc7e-71e431dbbc0f (2026-11-27) is recorded FAILED. Surfaced result dc61c254-6270-8332-a315-da77675202f1 is stale 2026-11-26 DigImg output and must not be credited to that failed run; cause/output/delivery remain UNKNOWN. Weekday Product UX QA 6b07931b2678819186ee54e818945c69 remains enabled, Mon–Fri flexible; its matching completed run e7fcdae2-5814-8329-9901-01c6c9be6b2f covered ETA Calculator #250, not this API Studio release. Neither task was manually triggered; IDs, schedules and enabled states were not changed.
- **Reusable execution method:** source-backed competitor teardown → product/job positioning → inspect reusable implementation and data/security boundaries → one bounded issue with explicit non-goals → implementation reusing existing engines → exact-head lint/unit/type/build/E2E → keyboard/accessibility + 1440×900 and 390×844 screenshot review → Preview → merge only when every exact-head gate passes → merge-SHA checks → separately verified Production smoke → update this handoff, START_HERE, control board, product plan, competitor review and dated evidence log. Label OBSERVED / SOURCE-VERIFIED / MEASURED / INFERENCE / UNKNOWN separately.
- **Next action:** implement #274 on a fresh branch after rechecking live main/issue/PR/check state; do not start a competing PR. In parallel, progress public evidence for #219 without registering/selecting a domain. Do not represent Preview as Production.

---
# DigDevBox Main Site — Developer handoff

**Site:** https://digdevbox.com  
**Repository:** https://github.com/yqh-core/dev-tools  
**Portfolio role:** Tier A — second growth entry alongside DigImg.

**API Studio product direction (owner-confirmed 2026-11-27):** API Studio is the tenth independent product line in addition to the original nine-site portfolio. It must gain a distinct final brand and its own separate registrable primary domain, dedicated product homepage, /app/ workspace, docs/tutorials and release/growth path. “by DigDevBox” may be used as parent endorsement. Earlier DigDevBox-subdomain proposals are superseded. This does not require an immediate repository split: reuse yqh-core/dev-tools initially. No final name/domain or production host has been selected. See [Issue #212](https://github.com/yqh-core/dev-tools/issues/212), [Issue #213](https://github.com/yqh-core/dev-tools/issues/213), [Issue #214](https://github.com/yqh-core/dev-tools/issues/214), and the [independent product plan](https://github.com/yqh-core/digdevbox-design-system/blob/main/strategy/API_STUDIO_INDEPENDENT_PRODUCT_PLAN_2026-11-27.md). See [Issue #212](https://github.com/yqh-core/dev-tools/issues/212), [Issue #213 — complete the workspace workflow](https://github.com/yqh-core/dev-tools/issues/213), [Issue #214 — dedicated Pages build target and homepage](https://github.com/yqh-core/dev-tools/issues/214), and the [independent product plan](https://github.com/yqh-core/digdevbox-design-system/blob/main/strategy/API_STUDIO_INDEPENDENT_PRODUCT_PLAN_2026-11-27.md).

## Product and architecture

The main site is a Vue/Vite developer-tools directory with task-oriented discovery, categories, tool detail routes and supporting content. The repository README is the product inventory and generated tool-list source. Most utilities process data locally in the browser; a limited number make network requests through first-party or upstream services. Never describe the entire site as local-only.

The existing DigDevBox route `/api-studio/` remains a transitional discovery and fallback entry. This repository also contains the independent API Studio product build: its own product homepage at `/`, actual `/app/` workspace, `/docs/` index and task-specific guides, built separately through `pnpm run build:api-studio`. Exact-head Cloudflare branch Previews and dedicated product-site browser checks have passed for the current product shell, but there is not yet a second Production Pages project, approved custom host or final independent domain. Keep product code in this repository initially; an immediate repository split is not required.

Current implementation details:
- Workspace source: src/pages/ApiStudio.page.vue.
- Collection tree is stored under the origin-scoped localStorage key api-studio:tree.
- The environment selector reuses the API Debugger store key api-debugger:env.
- Outbound requests use the first-party Pages Function /api/apiproxy and shared target validation in functions/api/_ssrf.js. Do not claim the request path is entirely local.
- The independent registrable domain creates a new browser Origin. Existing local storage will not be readable there. Implement a user-controlled backup/restore and migration path before any forced host transition; never silently move secrets to a remote service.
- Preserve /api-studio/ on www.digdevbox.com until the new host, migration and rollback are fully verified.
- The final independent brand and separate registrable primary domain remain subject to naming/domain/trademark-conflict screening and explicit owner selection; no DNS or custom-domain configuration has been performed. The deployment recommendation is a second Cloudflare Pages project connected to this same repository, with a dedicated API Studio build command/output and its own independent primary domain. Earlier DigDevBox-subdomain candidates are superseded. The existing main Pages project must retain its own root homepage and SEO behavior. See the API Studio independent product plan.
- Do not add fabricated adoption or usage counters to the product landing page. Clearly label demo fixtures and only publish reproducible real metrics.

## API Studio delivery status — reconciled 2026-11-27

API Studio is the tenth independent DigDevBox product line, in addition to the original nine-site portfolio. The working product name is not yet cleared as the final brand. The target is a separate registrable primary domain; “by DigDevBox” may be used as parent endorsement. Continue using this repository initially; independent product identity/deployment does not require an immediate repository split.

### Implemented and merged

- **Single-request workflow, response inspection and request editor:** PR #215 merged.
- **Structured response assertions:** PR #216 merged.
- **Studio-native environments and scoped variables:** PR #217 merged. Environment / Collection / Global scope, secret markers and masking are in the shared origin-scoped store; secret masking is not encryption.
- **Responsive workspace:** PR #218 merged. Desktop and 390×844 mobile behavior received exact-head E2E/Preview acceptance.
- **Collection runner:** PR #223 merged as `d0855a11eee3d1e69f16acc189245adaaaa40e9f`. Live current-request/progress events, cancellation before scheduling the next request, expandable PASS/FAIL/NOT SENT outcomes, assertion/script details, safe rerun and redacted report copy/download. An in-flight request is allowed to finish or time out; cancellation is not represented as immediate network abort. Child #222 is CLOSED.
- **Portable backup / restore:** PR #224 merged as `1cd5058c5b6dab67ff2c5d228e5f24fcca734327`; child #220 CLOSED. Versioned archive, strict validation, content preview and explicit replace/merge restore. Default redaction is best effort and cannot identify every unmarked credential in arbitrary payloads.
- **Independent product site:** PR #226 merged as `30760f03a3c5c208e09c18562fafe7c33708a3b5`. Product homepage, actual `/app/` workspace, `/docs/` index plus four task guides, isolated `pnpm run build:api-studio` → `dist-api-studio/`, route metadata and guarded branch Preview output. This is a product build/Preview path, not a second Production Pages project.
- **First-request onboarding:** PR #228 merged; empty workspace shows a user-triggered blank-request action and does not auto-send.
- **Relay hardening:** PR #225 merged (2 MiB inbound JSON envelope cap); PR #229 merged (SQLite-backed Durable Object shared limiter implementation); PR #230 merged (8 KiB UTF-8 header, response-header count and upstream-timeout regression tests).

### Current mainline and active API Studio UX work — refreshed 2026-11-27 10:47 UTC

- **Current `main`:** `f9d3456fa3f9d91541e3e03d6591a58f380a73f6` (last live ref; this is a handoff documentation commit after feature code base `8f980e5`).
- **PR #239 / Issue #238 — MERGED / CLOSED.** Manual Retry only for Relay/network transport and wrapped upstream 408/425/429/5xx; no auto-replay; local validation/missing vars and ordinary 4xx do not retry. Real upstream status is `payload.status` inside outer HTTP 200. Exact PR CI #45978435773, Verify #45978435709, Preview https://1f83a9fb.coderkit.pages.dev/, main Verify #45980074643, Pages #140442816028, Production smoke #140443283568 and full Chromium CI #45980074381 passed. Retry screenshot artifact #15188229020 inspected 1440×900 and 390×844.

#### P0 — API Studio Issue #240 / PR #241

- [PR #241](https://github.com/yqh-core/dev-tools/pull/241) OPEN; branch `test/api-studio-first-request-journey-20261127`; current exact HEAD `464eab30057d7460942378ae49aecd1d066c3f9c`.
- Product change `src/pages/ApiStudio.page.vue`: persists API Studio's selected environment in `api-studio:selected-environment`. On reload, restores QA if the environment still exists; legacy `api-debugger:env.active` stays Default. This preserves `{{apiVersion}}` variable substitution across reload without mutating API Debugger defaults.
- Continuous E2E `src/api-studio-product/site.e2e.spec.ts`: clean standalone noindex `/app/`, no seeded request/environment, zero Relay calls before explicit Send, UI-based request and QA variable creation, POST/query/header/body, status + JSON assertion, mock Relay 503 then manual Retry to 200, inspect status/body/timing/assertions, reload persistence, Collection Runner and QA variable reuse.
- Retry button 44px minimum with mobile tap/bounding-box/keyboard Enter; guide uses real empty-state CTA and subsequent `+ Request`. The independent app HTML does not load Main consent/GA bootstrap; test asserts no Main consent key/UI and no GA/Tag Manager/Plausible network request.
- Previous head `b7937f` journey failed because the JSON assertion's default operator is `exists`, which correctly hides the Expected field. Current head `5b3002` explicitly changes operator to `equals` before filling `$.id = 42`; product assertion logic was correct. The earlier 1e6abea run passed the continuous journey on retry, but its first attempt sampled document width 1132px immediately after switching to 390px. Current head 5b3002 polls until clientWidth=390 and scrollWidth<=390 (5s) before the final no-overflow assertion; persistent overflow still fails.
- Exact-current-head CI [#45986376590](https://github.com/yqh-core/dev-tools/actions/runs/45986376590), Verify/Build [#45986376634](https://github.com/yqh-core/dev-tools/actions/runs/45986376634), Pages check #latest PR #241 Preview status must be refreshed were IN_PROGRESS at 10:47 UTC (Preview only). Earlier CI #45983612029 on b793 passed but Verify failed; don't use superseded head evidence. Require all same-head checks, complete browser journey and inspect desktop/mobile artifacts before merge.

#### Parallel bounded Main tool-category navigation — Issue #237 / PR #243

- [PR #243](https://github.com/yqh-core/dev-tools/pull/243) OPEN; branch `fix/main-tool-category-first-visit-20261127`; exact current HEAD `3ca77bf82eff9486674fc83b5c5461453fd73f8a`.
- New visitors start with all tool categories collapsed; existing `menu-tool-option:collapsed-categories` preferences remain unchanged; unknown/new category keys default collapsed. Direct tool URL temporarily reveals only its active category, without persisting the route override.
- Native button category control with `aria-expanded`, `aria-controls`, labelled region, visible keyboard focus and 44px min touch target. Main's existing visual style, homepage search, cards and task navigation are preserved.
- `src/components/CollapsibleToolMenu.e2e.spec.ts` covers fresh desktop, ARIA relation, pointer + Enter/Space, saved preference after reload, direct JSON/JWT deep links and home reset, 390×844 touch + no overflow, and captures collapsed/expanded desktop + expanded mobile screenshots.
- **CI coverage correction:** PR #243 CI #45983829533 passed 142 existing tests, but the workflow used an explicit test-file list and did not include the new sidebar spec. Current PR head adds `src/components/CollapsibleToolMenu.e2e.spec.ts` to `.github/workflows/ci.yml` and uploads its `test-results/**/tool-category-*.png` screenshots. The previous 142-pass run is not evidence for #237; only current-head run can validate it.
- Exact current-head CI [#45986226735](https://github.com/yqh-core/dev-tools/actions/runs/45986226735), Verify/Build [#45986226704](https://github.com/yqh-core/dev-tools/actions/runs/45986226704), Pages #latest PR #243 Preview status must be refreshed were IN_PROGRESS at 10:47 UTC (Preview only). Older Verify #45983829639 is superseded by changed workflow; wait for current CI and inspect sidebar screenshots.

#### Homepage / next priorities / safeguards

- Main homepage Issue #231: production artifact #15189740788 inspected. Desktop hero y112–575; cards y627; consent panel y757–884 (720×127) overlaps first row. Mobile hero y120–1196 (1076px), preview y721–1169, consent panel y711–834 (370×123) covers preview; CTA remains visible, no overflow. Evidence https://github.com/yqh-core/dev-tools/issues/231#issuecomment-7215705387. Bounded placement/readability only; preserve Accept/Reject policy, no broad redesign.
- Priority: #241 current-head gates/artifacts first, then #243 current-head E2E/visual artifacts, then #231. Cookie/Settings restyle later. Don't spend time on low-sample GSC/AdSense loops.
- Existing Product Execution `6b07931a698c8191a5a948c912d627ba` and Weekday Product UX QA `6b07931b2678819186ee54e818945c69` remain enabled with original schedules and America/Chicago timezone. Prompt bodies refreshed to #241 head 1e6abea and #243 head c8d269c, exact check IDs above. Latest actual scheduled runs Nov 26; prompt updates are not executions, delivery unknown.
- #221 shared limiter Production deployment/binding/HMAC/WAF/restart/429 evidence OPEN; #214 independent API Studio Production Pages host/canonical/sitemap/robots/migration/rollback OPEN; #219 final brand/domain owner choice OPEN. No DNS/domain/Production changes without approval. Keep `/api-studio/` transition. Browser storage origin-scoped; secret masking is not encryption; request URL/headers/body pass through first-party Relay. DigImg #41 Windows Runner credential isolation remains unresolved; no arbitrary PR code on Administrator runner.
### Latest portfolio methods and cross-session memory

- Competitor review: `research/API_STUDIO_COMPETITOR_AND_VISUAL_SYSTEM_REVIEW_2026-11-27.md`, commit `9be231fac855d054a1d667554fa3b150b6019ac9`; current Hoppscotch, Postman v12, Primer and historically scoped JetBrains evidence.
- Professional terminology/copy standard: `strategy/NINE_SITE_HOME_AND_TOOL_UX_ACCEPTANCE_STANDARD_2026-11-27.md`, commit `87b54fd7005368667197740bb6efaa03b187bb85`. Retain correct technical terminology, briefly define unfamiliar terms at first use; tutorials follow task → steps → expected result → caveats; blog separates sourced facts from analysis.
- Product UX Playbook v1.5: content commit `0ccd6ae36f22e34e34f4078572776e079c7f2deb`, version commit `36528f99a5567d6ef608f12263a9be9ed444b3ca`. Ten products retain different art directions.
- Current compact control board: https://github.com/yqh-core/digdevbox-design-system/blob/main/strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md. Current dated continuation log: https://github.com/yqh-core/digdevbox-design-system/blob/main/ops/automation-runs/2026-11-27-api-studio-manual-continuation.md.

### Remaining launch gates

- **Issue #221 OPEN — shared relay limiter Production rollout.** Production still uses `API_RELAY_RATE_LIMIT_MODE=local`. The separate Worker at `workers/api-relay-limiter/wrangler.toml` has not been deployed and bound to Production. Required: `API_RELAY_LIMITER` binding to `IpRateLimiter`, `API_RELAY_RATE_LIMIT_HMAC_KEY` (32+ characters), account plan/spend/WAF review, Pages redeploy, and deployed cross-isolate, restart-persistence, 429/Retry-After and fail-closed verification. Do not claim shared enforcement or broadly promote the relay before this gate.
- **Issue #214 OPEN — independent product Production launch.** The product homepage/build/docs and branch Preview code are merged, but no second Production Cloudflare Pages project, approved primary host, canonical/sitemap production configuration, old/new URL map or migration/rollback acceptance exists. Keep `https://www.digdevbox.com/api-studio/` as a transition/fallback. The second Pages project must use `pnpm run build:api-studio`, output `dist-api-studio`, and retain the Pages Functions needed by `/api/apiproxy`.
- **Issue #219 OPEN — brand/domain selection.** “API Studio” is a working name only. Complete sourced collision/domain screening and obtain the owner's explicit final selection. No domain purchase, DNS, custom-host binding, canonical change or redirect before that decision.
- **Issue #213 is CLOSED / completed** after reconciliation of core workspace PRs #215–#218, #223 and child issues #220/#222. Request-history/data-file iteration remains a separate evidence-led product decision.
- **PR #234 MERGED** as `0548651af960119ed50aaf7882bbbac2669dfc2c`; Issue #233 CLOSED. The Data tools disclosure keeps Request / Folder / Run / Environment primary and groups lower-frequency Backup / Restore / Postman transfer under a keyboard-accessible collapsed disclosure. Hidden file inputs remain mounted; mobile targets are 44px and expanded collection root stays visible. Exact-head CI/Verify/Preview passed and desktop/mobile screenshots were inspected.

- **PR #236 MERGED** as `34f1b424fddf934397e43dee9a15a4a9bb33ecf7`; Issue #235 CLOSED. It fixes the desktop Environment selector truncation by reclaiming width from the redundant caption, retaining full tooltip/accessibility name and preserving Manage/count. Common value Default is readable at 1440×900; long value Staging-West-2-Production remains visible at 390×844 with Manage/count and no horizontal overflow. Product Verify/Build #45960165612, generic CI #45960165602 and exact-head Cloudflare Preview #140375840120 all passed on tested head `f29b597b415705252a9f4f8d74234abe69b903b7`. Preview https://470b5b66.coderkit.pages.dev/ is Preview, not Production. One test-role mismatch with Naive UI was corrected in the test locator only; product behavior did not change.

- **Post-merge mainline gates** are separate: merged SHA `34f1b424fddf934397e43dee9a15a4a9bb33ecf7` has CI #45960958458 and Verify/Build #45960958401 still running at latest poll; Cloudflare Pages #140378387490 succeeded at https://0874d945.coderkit.pages.dev/. This does not prove the separate API Studio Production hostname is live.

### Current evidence and product truth

- The last verified historical API Studio product-site Preview from PR #226 was https://62809fd5.coderkit.pages.dev/ for the old exact head `50755caa`. Do not call that the latest PR #232 Preview. The new PR #232 exact-head Preview was still building at the latest recorded check.
- The standalone product build intentionally omits production canonical URLs and sitemap until an approved HTTPS origin is configured. `/app/` stays noindex and out of the public sitemap.
- Collections/environment values persist in this browser's origin-scoped storage. Outbound request URL, headers and body pass through the first-party relay. Secret masking is not encryption at rest. Do not claim that requests are fully local or never leave the browser.
- No final brand/domain, second Production Pages project, DNS, production canonical, redirect or independent-origin user migration has been completed.

Details for cross-conversation continuation: [API Studio guided walkthrough work log in the design-system control repository](https://github.com/yqh-core/digdevbox-design-system/blob/main/ops/automation-runs/2026-11-27-api-studio-guided-walkthrough.md), [Issue #214](https://github.com/yqh-core/dev-tools/issues/214), [Issue #221](https://github.com/yqh-core/dev-tools/issues/221), [Issue #219](https://github.com/yqh-core/dev-tools/issues/219).

## Environment and package manager

`package.json` pins `pnpm@9.11.0`; `pnpm-lock.yaml` is committed.

```bash
pnpm install
pnpm dev
```

## Build and quality checks

Current scripts are defined in `package.json`. The production build includes locale registry checks, design-token generation, legacy canonical/noindex processing, Vue typechecking, Vite build, SEO generation, canonical-link checks and README synchronization verification.

```bash
pnpm build
pnpm test
pnpm test:e2e
pnpm typecheck
pnpm lint
pnpm tokens:check
pnpm i18n:check
```

Run additional targeted audits when relevant, including keyword mapping, example coverage, copy bindings and notes front matter. Use `pnpm run` and `package.json` as the source of truth; do not assume a successful Vite build means browser E2E passed.

## Homepage and UX scope

The broad DigDevBox Main homepage redesign remains CLOSED. Do not reopen it. Navigation follow-up [PR #243](https://github.com/yqh-core/dev-tools/pull/243) merged at `a739a1dee9613391eec8d4156202a0bc97127929`; Issue #237 is CLOSED. Fresh visitors now see tool-category groups collapsed, while saved preferences, direct-tool navigation, keyboard operation and mobile controls remain supported. The bounded homepage first-fold/consent overlap remains open as [Issue #231](https://github.com/yqh-core/dev-tools/issues/231); this is not a broad redesign. Cookie/Settings visual restyling is a separate later task. API Studio's dedicated product landing page remains separate and must preserve the Main site's own identity.

## Privacy and network behavior

The README describes most tools as local-first, with selected network-backed tools explicitly requiring a backend or upstream lookup. Before changing privacy copy, inspect the specific tool implementation and browser Network requests. Do not generalize one tool's privacy model to the entire site.

## Release workflow

- Check current issue/PR, branch, exact head SHA and WIP before coding.
- Run the relevant tests and inspect individual CI job steps; a parent workflow state is insufficient.
- Verify critical routes and tools in a browser at desktop and mobile sizes.
- Record exact commit, build/test results, Preview URL, production deployment SHA and live verification separately.
- Cloudflare production deployment, DNS and account settings remain owner-authorized operations.

## Scope guardrails

Keep the US/EU market and English-first direction. Improve existing tools, discovery and conversion rather than adding tools indiscriminately. Product changes should follow a complete user task from entry through successful result, including validation, error recovery, accessibility and mobile use. Historical production PASS does not automatically verify a new commit.

## API Studio implementation execution route

API Studio Issue #213 is CLOSED / completed; Issue #214 remains active for the independent product-site launch. This repository's own CI, Verify and E2E workflows run on GitHub-hosted Ubuntu runners, with Cloudflare Pages Preview for PRs; they must remain independent of the DigImg Windows self-hosted Runner. Do not change dev-tools workflows to use that Windows host. DigImg PR #41's identity/credential-isolation gate remains a separate requirement for DigImg work, not a blocker for dev-tools PRs.

## API Studio — authoritative product-boundary clarification

API Studio is an additional tenth independent product line, not one of the nine websites and not permanently a subpage of DigDevBox Main. It will have its own brand (final name after clearance), separate registrable primary domain, homepage, workspace, docs/tutorials, changelog and growth plan. The “by DigDevBox” endorsement may preserve the parent-brand relationship.

The old www.digdevbox.com/api-studio/ route is retained as a transition and fallback only. No new brand or domain is selected yet. Do not register a domain, configure DNS or force redirects before explicit owner selection. Do not force migration before complete user-controlled backup/restore and tested import on the new origin.

Current implementation remains in this repository initially. Dedicated product build/Pages project is the planned deployment separation; repository split is not an immediate prerequisite.


### Exact-head recheck note — 2026-11-27 (current continuation)

- **Main navigation PR #243 / Issue #237:** MERGED as `a739a1dee9613391eec8d4156202a0bc97127929`. Exact pre-merge CI #45991147054 and Verify/Build #45991146995 succeeded on PR head `1a8df6fb7c2b32c154a2a28a127be7fb489fe390`; Preview https://474ee973.coderkit.pages.dev/. Screenshot artifact #15194530585 was reviewed at desktop and 390px mobile. Main post-merge Verify #45992244063 succeeded; main CI #45992243976 and deployment-linked smoke/crawl were still being checked at the latest recorded status. Issue #237 is CLOSED.
- **API Studio PR #241 / Issue #240:** OPEN; branch `test/api-studio-first-request-journey-20261127`; current head `0c46f69107560eacfda7bae4972e11dd3065227f`. The earlier `49ebc33` head passed Lint, unit tests and typecheck but Verify's first-use journey failed only at the mobile Retry hit-test. The Playwright trace showed the test had already received a 200 response, passed 2/2 assertions, reloaded the saved request/environment and completed a Collection Runner run. The failing hit-test mixed the locator's frame-relative bounding box with `elementFromPoint()` viewport coordinates after scrolling. Commit `0c46f69` now derives the hit point directly from the button's DOM `getBoundingClientRect()`; the 44px mobile target and hit-test remain mandatory.
- **Current exact-head gates for #241:** CI [#45992743233](https://github.com/yqh-core/dev-tools/actions/runs/45992743233) and Verify/Build [#45992743375](https://github.com/yqh-core/dev-tools/actions/runs/45992743375) were IN_PROGRESS at the latest poll. Cloudflare Pages Preview for `0c46f69` was BUILD IN PROGRESS. No merge or production claim until those exact-head gates and screenshot review pass.
- **Main merge follow-up:** Verify #45992244063 PASS on `a739a1d`; CI #45992243976 was still in the Chromium E2E step. Production crawl #45992511562 PASS; post-deploy smoke #45992581663 and a second crawl #45992581732 were still IN_PROGRESS. Refresh those runs before marking production verification complete.
- **Next homepage task:** Issue #231 is queued after #241. The current baseline has a 1,076px mobile hero at 390×844; consent overlaps the preview on mobile and the first card row on desktop. Keep this change tightly scoped to hero/consent first-fold placement. The broad homepage redesign remains closed.
- **Long-term portfolio/UX method:** use `NINE_SITE_HOME_AND_TOOL_UX_ACCEPTANCE_STANDARD_2026-11-27.md` v1.1 and the execution board. Each original site keeps its own art direction. API Studio is the tenth independent product; its selected brand/domain (#219), separate Production Pages/host/migration (#214) and shared relay enforcement (#221) remain separate gates. The previously explored subdomain option is superseded by the owner decision requiring a separate registrable primary domain.

### Exact-head continuation update — 2026-11-27 11:56 UTC

- PR #241 current head 2284f401d8498dea049b801bd0c1b65143ec2483. Verify/Build #45994003220 SUCCESS (separate product build, Chromium journey, output checks, visual artifacts). CI #45994003286 still IN_PROGRESS at production build; earlier lint, relay/DO lint, Worker dry-run, unit tests and typecheck passed. Pages Preview still BUILD IN PROGRESS. Do not merge before every gate.
- Product defect: .api-mini-action defaulted to 28px, Retry inherited the undersized target. PR sets .api-error-retry min-height 44px on mobile while leaving utility controls compact. Current browser journey passes 503 → manual Retry → 200 OK, 2/2 assertions, persisted request/environment, Collection Runner and keyboard send. Artifact #15195511539 inspected.
- PR #240 comment #7217653167 records exact evidence. Issue #231 comment #7217588490 records measured Main geometry and bounded UX plan.
- Main PR #243 merged; #237 closed. Follow-up doc commit 247fa78 Verify passed; current main CI and deploy smoke/crawl still need refreshed status.

### Current continuation override — 2026-11-27 ~12:07 UTC

Older #241 failure/IN_PROGRESS notes above are historical and superseded by this update.

- API Studio PR #241 MERGED as `91cadeac03f6a10556a823927c20b8b60e928575`; Issue #240 auto-closed. Exact-head CI #45994003286, Verify/Build #45994003220 and Cloudflare Preview all PASS. Merge-SHA Verify #45995130660 PASS, main Pages deployment check PASS, smoke #45995248568 PASS. Main CI #45995130686 was still running targeted E2E; smoke #45995642782 and crawl #45995248793 still in progress/queued.
- API Studio mobile Retry product defect was 28px inherited minimum; fixed to 44px for `.api-error-retry` only. Screenshot artifact #15195511539 reviewed: 503, retry to 200 OK, 2/2 assertions, keyboard path.
- Next active bounded Main task: Issue #231 / draft PR #244, branch `feat/homepage-first-fold-consent-20261127`, exact head `707534f17a6273d3148f6ebb3733713abdfed53f`. Current CI #45995824554, Verify #45995824340 IN_PROGRESS at ~12:07 UTC. PR Preview/visual evidence pending.
- PR #244 changes mobile hero spacing and preview density; only undecided Main homepage consent is in-flow after hero. Other routes keep fixed consent. Accept/Reject, `digdevbox.analytics-consent.v1`, default-denied GA behavior and Privacy choices reopening remain. No relay/Worker/Cloudflare account changes.
- Issue #231 comment #7217588490 has measurements and scope; comment #7217856270 has implementation detail. Do not merge until exact-head CI/Verify/Preview and visual screenshot acceptance all pass.
- Issue #221 remains OPEN; shared production limiter not enabled. API Studio brand/domain #219 and separate Pages host/migration #214 remain separate gates.
### Current Main homepage PR — 2026-11-27 (latest exact head)

- Draft PR #244 / Issue #231 current head `6553b4160a5ed8e9236d44a82c5c097b4dd5ae45`.
- Earlier head `110745c` reached browser E2E; one test measured the mobile inline consent panel at 157px vs the ≤150px acceptance cap. The rest of that browser suite passed. Unit tests also reported queued observer callbacks against disposed jsdom state.
- Current head reduces inline mobile consent copy size, padding, gaps and margins while keeping both buttons at 44px; observer now disconnects when its captured document/window is disposed/replaced. It also adds a SPA navigation home→tools placement test.
- CI #45998083617 and Verify/Build #45998083508 are pending/in progress; exact-head Preview pending. Earlier SHA preview/status must not be substituted. Do not merge until exact-head browser tests, all workflows, preview, and screenshots pass.
- API Studio PR #241 and Main nav PR #243 remain merged and verified as recorded above.

### Latest PR #244 status — 2026-11-27 ~12:38 UTC

- Current exact branch head `7d431b414a8d92bb113eb455c600796533ec4a80`; PR #244 draft/open. CI #46000300303, Verify #46000300487 and Cloudflare Pages Preview are IN_PROGRESS. Latest CI Lint, relay/DO lint, worker dry-run and unit tests passed; typecheck in progress. Verify example coverage/crawler self-check passed; typecheck/build in progress. Do not merge until exact-head gates and final screenshots pass.
- Latest branch includes: mobile hero density/fully-visible preview CTA geometry test; inline homepage consent with SPA route transitions and preserved Reject/Accept behavior; privacy disclosure correction in EN/ZH differentiating local processing, API relay and external lookups. E2E checks privacy statements.
- PR #244 comment #7218518644 records the privacy copy correction.
- Long-term content/copy standard: `PRODUCT_UX_EXECUTION_PLAYBOOK.md` v1.6 (ten-product terminology/tutorial/blog voice); API Studio delivery roadmap reconciled and competitive review updated so shipped PR #223 Runner is not misrepresented as pending.
- Current homepage recommendations already comprise five task groups (API, JSON/Data, JWT/Auth, Calculate/Convert, Network). Next task after merge: audit these and the actual tool pages for technical accuracy, short useful instructions, examples and caveats; no duplicate recommendation section.
- PRs #223, #241, #243 merged; related #222/#240/#237 closed. #221/#214/#219 remain owner/production gates.

### Current PR #244 exact-head override — 2026-11-27 ~13:01 UTC

- Current head `09a229fdceba615ba1be5eaf6266a08d73d31a7f`. CI #46003470631: Lint + Relay/Worker lint/bundle PASS; unit tests running. Verify #46003470618: example and crawler checks PASS; typecheck/build running. Exact current-head Preview in progress at dashboard b947f587-18c6-420a-9ca1-fc4c0a8ec3f8. No merge until all exact-head checks pass and updated screenshots are reviewed.
- `3fbcafe` CI was blocked only by a single double-quoted `localStorage` string in `src/pages/home-task-discovery.e2e.spec.ts`; `09a229f` fixes the quote style.
- Current branch now also clarifies hero/speed claims around local vs network-backed tasks, and adds an explicit browser `localStorage` (not encrypted storage) disclosure for API Debugger history and API Studio collections/environment values. EN/ZH copy and Playwright assertions are updated.
- Predecessor head `ab141fa` CI/Verify/Preview were all successful; visual artifact #15198632896 inspected. Current head requires new exact-head tests and screenshots.

### Latest continuation state — 2026-11-27 ~13:31 UTC

- Main homepage PR #244 MERGED as `6e09284c776c5fc4092a4965208824c6f1054ed9`; #231 closed. Main CI #46006150244 and Verify #46006150115 PASS; post-deploy smoke #46006594441 PASS. Exact production homepage visual run #140534778835 still running; all-site crawl #46006594388 deployment wait passed, DigImg done, Main/IP crawling, lower-priority site crawls queued.
- Active PR #245 draft head `79249126892be5db4661dfa7cf465da28f32b6e1`. Verify/Build #46007145754 SUCCESS. CI #46007145620 Lint/Worker/unit tests/typecheck PASS; main build running. Unit test failures from previous head `3b30b26` have been fixed by updating Chinese wording assertion and replacing brittle hard-coded API guide step/FAQ counts with capability and EN/ZH parity checks. No merge until CI success.
- PR #245 guide corrects supported `pm.*` subset, CSV/JSON data file semantics, data sent through relay when used in requests, storage/secret limits and unsupported methods. No runtime feature changes.
- After #245: audit Main's five existing flagship groups and target pages, starting with JSON/structured data, then JWT, calculations, HTTP/network.
- Scheduler remains enabled; last actual run records still Nov26 at 13:26 live peek; no Nov27 execution claimed.


---

## API Studio Guide 05 — latest handoff, 2026-11-29

- Guide 05 PR #294 MERGED at f9051d1b39d049fb56d2e6e6cc04b5b285755d5f; Issue #293 CLOSED.
- Feature head fbfd205d6513bf3d26be5a080093e5f56dc3b4a3: CI #46221241765 SUCCESS; dedicated Verify/Build #46221241763 SUCCESS; Cloudflare Preview SUCCESS; artifact #15293983119 reviewed at 320/360/390/1440 with no overflow/overlap and zero Relay calls when viewing guide.
- Public route /docs/authorization/ documents five implemented auth modes, exact destinations, environment placeholders, masking/reveal, collision choices, explicit Send, 401/403, localStorage limits and unsupported modes. Basic Auth Base64 is not encryption; query-key exposure is disclosed.
- No runtime Relay or Cloudflare Production account settings changed. Preview is not the independent API Studio Production host.
- Actual scheduled run history reviewed: Product Execution b20049ed (Nov 28) predates #287/#288/#294; Weekday UX QA e7fcdae2 (Nov 27) covered Main ETA Calculator #250. Both automations remain enabled with original IDs, flexible schedules and America/Chicago timezone. Weekly SEO automation remains UNKNOWN.
- Current release gates: #221 shared Relay Production enforcement, #214 independent Pages Production host, #219 manual official trademark searches/counsel. Keep legacy /api-studio/ fallback.
- Detailed execution evidence: https://github.com/yqh-core/digdevbox-design-system/blob/main/ops/engineering-sessions/2026-11-29-api-studio-authorization-guide-05.md


---

## Cloudflare release preflight — 2026-11-29

- Source-verified operator runbook: https://github.com/yqh-core/digdevbox-design-system/blob/main/ops/runbooks/API_STUDIO_CLOUDFLARE_RELEASE_RUNBOOK_2026-11-29.md
- Important monorepo correction: Pages Function is repository-root functions/api/apiproxy.js. The product build script sets the Vite app root internally to product-api-studio and emits dist-api-studio/. The independent Cloudflare Pages project must keep Root directory at the repository root, Build command pnpm run build:api-studio, Build output dist-api-studio. Do not set Pages Root directory to product-api-studio or dist-api-studio, or the root Functions directory may be excluded.
- Pages supports multiple projects from one repository. Default build watch paths trigger all connected Pages projects for any file change; keep broad/default until a complete dependency map exists, then optimize without excluding shared src/scripts/functions/package/lockfile inputs.
- Custom subdomain sequence: associate apistudio.digdevbox.com in the new Pages project's Custom domains UI first, then verify CNAME to that project's pages.dev host. A manual CNAME without project association may return 522. No second registrable domain or parent-zone nameserver migration is required for this subdomain.
- Workers Rate Limiting API is approximate/eventually consistent and per-location; strict global limits should use the existing SQLite-backed Durable Object. Keep API_RELAY_RATE_LIMIT_MODE=local until Worker deployment, Production binding, HMAC secret, WAF/capacity, cross-isolate/restart/429/fail-closed proofs are recorded.
- Official Cloudflare docs reviewed: Pages Functions, Pages monorepos, build watch paths, custom domains, Rate Limiting, Durable Objects and Workers limits. No Cloudflare-specific ChatGPT connector was found; no account-side changes were performed.
- Current release gates #214 and #221 remain open; #219 remains preliminary. API Studio Guide 05 PR #294 is merged and Issue #293 closed. Preserve the legacy /api-studio/ fallback.

## API Studio live release preflight — 2026-11-29 12:40 UTC+8
- Guide 05 PR #294 merged at f9051d1b39d049fb56d2e6e6cc04b5b285755d5f; #293 closed. Exact feature CI #46221241765, Verify/Build #46221241763 and Preview passed; artifact #15293983119 inspected at 320/360/390/1440.
- Brand: retain API Studio — by DigDevBox. IBM API Studio is a current adjacent-category use; make DigDevBox prominent as source identifier. No legal clearance; USPTO serial-numbered record set not retrieved, WIPO manual search and counsel remain.
- Relay: HMAC-SHA256 per-IP identity; 30/min, 10/10s burst, 4 concurrent, 20s leases; 12s upstream timeout; shared-mode errors fail-closed. Production remains API_RELAY_RATE_LIMIT_MODE=local.
- Independent Pages: root directory repository root (to include functions/api/apiproxy.js), build pnpm run build:api-studio, output dist-api-studio/, host apistudio.digdevbox.com. Associate Custom Domain through Pages first; then verify CNAME/TLS.
- Cloudflare docs require many-identity load/capacity/spending-limit tests; in-memory test simulation does not prove deployed cross-isolate/restart. No Cloudflare connector/account control found; no DNS/Production mutation made. Keep the old /api-studio/ fallback.
- Automation history: Product Execution b20049ed (Nov 28) predates #287/#288/#294; UX QA e7fcdae2 (Nov 27) covered Main ETA Calculator #250. Both enabled IDs/cadences/timezones unchanged; Weekly SEO remains UNKNOWN.

## Live continuation — 2026-11-29 13:05 UTC+8 — validator regression PR #295 + Cloudflare account constraints

### API Studio code-quality delivery
- Found a real gap in `scripts/check-api-studio-build.mjs`: Authorization Guide 05 had been added to Vite input and SEO route generation, but the standalone output validator did not require `docs/authorization/index.html`, validate its route metadata/canonical, or require it in the sitemap.
- Created sole current code WIP [PR #295](https://github.com/yqh-core/dev-tools/pull/295), branch `fix/api-studio-authorization-build-contract-20261129`, exact head `bc596cf14b4a7f79a433bed870d145def21138e1`, one file and 7 additions. It adds the guide output requirement, route contract, docs-index link assertion and checks every public route is present in a configured-origin sitemap while /app/ remains excluded.
- Exact-head Actions started: Verify #46224375067 and CI #46224375114. At last poll both remained IN_PROGRESS. Verify had passed dependency install, example coverage gate and SEO crawl self-check; typecheck/build was running. CI had passed setup, dependency install, main lint, relay lint and Worker bundle; unit tests were running. Pages Preview check had not yet surfaced. No merge until both Actions and Preview succeed and exact build outputs are verified.
- This PR changes no UI, runtime, Relay behavior, secrets or Production config.

### Stale branch cleanup
- Design-system documentation PR #23 was closed as superseded after live compare showed 37 commits ahead / 21 behind (diverged), while its audit-gate run #46220774971 remained queued with four queued jobs and no artifacts. Its body still incorrectly described Guide 05 as draft and CI in progress.
- The useful current state already lives on main in START_HERE, control board, product plan, automation register, release runbook, dated execution log and dev-tools DEVELOPER_HANDOFF.
- Old commercial-overhaul PR #1 and its linked issue #1 are already CLOSED; branch comparison was 4 ahead / 513 behind. Not current API Studio work.

### New official Cloudflare constraints / issue updates
- Cloudflare Pages current monorepo docs (updated 2026-11-28) confirm maximum **5 Pages projects per repository**; each needs a unique project name. Any repository file change triggers each connected project by default unless build-watch-path/branch configuration excludes it. Existing connection count for `yqh-core/dev-tools` is UNKNOWN pending account access. Added to #214 comment #7250607744.
- Durable Objects spending-limit docs (updated 2026-11-13) state that once the account-wide cap takes effect, new DO stub requests, SQL reads/writes/storage growth and new setAlarm() calls are rejected; pending alarms are held while blocked. The limit does not guarantee an exact maximum invoice because enforcement/reporting is delayed and ongoing charges can continue. Added recovery/alert/fail-closed acceptance to #221 comment #7250608126.
- Official docs: https://developers.cloudflare.com/pages/configuration/monorepos/ ; https://developers.cloudflare.com/durable-objects/platform/spend-management/ ; https://developers.cloudflare.com/durable-objects/platform/limits/ ; https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- No Cloudflare account control is available; project count, Pages project, DNS, TLS, Worker, DO production binding, HMAC secret, WAF and spend cap remain unverified/unmodified.

### Automation state
- Product Execution and Weekday UX QA prompts updated to PR #295, exact head, current runs and stale branch cleanup. Both enabled states, original IDs, daily/weekday flexible schedules and America/Chicago timezone preserved.
- Last actual task runs remain stale: Product Execution b20049ed (Nov 28) predates #295; UX QA e7fcdae2 (Nov 27) covered Main ETA Calculator #250 only. Weekly SEO automation existence/status UNKNOWN.
- No manual or duplicate automation was triggered.

### Next action
Poll exact-head #295 CI, Verify and Pages Preview. Fix reproducible failures without weakening assertions; inspect exact artifact; then merge and independently verify merge SHA. Keep #214/#221 account-side release gates and #219 manual mark/counsel review separate.


## Latest continuation — 2026-11-29 13:35 UTC+8 — PR #295 formal-origin build contract

- API Studio validation-only PR [#295](https://github.com/yqh-core/dev-tools/pull/295), branch `fix/api-studio-authorization-build-contract-20261129`, exact head `df9f3d8169be7d97725d22ae67fdb9004763995b`; two files only: `scripts/check-api-studio-build.mjs` and `.github/workflows/verify.yml`.
- Fix: validator now requires `docs/authorization/index.html`, checks Guide 05 route metadata, docs-index link and every public route in Sitemap; keeps `/app/` noindex and out of sitemap. Dedicated Verify build injects the owner-selected origin `https://apistudio.digdevbox.com` so the production-origin branch is exercised.
- Exact-head dedicated Verify #46224803076: **SUCCESS (19/19 steps)**. Product build and Chromium browser acceptance passed; output validator and artifacts upload passed.
- Exact artifact #15295157467 inspected: seven sitemap URLs all use the selected host; all seven public route HTML files have matching canonical, OpenGraph URL and JSON-LD. `/app/` has noindex,nofollow, no canonical and is excluded from sitemap. `robots.txt` disallows /app/ and points to selected sitemap.
- Visual artifact #15295691236 inspected at 320×844 and 1440×900; Authorization guide readable, mobile code examples wrap, no clipping/horizontal overflow.
- Latest generic CI #46224803115 is still **IN_PROGRESS** at broad Chromium E2E; prior Lint, Relay/Worker lint+bundle, unit tests, typecheck and Main build passed. Do not mark PR complete/merge before CI terminal-success. Previous branch commit #bc596cf run is superseded by df9f3d8.
- Cloudflare Pages bot comment for this `fix/` branch is a Main-site preview, not an API Studio standalone preview: the Pages routing script only emits Studio preview for `feat/api-studio-*`. This PR only alters test/Verify config; exact standalone product build + artifact from dedicated Verify is the correct validation. Do not conflate the bot's preview URL with independent-host Production.
- Fixed stale portfolio map wording: `docs/PROJECT_PORTFOLIO_AND_REPOSITORY_MAP.md` now confirms owner-selected **API Studio — by DigDevBox** / `https://apistudio.digdevbox.com`, no separate registrable domain, while retaining nine-site `sites.json` until actual host Production is verified. Portfolio map commit: `c45792a85e3f6c9910260531721e6f8a6fe054f7`.
- Current independent launch gates remain #221 shared Relay Production setup and #214 Pages project/domain/DNS/TLS/functions/origin/migration/rollback. #219 official register/counsel check remains preliminary. No Cloudflare account access; no DNS/Production mutations.

## PR #295 merged — 2026-11-29 13:40 UTC+8

- Validation-only PR #295 merged successfully at `70169144ef9a863d7bb8205c420a9d2deb49ab29`; branch head `df9f3d8169be7d97725d22ae67fdb9004763995b). Issue #295 is CLOSED.
- Exact feature-head Verify #46224803076 **SUCCESS (19/19)** and CI #46224803115 **SUCCESS**. Feature-head broad Chromium E2E passed. Formal-origin artifact #15295157467 checked; all seven public API Studio routes carry the selected host's canonical, OG URL and JSON-LD; sitemap has all seven, `/app/` excluded; `robots.txt` points at the selected host. Visual artifact #15295691236 checked at 320×844 and 1440×900.
- Merge-SHA post-merge runs started: CI #46225431964, Verify #46225431981, Cloudflare Pages Main #141229312120. All were IN_PROGRESS at latest poll; recheck before claiming merge-SHA completion. Pages Main build is the existing DigDevBox Main project; this validation-only commit does not deploy the independent API Studio hostname.
- Updated portfolio identity map: `docs/PROJECT_PORTFOLIO_AND_REPOSITORY_MAP.md` commit `c45792a85e3f6c9910260531721e6f8a6fe054f7` now records API Studio — by DigDevBox / `apistudio.digdevbox.com`, no separate domain purchase, and keeps the nine-site `sites.json` deployment inventory until Studio is actually launched.
- This merge adds no app runtime/UI/Relay changes and makes no Cloudflare Production, DNS, TLS, Worker, DO, HMAC, WAF, billing or independent Pages configuration change.
- Remaining launch blockers: #221 shared Relay Production setup/DO binding/HMAC/WAF/many-IP/cross-isolate/restart/fail-closed/spending-limit validation; #214 independent Pages project/host/TLS/routes/metadata/Functions/origin migration/rollback; #219 manual official mark register searches and qualified counsel.
- Next: verify merge-SHA runs #46225431964/#46225431981 and Pages Main result separately; then proceed with authorized #221/#214 account-side work when available. Preserve legacy `/api-studio/` fallback.

## Latest relay alarm spend-cap regression coverage — 2026-11-29

- New test-only PR [#296](https://github.com/yqh-core/dev-tools/pull/296), branch `feat/api-studio-relay-spend-cap-recovery-20261129`, head `32312fe76973a9768f9f1f7f58eb91cc39a1266e). Only two test files changed: `tests/workers/api-relay-limiter.test.mjs` and `tests/functions/apiproxy.test.mjs`.
- Adds coverage for Durable Object `setAlarm()` rejection during acquisition (503, no committed limiter state), Pages Relay 503 before upstream fetch, and self-recovery after a simulated >7-day alarm deletion: the next successful acquire prunes expired state and re-arms cleanup.
- Exact-head CI #46225916418 and Verify #46225916432 were IN_PROGRESS at latest poll; Pages API Studio branch Preview was also in progress. Do not merge until terminal-success and inspect exact test output. Simulation is not a live Production spend-cap exercise.
- #221 clarification comment #7250816705: there is no separate admin recovery endpoint. Existing `ensureCleanupAlarm()` calls `getAlarm()` and, if null, calls `setAlarm()` during the next successful acquire, after pruning expired timestamps and leases.
- Post-merge PR #295 validation contract mainline checks: CI #46225431964 SUCCESS; Verify #46225431981 SUCCESS; Cloudflare Pages Main #141229312120 was still IN_PROGRESS at last check. Pages Main is not independent API Studio host Production.
- Independent-host #214 and shared Relay #221 account-side gates remain. No Cloudflare account changes.

## PR #296 merged — Durable Object alarm spend-cap regression tests — 2026-11-29 14:15 UTC+8

### Delivery / exact evidence
- Test-only PR [#296](https://github.com/yqh-core/dev-tools/pull/296) MERGED at `67cd3794f4139bc2dc87f21406eef061ddc6d3ee`; Issue #296 CLOSED.
- Feature head `32312fe76973a9768f9f1f7f58eb91cc39a1266e`.
- Exact-head generic CI #46225916418 SUCCESS, **27/27 workflow steps**.
- Exact-head API Studio Verify #46225916432 SUCCESS, **19/19 workflow steps**.
- Exact API Studio branch Preview SUCCESS: `https://feat-api-studio-relay-spend.coderkit.pages.dev`. This is Preview, not Production.
- Unit summary in CI: **130 test files / 1,493 unit tests passed**.
- Browser summary in CI: **188 Chromium E2E passed**.
- Product dist artifact #15296102469, visual artifact #15295913210, and general CI screenshot artifacts uploaded. Product output was manually checked unchanged: Guide 05 present; all seven public routes canonical/OG/JSON-LD use the selected host; sitemap has all seven; /app/ is noindex/no canonical/no sitemap; robots points to selected-host sitemap.
- Two test files only: `tests/workers/api-relay-limiter.test.mjs`, `tests/functions/apiproxy.test.mjs`. No relay production logic, UI, Cloudflare config, secret, DNS, WAF, billing or Production mode change.

### New test behavior
1. DO unit test forces `setAlarm()` to reject during acquire. The storage transaction returns 503 `limiter_unavailable`; limiter state is not committed and no alarm is scheduled.
2. Pages Relay integration test forces DO `setAlarm()` to reject and proves the Relay returns 503 before upstream fetch (fetch spy remains untouched).
3. Seven-day recovery test simulates Cloudflare deleting an alarm held beyond seven days, advances the clock by eight days and makes a new acquire. The existing `ensureCleanupAlarm()` drops expired timestamps/leases and re-arms cleanup for the newly admitted request.

Cloudflare's current DO spend-cap docs say held alarms can be deleted if held more than seven days. This code does not have a separate admin recovery endpoint; the next successful acquire performs recovery by observing `getAlarm() === null` then calling `setAlarm()`. If the spend cap still blocks DO operations, requests remain fail-closed 503. The tests are deterministic simulations—not a live account spend-cap drill.

### Mainline post-merge checks
- Merge-SHA CI #46226705169 and Verify #46226705155 started after merge; at latest poll both were IN_PROGRESS (CI had 5 completed steps; Verify 7). Re-poll before claiming post-merge terminal status.
- Cloudflare Pages check for this merge SHA was IN_PROGRESS at last poll. This is the shared Main Pages project; not independent API Studio Production.

### Release gates unchanged
- #221 stays OPEN until authorized Cloudflare Worker/Production DO binding/HMAC/WAF/capacity/spend-alert configuration and real cross-isolate/restart/429/Retry-After/fail-closed/no-upstream tests are attached. Production remains `API_RELAY_RATE_LIMIT_MODE=local`.
- #214 stays OPEN until independent Pages project, custom domain/DNS/TLS, Functions, host metadata/routes, origin migration, rollback and independent-host Production Smoke all pass.
- #219 remains preliminary pending manual USPTO/WIPO/national-register searches and counsel. Owner-approved name/host remains API Studio — by DigDevBox / `apistudio.digdevbox.com`; no separate registrable domain.
- No Cloudflare account authority was available, so no account-side mutation.

### Automation integrity
- Product Execution and Weekday UX QA remain enabled; original IDs, flexible schedules, America/Chicago timezone preserved.
- Historic run IDs `b20049ed-ffc4-832a-9279-b7d663fbf534` (Product Execution) and `e7fcdae2-5814-8329-9901-01c6c9be6b2f` (UX QA) remain stale; do not attribute them to this work. Weekly SEO automation existence/state remains UNKNOWN.


## Latest product-handoff cleanup — docs PR #297 — 2026-11-29 14:30 UTC+8

- Found stale product-api-studio/README.md: it still claimed that the final product brand / primary domain were pending and required a separate registrable domain, despite the owner-confirmed decision to use **API Studio — by DigDevBox** at https://apistudio.digdevbox.com. Its route list also omitted Guide 05.
- Opened documentation-only [PR #297](https://github.com/yqh-core/dev-tools/pull/297), branch feat/api-studio-product-handoff-20261129, exact head 0e602ec53919d523203ce0d455e7c8e09c42d9e0, one file only, 57 additions / 22 deletions.
- New README documents the settled identity/host, /docs/authorization/, independent Pages project settings (repository-root project root, pnpm run build:api-studio, dist-api-studio/), root Pages Function inclusion, five-project-per-repository cap, Preview-vs-Production boundary, Custom Domains association before CNAME and open #214/#221/#219 release gates.
- PR #297 remains Draft / mergeable. Exact-head CI #46226881740 and Verify #46226881752 are IN_PROGRESS at last poll (CI through unit tests, Verify through typecheck/build); Cloudflare Pages API Studio branch Preview also IN_PROGRESS. Keep draft; do not merge until all checks terminal-success and preview reviewed.
- This is a docs-only cleanup; no runtime/UI/Relay/Production changes. Preserve legacy /api-studio/ fallback.
- PR #296 now merged at 67cd3794f4139bc2dc87f21406eef061ddc6d3ee; exact feature CI/Verify and Studio Preview passed. Merge-SHA CI #46226705169, Verify #46226705155 and Pages were still in progress at last poll; re-check separately. This Pages result is the shared Main project, not the independent Studio Production host.

## PR #296 merge-SHA terminal verification + PR #297 exact-head state — 2026-11-29 14:40 UTC+8

### PR #296 merged alarm test suite — merge-SHA complete
- Merge SHA: 67cd3794f4139bc2dc87f21406eef061ddc6d3ee.
- Merge-SHA generic CI #46226705169: SUCCESS, 27/27 steps.
- Merge-SHA dedicated API Studio Verify #46226705155: SUCCESS, 19/19 steps.
- Merge-SHA Cloudflare Pages Main #141235? (use actual check-run) is terminal SUCCESS. This validates the shared DigDevBox Main build only, not the independent API Studio Pages project or selected host.
- Test-only PR #296 exact head CI/Verify/Studio Preview passed; 130 files / 1,493 unit tests and 188 Chromium E2E; DO setAlarm failure rollback + Relay 503/no upstream + eight-day deleted-alarm recovery tests are merged.

### PR #297 product handoff docs cleanup — current sole WIP
- Draft docs-only PR #297; head 0e602ec53919d523203ce0d455e7c8e09c42d9e0; file product-api-studio/README.md only.
- Dedicated API Studio Verify #46226881752 SUCCESS 19/19; API Studio branch Preview #141235121934 SUCCESS at https://feat-api-studio-product-hand.coderkit.pages.dev.
- Generic CI #46226881740: 12 prior steps success; broad Chromium E2E is still IN_PROGRESS; no failures. Do not merge until the E2E step is terminal-success.
- PR #297 corrects stale branding/domain guidance to owner-selected API Studio — by DigDevBox / apistudio.digdevbox.com; no separate registrable domain; includes Guide 05, root Pages project settings, build command/output, root Functions, five project cap, custom-domain association and Preview/Production distinction.
- Because the file is README only, it does not change product output. Preview is supporting build evidence, not a production claim.

### Independent launch boundaries remain
- #221 shared Relay Production Worker/DO/HMAC/WAF/capacity/spend-alert/cross-isolate/restart/fail-closed validation still requires authorized Cloudflare account access; Production stays API_RELAY_RATE_LIMIT_MODE=local.
- #214 second Pages Production project/host DNS/TLS/routes/metadata/Functions/origin migration/rollback/Production Smoke still requires authorized account action. Keep legacy /api-studio/ fallback.
- #219 official manual trademark register review and counsel remains preliminary; no legal clearance.

## Latest execution checkpoint — 2026-11-29 13:05 Asia/Singapore (supersedes earlier PR #297 pending-CI notes)

- PR #297 merged successfully by squash: https://github.com/yqh-core/dev-tools/pull/297; merge SHA `dbd1f92436bb8ae0f270008e3626aeac85da3823`. Exact head `0e602ec53919d523203ce0d455e7c8e09c42d9e0`; one documentation file changed: `product-api-studio/README.md`.
- Exact-head Generic CI #46226881740 completed SUCCESS; dedicated API Studio Verify #46226881752 SUCCESS (19/19); Cloudflare API Studio branch Preview #141235121934 SUCCESS. PR was marked Ready only after terminal CI success, then merged with expected-head SHA guard.
- Main branch README verified after merge (blob `2d120a9ade6d658702e9a66b1418956acf8e151d`): selected identity API Studio — by DigDevBox; host `https://apistudio.digdevbox.com`; no separate registrable domain requirement; Guide 05 and exact Pages root/build/output/Functions setup; explicit Preview vs Production boundary.
- Post-merge workflow runs / commit statuses for merge SHA were not surfaced by the available GitHub status endpoint at this check. Do not claim merge-SHA CI/deployment success; re-poll if/when checks appear. PR merge and exact-head checks are confirmed.
- PR #296 remains merged at `67cd3794f4139bc2dc87f21406eef061ddc6d3ee`; its feature and merge-SHA validation had already passed as recorded above.
- #214 independent Pages Production host and #221 shared Relay Production hardening remain open account-side gates. Production Relay remains `API_RELAY_RATE_LIMIT_MODE=local`; retain `/api-studio/` fallback. #219 trademark review remains preliminary; no legal clearance. No Cloudflare DNS/Pages/Worker/DO/HMAC/WAF/billing/Production changes were made.
- Existing Product Execution and Weekday UX QA automations were refreshed with this latest checkpoint. Both remain enabled with original IDs, daily / weekday-flexible schedules and America/Chicago timezone. No duplicate automation was created.


## Latest execution checkpoint — PR #297 merged and release-gate refresh — 2026-11-29 14:17 Asia/Singapore

- Documentation PR [#297](https://github.com/yqh-core/dev-tools/pull/297) is MERGED at `dbd1f92436bb8ae0f270008e3626aeac85da3823`; exact feature head `0e602ec53919d523203ce0d455e7c8e09c42d9e0`. It changes only `product-api-studio/README.md` (owner-selected API Studio — by DigDevBox / `apistudio.digdevbox.com`; no separate registrable domain; Guide 05; repository-root Pages configuration; build/output; root Functions; Preview/Production boundary).
- Exact-head CI #46226881740 SUCCESS; dedicated API Studio Verify #46226881752 SUCCESS (19/19); API Studio Pages Preview #141235121934 SUCCESS. PR marked Ready and squash-merged only after exact-head CI terminal success.
- Post-merge commit check query for `dbd1f92436bb8ae0f270008e3626aeac85da3823` returned no status entries through the available GitHub status endpoint. Do not claim merge-SHA CI or a production deploy based on PR-head checks. Re-poll if new checks become visible.
- Added current release-gate comments: #214 comment #7251777205 and #221 comment #7251777588. #214 remains blocked on authorized Pages project inventory/provisioning, custom-domain association, DNS/TLS, direct route/metadata/Functions/Relay acceptance, data migration, rollback and production smoke. #221 remains blocked on Worker deployment, Production DO binding, HMAC secret, WAF/capacity/spend review and real cross-isolate/restart/fail-closed validation.
- #296 remains merged; merge-SHA CI #46226705169 SUCCESS 27/27, Verify #46226705155 SUCCESS 19/19 and Main Pages success. This is test regression evidence and Main deployment only, not API Studio independent Production or a live spend-cap event test.
- Relay Production remains `API_RELAY_RATE_LIMIT_MODE=local`; preserve Main `/api-studio/` fallback. No Cloudflare account connection was found through available plugin discovery; no DNS, Pages, Worker, DO, secret, WAF, billing or Production mutation was made.
- #219 remains preliminary. IBM's adjacent-category API Studio usage is a crowding signal; official USPTO/WIPO manual register review and qualified counsel are still needed. No legal clearance or rebrand decision.
- No active code PR was opened. Continue from account-side release gates when authorized Cloudflare access exists; avoid speculative feature work or duplicate PRs. Exact current GitHub state supersedes historical checkpoints.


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
## Main CSP/CORS source-map update — 2026-12-01

Cloudflare Pages documentation lists `Access-Control-Allow-Origin: *` among default headers for static asset responses. Current `public/_headers` has no ACAO entry, `functions/_middleware.ts` only performs canonical redirects, `wrangler.toml` has no response-header config, and the inspected relay code does not explicitly attach ACAO. This is the strong likely explanation for the broad static HTML finding; Pages `_headers` does not apply to Pages Functions, so verify HTML/JS/CSS/font/image and `/api/apiproxy` responses separately. Production response-header capture remains UNKNOWN due unavailable DNS/header access in this environment. Do not change Cloudflare or response policy by assumption. Accessibility crawl warnings were classified to the noindex legacy archive; preserve that boundary.

See [Cloudflare Pages Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/), [Pages Headers](https://developers.cloudflare.com/pages/configuration/headers/), and [the latest execution record](ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md).

---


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
