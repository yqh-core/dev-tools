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

# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-02 (Main 0b348f8; API Studio #409)

1. **Finish API Studio PR #409.** Exact final-head CI / Verify / API Studio Pages Preview and independent-host Production journey must pass. The feature must preserve legacy request-local semantics, fail closed on unsupported auth, keep inherited credentials ephemeral and pass desktop/mobile E2E.
2. **Close HTTP Status Checker #393 acceptance.** Verify the already-merged redirect-trace runtime in current Main Production: real route/content, EN/ZH UI, one-hop/multi-hop/loop/cap display with controlled responses, final URL copy and 320/360/390/1440 layout. Keep the established SSRF/no-cookie/3-hop/60-header contract.
3. **Main homepage refinement.** Preserve API, JSON, JWT, Conversion, Network and actual JSON/JWT/Regex demos. Improve first-fold hierarchy and the quality of existing task destinations; API Studio remains API flagship and API Debugger remains one-request path. No duplicate Popular/Featured grid or fabricated social proof.
4. **Flagship tools and tutorials.** Audit each current homepage representative. Only promote a tool once output trustworthiness, capability completeness, concise domain-specific copy, worked example, empty/error/success recovery, guide and mobile interaction are accepted.
5. **Forge Notes editorial / editor experience.** Continue original expert-reviewed content and writing workflow; no generic SEO filler or thin-volume expansion.
6. **Selective satellite improvements.** StreamPlay/IP Locator only against reproduced playback/network task friction. DigImg remains gated by Windows Runner security A–D. Keep Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

Each of the ten experiences keeps its own visual language. The reusable method shares research, terminology review, accessibility, task acceptance and release evidence—not a universal design skin. Low-sample GSC/GA4/AdSense remains monitor-only.

CI operating model: one complete candidate, one final SHA, one CI/Verify/Preview set, one terminal review, then merge and affected Production evidence. Do not create additional candidates during active validation or increase concurrency without measured benefit. Keep #400's safe bounded poller until a real Cloudflare Pages event sample and immutable deployment/SHA join are proven with authorized account setup.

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

# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-02 (Main 991d666; Crontab shipped)

## Outcome-first order
1. **Accept CI correction #408.** Normalize SiteOne artifact layout for one-site and multi-site matrices; keep the strict crawl checks. Crontab Generator #407 has shipped and its Production route is accepted.
2. **API Studio P0 product focus: implement #303 auth inheritance.** One vertical slice: schema/legacy migration, pure resolver, visible inherited source and override controls, no-network readiness, explicit Send and Runner, Postman import/export, backup v4, safe redaction, fail-closed unsupported auth, responsive E2E and concise help.
3. **Keep #400 deferred at the Cloudflare account boundary.** Retain the bounded poller until an authorized owner configures Pages Project updates, an actual event payload is captured, and immutable deployment ID/Main SHA are proven together. No assumed webhook/check_run contract.
4. **Resume the ten-product programme by existing investment tiers.** Each product retains its own art direction and competitors. Prioritize homepage first-fold task clarity, core tool completion, precise professional copy, helpful guides, mobile flows, recovery states and production evidence. Preserve HOLD/FROZEN/MAINTAIN-ONLY and runner/account owner gates.
5. **Keep low-sample GSC/GA4/AdSense monitor-only.** Maintain technical crawl as a release regression gate; do not turn sparse analytics into a recurring project.

## Verified release and crawl evidence
Main `991d66696ea635da7dea0f303ff4e9be4b7a35e2` contains merged PR #407. Exact PR CI/Verify/Preview, Main merge-SHA CI/Verify and Cloudflare Pages checks passed. Postdeploy #46907181566 accepted the Crontab production route. Main crawl artifact #15616544775 contains 260/260 HTTP 200 URLs with no 404, redirect, HTTP or crawler transport errors. The quality aggregator's only failure was a one-artifact path assumption, now corrected in PR #408 without relaxing checks.

---

---

# HISTORICAL LONG-TERM EXECUTION ORDER — 2026-12-02 (Main abd8a098; Crontab PR #407 active)

## North-star

Ship real user-task outcomes, not workflow volume or visible activity. Preserve quality, security and distinct art direction across nine core sites plus independent API Studio. Prioritize useful functions, readable professional guidance, reliable interactions and commercial-grade product presentation. Low-sample growth analytics remains monitor-only.

## Ordered work

1. **Finish Main Crontab Generator #398 / PR #407.** The complete candidate is assembled; its exact-head CI/Verify and relevant Preview must reach terminal success. Then verify the merge SHA, live deployment and Production route contract. Do not claim success from old candidate checks.
2. **API Studio next P1 — collection/folder authentication inheritance (#303).** Source review found that the existing supported auth union (No Auth, Bearer, Basic, API-key header/query) is attached only to request nodes. Postman and Bruno support collection/folder auth inheritance and child overrides. Add one resolver for nearest parent, request override and explicit No Auth; surface the effective source; use it consistently for readiness, single Send, Collection Runner and redaction. Preserve legacy no-parent-auth behavior, local-first storage and explicit Send/Run. The detailed design and acceptance fixtures are recorded in the latest #303 comment. This code WIP begins only after #407 Production acceptance.
3. **CI release gate #400.** Phase 0 only: capture a real Cloudflare Pages Production success/failure event and prove an immutable deployment identity/Main SHA join. Retain the safe poller until the payload contract is proven; no assumed GitHub check_run delivery and no Cloudflare account/secret/Worker changes without authorized access.
4. **Forge Notes.** Reconcile #36/#37 together on fresh Main; #31 remains draft/noindex until reviewed and explicitly approved for publication.
5. **Selective portfolio maintenance.** StreamPlay/IP Locator only for reproduced friction; DigImg only after Windows Runner security A–D owner gate; Fangdai critical maintenance only; ImageForge/Draw and DigTTSReader remain HOLD; Geek Typing remains FROZEN.

## Current verified facts

- Main: `abd8a098c0f7dba67c96359a81ca33f129a68477`.
- PR #406 Node 24 migration is merged; exact-head CI/Verify passed. Project Node 22.16.0 and pnpm 9.11.0 are preserved.
- API Studio History product PR #403 and Production acceptance PR #405 are merged; custom-host smoke #46881675429 passed 8/8 at desktop 1440px and mobile 390px. It is not an active WIP.
- PR #407 contains the complete five-field Cron workbench and bilingual/automated acceptance. A stale title lock and then a contradictory CI ownership assertion were found and corrected in successive candidates. The live head must receive its own terminal exact-head CI/Verify/Preview evidence before merge.
- Main homepage already promotes API Studio as the full workspace flagship and API Debugger as the quick one-request path across five task groups, with three local interactive demos and the full `/tools` catalog. Do not rebuild the homepage or add duplicate Popular grids without a reproduced discovery issue.

## Durable execution rules

- One complete product candidate (code + deterministic tests + task-level browser journey + concise copy/guide + method notes), one frozen PR head, one required validation set.
- Use the actual failing job log once, fix the demonstrated root cause, and batch the correction. Never poll repeatedly or reuse checks from superseded SHAs.
- Preserve required Main/API Studio lanes, fail-closed classifier, security/privacy/accessibility coverage, Production checks and stable check identities.
- Keep each product's visual identity. Competitor review must lead to implement/defer/no-go decisions, not feature-count parity.
- Do not invent user counts, metrics, revenue or usability research. Do not change Cloudflare settings or owner-gated infrastructure from assumptions.

# PREVIOUS LONG-TERM EXECUTION ORDER — 2026-12-02 (Main 9e323f5; PR #392 measured and merged)

1. **API Studio P2 (#303):** integrate environment/base URL creation, ordered nested requests, Collection Runner, FAIL / NOT SENT comprehension and manual recovery into one automated UI journey. Subflows already exist; add product code only if the joined fixture reproduces friction.
2. **HTTP Status Checker (#393):** show a one-URL redirect trace and truthful Edge check time. Preserve max three followed redirects, per-hop SSRF checks, HEAD-first / GET-only-on-transport-failure, no cookies, Set-Cookie omission, 60-header cap and upstream 4xx/5xx distinction.
3. **Homepage discovery:** retain API / JSON / JWT / Conversion / Network, API Studio full workspace, API Debugger quick one-request and /tools. Review existing featured destinations; no duplicate grids or invented counters.
4. **Main tool vertical slice:** hierarchy, labels, accepted input, action/result, useful empty/error/loading/success, precise terms, worked example, concise guide, keyboard and 320/360/390/1440 acceptance.
5. **Forge Notes:** reconcile PR #36/#37 (both four commits behind current Main `69a4b7f`) on one fresh branch; verify VitePress standalone and embedded package.
6. **Ten-product portfolio:** nine core sites plus API Studio, with distinct identities and existing HOLD / MAINTAIN ONLY / FROZEN / owner boundaries.
7. **Analytics:** low-sample GSC / GA4 / AdSense monitor-only; technical Production crawl remains a release gate.

## Current facts

- Main: `9e323f58036c6d139a433bee4097262533f15ef3`.
- Unit Converter route + EN/ZH Production journey passed on #46780828643.
- API Studio PR #385 Production accepted; response inspector shipped.
- PR #392 merged: parallel sample 686 runner-seconds / 396s CI-Verify path vs serial 847 runner-seconds / ~725s. 0s queue wait in both single samples. Directional only.
- Merge-SHA CI/Verify used exact-tree reuse; Production wait/smoke and API Studio Pages merge check remained pending at last checkpoint. No new app Production deployment is claimed.

## Durable rules

- One active product-code WIP at a time.
- Finish source, tests, copy, guide and reusable method together; local fast checks; one final PR head; one exact CI/Verify/Preview set.
- Preserve all quality, privacy, accessibility, security and artifact gates.
- Keep PR cancellation; Main checks are not cancelled; no `queue: max` for cancellable validation.
- Separate queue wait, runner compute, artifact transfer and deployment readiness.
- Verify automation run IDs; a narrow QA task is never a ten-site audit.
- Update START_HERE, execution board, matrix, methodology, handoff and dated session log together at meaningful milestones.


---
# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-02 (Main d53ad19; #390 route guard merged)

1. **Complete Unit Converter Production route acceptance.** PR #388 shipped the corrected 14-category converter and SI decimal / IEC binary factors; PR #390 added an exact Production HTML contract and live EN/ZH browser path. Main's homepage smoke alone is not sufficient. Require the post-merge route content assertion and actual browser journey to pass; if they fail, diagnose the live route/build/cache path and correct the root cause.
2. **Run the Issue #386 CI topology benchmark only after the route gate passes.** Rebase its staged branch from `df06658` to current Main `d53ad195cf53f3644a70968069004514e8e9ee74`, preserve the new #390 workflow-ownership tests, then compare critical path, runner-seconds, queue wait, setup, artifact transfer and reliability. Keep parallel product lanes only if the benefit is measurable and justifies duplicated runner setup.
3. **Advance API Studio's next P2 user journey.** The flagship's response inspector and current core workflow are shipped. Validate first request → save/organize → environment reuse → ordered Collection Runner → understand failed assertion / NOT SENT → manual recovery. Reuse shipped functionality first; implement one narrow friction fix only when reproducible and covered by an automated task-level test.
4. **Audit homepage discovery and Featured-tool placement.** Preserve API, JSON, JWT, Conversion and Network groups, API Studio as full workspace, API Debugger as the quick one-request path and the full `/tools` catalogue. Choose promoted tools on task value, correctness, reliability, privacy, mobile usability and guide quality. No duplicated grids or invented counters.
5. **Improve one high-value Main tool page as a full vertical slice.** First impression, layout, input/output hierarchy, visible labels, helpful empty/error/success states, precise professional terms, concise how-to copy, worked example, accessibility and 320 / 360 / 390 / 1440 acceptance.
6. **Continue the ten-product plan by investment tier.** Nine core sites plus API Studio; each site retains its own art direction. Keep existing HOLD / MAINTAIN ONLY / FROZEN and owner-approval boundaries.
7. **Keep analytics proportional.** Low-sample GSC / GA4 / AdSense remains monitor-only; technical Production crawl remains a release regression gate.

## Current delivery facts

- Main: `d53ad195cf53f3644a70968069004514e8e9ee74`.
- PR #388 merge SHA: `df06658a214710633160153df09a42695bddf4ab`; Main CI/Verify, API Studio Production smoke, homepage post-deploy smoke and nine-site crawl all succeeded. The earlier smoke did not validate Unit Converter route content.
- PR #390 merge SHA: `d53ad195cf53f3644a70968069004514e8e9ee74`, exact-head PR CI #46776909423 and Verify #46776909313 succeeded. It adds the Unit Converter route-specific no-cache content contract and live browser test. Main route/browser acceptance remains pending until observed terminal success.
- PR #388 latest measured candidate pair: CI 168s + Verify 679s = 847 runner-seconds; approximately 725s all-green critical path. Queue wait near zero in that sample. Do not generalize beyond the observed run.
- Issue #386 staged branch predates #390 and must be rebased before PR. The experiment has not yet been accepted; compare real compute cost to elapsed-time improvement.

## Method

- One product-code WIP and one coherent final candidate at a time.
- Local focused validation while editing; one PR-head CI / Verify / applicable Preview pair after source, tests and docs are complete.
- Preserve all required checks and automated coverage; no broad skip rules or quality-gate reductions.
- Distinguish queue wait, runner execution and deployment readiness. Do not busy-poll.
- Keep GitHub long-term memory synchronized before handing the project to a new conversation.

---

# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-01 (Unit Converter exact-head checks green; Production acceptance pending)

1. **Finish Unit Converter PR #388 release.** Exact tested head `536e706b64cee2e152ca49a0cbe386fc6b744537`; CI #46701759139 SUCCESS (1,598 unit tests / 141 files); Verify #46701759067 SUCCESS (195 Main Chromium E2E, 40 API Studio E2E, 58 output-contract checks); CoderKit and API Studio Pages Previews succeeded. The public Production page still has stale 11-category copy and contradictory KB/kB guidance. Merge only the tested head (or a newly validated synchronized head), then verify Main merge-SHA checks and the real Production MB / MiB / GB / GiB task. See [the dated QA log](`ops/engineering-sessions/2026-12-01-unit-converter-si-iec-production-qa.md`).
2. **Run CI architecture review #386 separately after #388 is Production-accepted.** Measure queue delay, job/step duration, all-green path, runner-seconds, cache hit/install and artifact transfer. Keep Cloudflare-compatible Main build, stable required checks, full browser coverage and screenshots.
3. **Audit Main homepage discovery, do not rebuild blindly.** Keep API, JSON, JWT, Conversion and Network groups and full /tools catalogue. API Studio remains the full workspace flagship; API Debugger remains the quick one-request path. No duplicate Popular cards or fabricated metrics.
4. **Improve one selected Main tool page as a full vertical slice.** Task completion, input/output hierarchy, labels, empty/invalid/success states, accurate limitations, concise guide, keyboard and 320 / 360 / 390 / 1440 acceptance.
5. **Continue ten-product maintenance by investment tier.** Preserve independent art directions. DigImg owner gate; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
6. **Keep analytics proportional.** Low-sample GSC / GA4 / AdSense monitor-only; technical Production crawl remains a release regression gate.

## Delivery method

- One active product-code WIP at a time; finish implementation, tests, guide and method as one batch.
- Read current source and project memory once; reuse exact current evidence.
- Do not claim local tests when only hosted checks ran.
- Push one coherent final head and allow one CI / Verify / Preview pair to complete; no speculative micro-commits or busy polling.
- Preserve stable required checks, per-PR cancellation, fail-closed docs-only classification, exact-tree merge reuse, Main validation and separate Production smoke.
- Treat queue wait, runner work and deployment readiness as separate metrics.
- Preserve privacy, SSRF, rate-limit and owner gates.

---

# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-01 (API Studio shipped; Unit Converter active)

This is the authoritative continuation order. Older blocks below remain historical evidence only.

1. **Finish Unit Converter PR #388.** Exact observed head 6637416924af2f61c8fdd20f87cd6605a88e0022; CI #46681835241 succeeded, Verify #46681835943 was in progress at last inspection, and CoderKit Preview reported success. Require terminal exact-head CI/Verify/Preview before merge; then verify Main merge SHA and Production.
2. **Run CI architecture review #386 separately after #388.** Current measurements: PR #383 642 runner-seconds with 465s critical path; PR #384 initial layout 727 runner-seconds with 608s critical path; PR #385 692 runner-seconds with 578s critical path. These are individual runs, not statistical results. Measure queue delay, job/step duration, all-green path, runner-seconds, cache hit/install and artifact transfer. Evaluate parallel Main/API Studio Verify lanes while retaining Cloudflare-compatible Main build and stable required checks.
3. **Audit Main homepage discovery, do not rebuild blindly.** Keep API, JSON, JWT, Conversion and Network groups and full /tools catalogue. Review current category destinations; select Featured tools by task value, correctness, reliability, privacy/performance, mobile usability and guide quality. No duplicate Popular cards or fabricated metrics. API Studio remains the full workspace flagship; API Debugger remains the quick single-request path.
4. **Improve one selected Main tool page as a full vertical slice.** User journey, input/output hierarchy, visible labels, options, empty/invalid/loading/success states, realistic examples, accurate limitations and concise step-by-step guide; test keyboard and 320/360/390/1440 viewports.
5. **Continue ten-product maintenance by investment tier.** Preserve independent art directions. DigImg owner gate; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
6. **Keep analytics proportional.** Low-sample GSC/GA4/AdSense monitor-only; technical production crawl remains a release regression gate.

## Delivery method

- One active product-code WIP at a time; finish implementation, tests, guide and method as one batch.
- Read current source and evidence once; reuse authoritative issues and handoff.
- Run fast local checks only when the runtime is actually available; do not claim local tests when only hosted checks ran.
- Push one coherent final head and allow one CI/Verify/Preview pair to finish. Do not push speculative fixes or poll continuously.
- Preserve stable required checks, per-PR cancellation, fail-closed classification, exact-tree merge reuse, Main validation and separate Production smoke.
- Make workflow changes as a separate measured experiment. Keep queue wait, runner work and deployment readiness wait as separate metrics.
- Preserve privacy, SSRF, rate-limit and owner gates.

## API Studio after PR #385

Response inspection is shipped and Production-accepted. Select subsequent work from reproducible first-use, response-comprehension, collection/environment or Runner recovery friction in Issue #303. Do not duplicate shipped functionality or chase feature-count parity. See the competitor review.

---

# CURRENT LONG-TERM EXECUTION ORDER — 2026-12-01

1. Complete API Studio PR #385 response inspection: semantic keyboard tabs, strict MIME formatting, mixed assertions, no-match search and both E2E entry paths. Merge only after exact-head CI/Verify/Pages success and verify Production separately.
2. Keep PR #385 product-only. PR #384 workflow is current Main architecture; review parallel-lane alternatives after product release using queue wait, runner-seconds, artifact transfer and all-green critical path.
3. Main next: Unit Converter professional terminology, 14 categories, correct decimal/IEC data units, EN/ZH controls, worked guide and browser E2E.
4. Audit existing homepage task destinations and improve the weakest promoted tool pages; do not duplicate Featured/Popular blocks.
5. Continue ten product tiers; preserve all holds/frozen products and owner gates.
6. Keep low-sample GSC/GA4/AdSense monitor-only; technical crawl remains a release regression check.

---
# CURRENT LONG-TERM EXECUTION ROADMAP — 2026-12-01 (after CI PR #384 merge; API response inspector active)

**Current Main:** `eb673909814e08dda0014459082ce3190189b334`. The following is the live queue for future sessions; historical blocks below remain evidence, not competing priorities.

## Phase 1 — Complete the current coherent API Studio / CI batch

- API Studio is the tenth independent product experience and flagship, not merely another quick tool. Its mature foundation includes collections/folders, environments/variables, auth, scripts/assertions, ordered Runner, history/backup, Postman/OpenAPI import/refresh and task guides.
- Finish the response-inspector hierarchy: Body / Headers / Tests; MIME-aware conservative JSON formatting; readable/searchable response-header pairs; accurate displayed UTF-8 label; text-only rendering; responsive/keyboard acceptance. Do not add binary previews, script execution, response persistence or a new Relay policy.
- Correct CI ownership from measured evidence: CI builds Main once and runs all 22 Main spec files / 193 tests + ten diagnostic artifact groups; Verify independently builds API Studio and runs its product E2E. The two lanes should execute in parallel and keep stable `ci` and `build` statuses.
- One unified PR on branch `feat/api-studio-response-inspector-v2` contains the product slice, workflow changes, static workflow ownership tests, guide, competitor evidence, dated session log and durable handoff updates. No check has run on this final branch yet.
- Merge only exact-head CI/Verify + both Pages Preview success. Then use merge-SHA check reuse where tree identity is proven, and require independent Production smoke on actual product hosts.

## Phase 2 — Main homepage recommendation and flagship tool discovery

Do not leave the earlier recommendation plan unfinished:
1. Inspect the shipped homepage and the current tool catalogue across API, JSON, JWT, Conversion and Network.
2. Score candidates by user task value, completeness/reliability, privacy/performance, responsive usability, output trustworthiness and quality of instructions. Do not use the sparse GSC/GA4/AdSense data as a decision substitute.
3. Choose a curated set of stable tools, with API Studio as the full API workspace and API Debugger as the fast single-request path. Add a clear recommended workflow / Featured tools surface that fits Main's existing visual identity.
4. Preserve task groups and the complete `/tools` catalogue. Avoid duplicate Popular grids, generic repeated cards, fake counters or unverified adoption claims.
5. Improve the most valuable promoted tool page end-to-end: hierarchy, input/output, controls, error recovery, realistic example, options/limits and concise step-by-step user guide. Run automated desktop/mobile/keyboard tests and use screenshots as regression evidence.

## Phase 3 — Ten-site continuous improvement by investment tier

- **Main CoderKit:** homepage discovery and selected utility-page quality.
- **API Studio:** response diagnosis first; then actual-user friction in first-use, Collection/Environment context and recovery. No feature-count parity chase.
- **DigImg:** only after owner-side Windows Runner security audit A–D.
- **StreamPlay / IP Locator:** selective, concrete usability/player/lookup fixes.
- **Forge Notes:** content and build recovery; original expert material with tested output and relevant tool links.
- **Fangdai:** MAINTAIN ONLY.
- **ImageForge / Draw and DigTTSReader:** HOLD until documented reliability/privacy gates.
- **Geek Typing:** FROZEN.
Each site keeps its own art direction. Share methodology, not visual skins.

## Sustainable high-efficiency delivery loop

1. Read current source and project memory once; start from `START_HERE.md`, the control board and the matrix.
2. Define one complete user outcome, actual defect, competitor pattern, non-goals and acceptance criteria.
3. Bundle code, regression coverage, user guide and methodology together.
4. Do fast local/deterministic checks during implementation; update the final PR head only when the batch is internally coherent.
5. Use parallel CI lanes only for genuinely independent product surfaces. Build each artifact once; have its E2E suite consume that same output.
6. Let obsolete PR runs cancel before heavy downstream work; keep fail-closed classification. Do not repeatedly poll or push while a final head is running.
7. Record queue, job and step durations separately. Measure the all-green critical path and total runner-seconds; a fast single workflow is not overall success.
8. Merge exact green SHA; verify merge-SHA checks, Preview and actual Production smoke separately.
9. Keep broad portfolio audits at planned/manual/material milestones, not after every micro-commit.
10. Preserve tests, artifacts, privacy, SSRF and owner gates. Do not trade release quality for a smaller workflow badge.

## Analytics and scheduled tasks

- GSC/GA4/AdSense remains monitor-only while sample sizes are insufficient. Revisit when a useful observation window accrues or there is a material indexing/revenue/serving incident.
- Technical production crawl remains a release regression gate.
- Weekday Product UX QA last completed a focused API Studio Collection request-readiness review; the full Production explicit-send journey remained UNKNOWN.
- API Studio Product Execution last completed with only a generic scheduler error/no deliverable. Do not treat a scheduled task as work completed unless its result contains a deliverable.
- Do not recreate absent Weekly SEO Growth Review schedule.

# CURRENT LONG-TERM ROADMAP — 2026-12-01 (after API Studio Runner PR #380)

**Current Main:** e89d5613f6d6c522f947f0c177d6ce223225b366. This dated block supersedes earlier roadmap snapshots.

## Product execution order

1. **API Studio — independent flagship.** PR #380 has shipped result-to-request recovery. Production smoke #46613720311 passed. Next implement redacted Runner error-origin diagnostics, manual retry semantics and filters. Continue competitor-led workflow improvements against Abacus.AI, JetBrains, GitHub Primer, Postman and Bruno without copying skins or claiming unsupported parity.
2. **Main CoderKit / DigDevBox.** Keep the task-led homepage and five task groups already shipped. Next JSON Workspace tree navigation/search, match counts, JSONPath/value copy, expand/collapse, and accessible keyboard behavior. Preserve local-only processing. Then improve a selected high-utility homepage tool rather than rebuilding the homepage.
3. **Forge Notes.** Editorial support; resolve actual content/build gate failures on #36/#37/#31 before merge. Keep text concrete, human and technically accurate.
4. **StreamPlay / IP Locator.** Selective fixes, after reconciling old PRs against current Main.
5. **DigImg.** Tier A; resume ZIP/batch work only after owner-side persistent Windows Runner security audit A-D.
6. **Fangdai.** MAINTAIN ONLY; preserve calculator assumptions and narrow maintenance scope.
7. **ImageForge / Draw / DigTTSReader.** HOLD; no broad feature expansion until production reliability/security evidence and gates are resolved.
8. **Geek Typing.** FROZEN.

## Sustainable delivery model

- Define a complete user-facing outcome and explicit non-goals before implementation.
- Read the current source and acceptance evidence once; reuse the issue, control board and handoff rather than repeatedly rediscovering.
- Implement code, regression tests, concise user guide and methodology together.
- Use local fast checks during development; push one internally consistent final PR head.
- Run PR CI + Verify + relevant previews once; only fix evidence-backed failures and avoid speculative commits during a run.
- Merge only the exact tested head; verify exact merge SHA, actual Pages deployment and product-specific Production smoke.
- Keep broad nine-site QA on schedule/manual/material portfolio changes rather than every PR.
- Track run starts, stale cancellations, real queue wait, step p50/p95, cache/install, Playwright time, memory and billed minutes separately.
- Preserve all quality gates, privacy boundaries, fail-closed behavior and owner approvals.

## Shared product-quality bar

Each of ten products keeps its own brand. Homepage first fold must clearly communicate task and primary action. Tool pages expose input/output/options/limitations/error recovery and a worked example. Tutorials use exact professional terminology and reproducible steps in concise human language. Mobile, keyboard, contrast, focus and accessible labels are part of acceptance.

---
# CURRENT LONG-TERM ROADMAP — 2026-12-01 (after API Studio PR #376)

This is the authoritative roadmap checkpoint; older entries below are historical.

- **Main:** 49c81532e585d786539a0a5c37c9cff13566f471.
- **API Studio:** #373 delivered readiness scanability and truthful build identity; #376 fixed the production assertion and merged. Next visible product slice is homepage task shortcuts / copy and Settings chrome, then response comprehension / recovery and Collection / Environment contextual actions.
- **Competitor plan:** official Abacus.AI Bot, JetBrains, GitHub Primer, Postman and Bruno findings are in API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md. Keep the independent API Studio identity: navy, violet primary, blue info, mint success. Do not copy artwork or claim missing capabilities.
- **Engineering efficiency:** PR #375 is rebased on current Main with Main-only production crawl, per-PR cancellation, conservative docs-only job-level skip and refreshed method. Exact-head checks pending. The next docs-only PR must prove required contexts are green / not Pending.
- **Main / portfolio:** improve homepage first-fold clarity, featured-tool discovery and the task explanation on each tool page. Ten distinct products, not one universal template.
- **Investment:** preserve DigImg owner gates; StreamPlay / IP Locator selective; Forge Notes editorial support; Fangdai maintain-only; ImageForge / Draw / DigTTSReader HOLD; Geek Typing FROZEN. Low-sample GSC / GA4 / AdSense monitor-only.

## Execution order

1. Complete and merge the efficiency controls after exact-head CI / Verify.
2. Deliver API Studio P1 homepage task entry and Settings chrome.
3. Improve API Studio response diagnosis and recovery from reproducible friction.
4. Select the next high-impact Main featured tool for homepage promotion; improve its layout, explanation and tutorial.
5. Continue the ten-site matrix by investment tier, preserving each brand's own art direction.
6. Revisit analytics only after a meaningful observation window or material incident.

Detailed run and automation evidence: ../ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md.

# CURRENT LONG-TERM ROADMAP — 2026-12-01 (Asia/Tokyo)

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

## LATEST EXECUTION UPDATE — 2026-11-30 20:42 Asia/Taipei

- Main `ea207eb` CI 28/28, Verify 19/19, Pages deployment #141843060943 succeeded.
- API Studio Settings/Privacy PR #353 is Production-verified: #46416073732 PASS 4/4 at `apistudio.digdevbox.com`; Issue #340 closed.
- Main post-deploy SEO smoke #46416073469 failed in stale-trigger identity wait (trigger SHA `7b17f76` was superseded by live `ea207eb`); crawler assertions never ran. Fix tracked in Issue #356. Keep deployment identity fail-closed and require trigger ancestry + exact current live marker.
- Current WIP PR #355 Guide 03 tutorial: Verify #46418079510 PASS 19/19; broad CI #46418079567 IN_PROGRESS at E2E (13/27 at last observation). Fix for the earlier lint error is on exact head `faca090`. Await CI/Preview and then exact Production.
- PR #354 durable handoff/method/matrix update: Verify #46418258238 PASS 19/19; CI #46418257937 IN_PROGRESS (10/27 at last observation); `apistudio` Preview IN_PROGRESS. Its top-level docs now supersede historical incorrect pending/failure descriptions.
- After PR #355 and #354, implement Issue #356 deployment resolver/fixtures, then continue API Studio P2 #303.
- bot.abacus.ai palette/font coordination remains the preferred reference, but all ten products keep unique identity. Low-sample analytics remains monitor-only.

---

## AUTHORITATIVE CONTINUATION — 2026-11-30 20:30 Asia/Taipei

### Release reconciliation
- Main `ea207eb675ac4145be071379a5f5d0936708db1b` contains PR #353. Main CI #46415411025 and Verify #46415410992 passed.
- API Studio Settings/Privacy PR #353 feature Verify #46414067729 PASS (36/36) and CI #46414067706 PASS. Preview #141842042688 (`apistudio`) plus CoderKit Preview succeeded; four-width screenshots #15374459604 reviewed. The 320px overflow was fixed in the mobile media-query override itself.
- Exact merge-SHA API Studio Production smoke #46416073732 SUCCESS: waited for the actual Pages deployment, verified `https://apistudio.digdevbox.com`, and passed 4/4 Production Chromium tests. Artifact #15376533114.
- Environment Manage PR #351 is also independently Production verified by #46411611373 (4/4).
- Main/CoderKit Pages deployment #141843060943 succeeded. Main post-deploy crawl/smoke #46416073469 remained in its exact deployment-wait step at this timestamp; don't claim the homepage smoke passed until it has actual route/visual assertions.

### Near-term sequence
1. Finish StreamPlay PR #40: exact Verify pass, 44px touch targets for Accept/Reject/Privacy choices, and current Cloudflare Preview screenshot; only then merge and verify its live host.
2. Implement IP Locator #29 as a separate 44px consent target fix; preserve query/IP/result privacy and local consent semantics.
3. Review API Studio Guide 03 PR #355: examples must use only supported `pm.*` APIs; keep fail-closed unsupported claims precise; merge after CI/Verify/Preview.
4. Finish the broader Issue #340 preferences inventory based on actual surfaces, not universal design: DigTTSReader, ImageForge, Draw and Geek Typing are read-only-audited; respect HOLD/FROZEN tiers. DigImg's owner-side security gate is unchanged.
5. Continue API Studio P2 #303 and then ten-site matrix work with one active code WIP at a time.

### Reusable settings/consent methodology
- Group in-app settings by user goal (Appearance, Data & privacy); give 44px primary touch targets, visible keyboard focus, selected-state semantics, persistence tests and viewport-bounded popup geometry.
- Use each product's own privacy guide and exact data model. Do not introduce new analytics or request/Relay calls from incidental Settings navigation.
- Consent Accept/Reject/Privacy choices controls should be >=44px on mobile; test 320/360/390/640px, no overlap/no horizontal overflow, and all original consent/withdrawal/no-pre-consent GA4 semantics.
- Do not copy a Main consent component or color skin into separate products. Preserve page-only analytics, local query data and product-specific disclosures. A cookie wall or dark pattern is never an accessibility fix.

### Automation and analytics
- Exactly two enabled live automations: Product Execution last generic failed/no deliverable; Weekday UX QA last successful run only covered ETA #250. Weekly SEO Growth Review absent from live inventory.
- GSC/GA4/AdSense low-sample reporting remains monitor-only; technical crawl and Production smoke stay release gates.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 20:22 Asia/Tokyo

### Release acceptance
- Main `main` SHA: `ea207eb675ac4145be071379a5f5d0936708db1b`.
- PR #353 Settings/Privacy merged. Feature CI #46414067706 PASS (28/28); Verify/Build #46414067729 PASS (58 contract checks, 36/36 Chromium); both Pages Previews passed; responsive Settings artifact #15374459604 reviewed at 320/360/390/1440.
- Merge-SHA Main CI #46415411025 PASS (28/28) and Verify #46415410992 PASS (19/19).
- Exact standalone custom-host Production smoke [#46416073732](https://github.com/yqh-core/dev-tools/actions/runs/46416073732) PASS: exact deployment wait, expected homepage/privacy/noindex release markers, 4/4 Production Chromium. Artifact #15376533114.
- Issue #340 CLOSED. PR #351 Environment Manage prior Production smoke #46411611373 PASS.

### Next sequence
1. Current bounded code WIP is API Studio Guide 03 tutorial [PR #355](https://github.com/yqh-core/dev-tools/pull/355). Verify script examples against `PM_SUPPORT_MATRIX.md`, exact CI/Verify/Preview, 320/390/1440 code block bounds, then merge only after terminal success.
2. After #355 production acceptance, return to Issue #303 user-task sequence: collection-run result comprehension/reuse, recoverable errors and first-use friction, protocol-accurate guides. Do not invent participant research.
3. Keep one shared code WIP and proceed through the portfolio matrix. DigImg remains owner-gated by Windows Runner security audit A–D.
4. Preserve #221 owner/account gates and #219 naming UNKNOWN; no production account changes or legal-clearance claims.

### Reusable responsive-settings lesson
A popup can be clipped without document-level horizontal scroll. Assert rendered panel bounds (x/y/right/bottom), include padding/border via `box-sizing: border-box`, and test 320/360/390/1440, keyboard operation, saved state and side effects.

### Shared visual direction
bot.abacus.ai is the preferred color/font coordination benchmark: calm surfaces, restrained violet/blue/teal accents and legible hierarchy. Use it as guidance, not copied branding or a forced universal template.

### Measurement
Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl/build/browser/Production workflows are QA, not growth claims.

---
---
---
---
---

---

## AUTHORITATIVE LIVE CONTINUATION — 2026-11-30

- **Main:** `2793762` is the latest Main HEAD and exact Production smoke #46389184783 passed. Main CI #46388600527 and Verify #46388600452 passed; homepage H1, exact build marker, canonical, robots, sitemap, selected routes, six social cards and 390/1440 visual states passed.
- **API Studio:** PR #347 Copy body/headers merged as `117eb`, 35/35 Chromium Verify and CI passed. Its exact Production job was later skipped (#46389182262) because the triggering Main commit did not change API Studio code; therefore Production verification remains open. PR #351 adds the 44px environment Manage control and accessible panel relationship.
- **PR #342** merged `7c2c55b`: API Studio app-shell noindex/sitemap exclusion and current-page redirect audit scope. **PR #349** merged `2793762`: Production smoke checks out the classified deployable SHA rather than a docs-only trigger.

### Open work
- PR #350 Main privacy prompt/dialog geometry at 320/360/390/1440, no-overlap/44px buttons, sequential keyboard order/Escape/focus restoration. Exact Verify #46392704371 passed; CI #46392704335 running.
- PR #351 API Studio Manage 44px/focus/ARIA and mobile tree bounds. Current head `b742a21`; CI #46393292782, Verify #46393292870 and Pages Preview were running. The mobile envbar vertical padding is now 3px, preserving the tree row within the fixed mobile sidebar while retaining 44px Manage touch target.
- PR #352 refreshes this handoff and competitor UX method; previous CI #46389933346/Verify #46389933284 passed, but latest doc update requires exact rerun.
- Issue #340 remains open until both product settings surfaces are tested and API Studio custom-host Production smoke passes.

### Next
1. Finish #350 CI and merge after screenshot review.
2. Finish #351 CI/Verify/Pages Preview and screenshot review; merge after mobile tree bounds pass.
3. Trigger and verify exact API Studio Production deploy/smoke after #351. This proves #347 and #351 together.
4. Close #340 only after all evidence passes.
5. Resume ten-site sequence one scoped, user-value-driven task at a time.

### Portfolio and competitor method
- Main is task-first, five categories plus API Studio flagship/API Debugger fast path; keep `/tools` catalogue and do not reopen broad homepage redesign.
- Abacus AI Bot contributes task-first hero, concrete action groups and output previews; GitHub Primer contributes foundations/components/accessibility; JetBrains contributes docked named tool windows and compact mode; Postman/Hoppscotch contribute contextual response inspection/copy/download patterns. Apply interaction principles, not a shared skin.
- Keep DigImg owner-side runner gate; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes original editorial.

### Automation and measurement
- Product Execution scheduled run failed generically/no deliverable. Weekday QA only covered ETA #250. Weekly SEO Growth Review absent. Low-sample GSC/GA4/AdSense monitor-only; exact production technical SEO checks remain release gates.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (current release and UX work)

### Live state
- Main HEAD `279376286f4ba3b471f5048bda90412df500e3fd`. Last Main Production-proven source is `ebba379`; current product source `7c2c55b` waits on post-deploy smoke #46388535376. Issue #338 remains closed from the successful exact `ebba` production marker/H1/visual proof.
- API Studio response copy PR #347 merged (`117eb`), 35/35 Chromium Verify + CI pass; exact standalone host Production smoke #46387500136 still pending exact deployment.
- PR #342 merged (`7c2c55b`), app shell noindex and archive redirect audit scope fix; PR #349 merged (`2793762`), production smoke checks out classifier-selected deploy SHA.
- PR #350 tests Main privacy dialog and prompt at 320/360/390/1440, Verify passed, full CI still running. PR #351 raises API Studio Manage to 44px and adds accessible panel linkage; corrected lint and current exact CI/Verify were running.

### Immediate delivery sequence
1. Finish exact Main and API Studio Production smoke after the current deployable commits; record whether smoke ran or was skipped.
2. Merge PR #350 only after full CI passes and screenshots demonstrate correct consent prompt/dialog geometry at 320/360/390/1440. Consent state, Reject behavior and analytics gating are unchanged.
3. Merge PR #351 only after full CI, standalone API Studio Verify, Cloudflare Preview and responsive screenshots pass. Keep environment store, secret scope and persistence unchanged.
4. Close Issue #340 only after both sides are verified; the settings audit is not complete when only the consent prompt looks good.
5. Continue the ten-product sequence; prioritize high-use user workflows, homepage task navigation, tool ergonomics and short professional instructions over low-sample SEO/AdSense statistics.

### Competitor patterns
- Abacus AI Bot: task-question hero, concrete action choices, sample prompts and running/completed work preview -> apply task-first entry and demonstrable tool result, not its exact skin.
- GitHub Primer: foundation system (color/type) + components + workflow UI patterns/accessibility -> shared quality standards, distinct site art direction.
- JetBrains IntelliJ: docked/named tool windows, editor/sidebar/status zones, contextual controls and compact mode -> improve collection tree/editor/environment hierarchy and scale down responsibly on mobile.
- Postman: rich response body/headers/cookies/status/size/time/test results and search/filter/refresh workflows -> prioritize diagnosis and reuse actions.
- Hoppscotch: explicit response copy/download, header visibility, raw/preview formats -> contextual result controls before breadth parity.

### Automation and measurement
Live automation inventory remains Product Execution + Weekday UX QA only, both enabled (America/Chicago). Product Execution latest run failed generically with no deliverable; Weekday UX QA last run covered ETA #250 only. Weekly SEO Growth Review absent. Low-sample GSC/GA4/AdSense monitor-only; technical SEO is release validation only.

---
## AUTHORITATIVE CONTINUATION — 2026-11-30 (current Main and API Studio work)

**Main source HEAD:** `97fa9bba205385d7d0fd90cc1b0d0786106df5b6`. **Last fully recorded Main Production-verified product-code SHA:** `8ac81527a9de87f6de8d5e4c87ce3604445019c8`; newer source is not Production-verified until exact release marker + H1 + browser smoke pass.

### Immediate delivery sequence
- **API Studio PR #347** (`feat/api-studio-response-copy-20261130-b7d4`, head `d6ae834912f125fe0128812429a9b4af63852bcc`): Copy body and Copy headers actions, full source body despite active search, complete JSON headers, graceful clipboard error, responsive touch/keyboard coverage; exact Verify #46384972933 and CI #46384972936 in progress at handoff. No merge/Production claim yet.
- **Main PR #346** (`fix/release-and-classifier-regressions-20261130`, head `7a97b533839b8bfc34345a5c0b308c57bc152fcb`): fixes site build-vs-control classification, saved locale restore and true exact-check polling delay (Issues #343–#345). Exact checks and post-deploy Main smoke required.
- **Main PR #342** (head `1016fd37c860e5ddb63af5e70a307902978a33de`): app-shell `noindex,follow` and internal redirect hop fix; most recent Cloudflare Coderkit Preview check failed. Diagnose before merge.
- **Main homepage:** Issue #332 copy task closed and the new task-first H1 exists in source, but Issue #338 stays open pending exact Production build SHA + visible H1 + responsive post-deploy evidence. Earlier run #46370989831 timed out after 90 polls in ~37 seconds; PR #346 restores polling delay.
- **API Studio next design task:** Issue #331 mobile empty-state clipping closed. Issue #340 privacy/consent/settings presentation remains a non-blocking UX task. Keep it after current release work.

### API Studio product quality
Current capabilities already include first-request local sample, method/URL/body/header/auth editor, environment variables, request history with credential redaction, collection tree keyboard/ARIA navigation, response status/elapsed/full-body size, response-body search, assertions and Relay-versus-upstream error distinction. PR #347 addresses the next high-frequency reuse gap without changing Relay, auth, storage or history.

Keep API Studio an independent product/workbench. Learn from Postman and Hoppscotch result inspection/reuse, JetBrains contextual workbench actions and GitHub Primer keyboard/focus/reflow. Do not pursue breadth parity with Postman or cloud collaboration before a secure server-side identity/storage/retention/cost model. Shared Relay remains blocked by Issue #221 owner-side operating-envelope evidence.

### Automation and measurement
Live automation inventory at this reconciliation: Product Execution and Weekday Product UX QA only, both enabled in America/Chicago. Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically/no deliverable. Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered ETA Calculator #250 only. Weekly SEO Growth Review absent; do not recreate or infer it ran. GSC/GA4/AdSense low-sample is monitor-only; technical crawls remain engineering release gates.

### Long-term sequence after these releases
1. Finish current release proofs; avoid parallel Main product code changes.
2. Complete #340 consent/settings presentation on Main + API Studio, preserving non-blocking task flow, equal Accept/Reject clarity, saved preference state, keyboard/focus and mobile fit.
3. Use the ten-product matrix for the next evidence-backed site task. Preserve DigImg owner-side Windows Runner gate; ImageForge/Draw and DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes original and tested editorial support.
4. Keep the Main homepage structure: five task groups, API Studio flagship, API Debugger quick one-request path and complete `/tools` catalogue. No duplicate Popular grid and no broad redesign reopening.

---
## Continuation — 2026-11-30 after UX method merge

- Main repository HEAD: `7c03653556d1d4c4a036256b9eb4ea90ad192709` (CI-only detector allowlist follow-up); production product-code SHA `8ac81527a9de87f6de8d5e4c87ce3604445019c8`.
- PR #324 merged 163-page legacy HTTP polyfill cleanup. Main merge CI/Verify and production smoke passed; nine-site production technical crawl #46356523036 passed 9/9 and aggregate gate.
- PR #326 merged the reusable UX/content method and ten-product matrix. Issue #325 is the active portfolio program.
- PR #328 fixed docs-only false waits in API Studio smoke detection; after merge, run #46357796782 succeeded and correctly skipped production-smoke for unrelated exact-SHA changes.
- PR #330 merged at `7c03653`; Issue #329 closed. It adds `src/themes/api-studio.ts` to the exact path allowlist and test. CI/Verify passed; merge-SHA API Studio detector run #46358590418 SUCCESS and correctly skipped production smoke for the scripts-only commit.
- Issue #332 is the next bounded Main homepage task: bilingual task-first H1 copy, preserving SEO metadata, supporting text, layout, five groups and full catalogue.
- Issue #331 is the separate next API Studio mobile task: clipped Collection empty-state helper at 320/390px; preserve keyboard semantics, 44px actions and zero auto-send.
- Cross-repo control PR `digdevbox-design-system#27` upgrades the v1.4 UX acceptance standard but remains blocked by pre-existing A0/A4/A5/P0 audit-gate evidence violations. Unit test, fixture-clean and selfcheck passed. Do not bypass enforcement.
- Low-sample GSC/GA4/AdSense monitor-only. Automation prompts updated but schedules unchanged; no manual tasks. Product Execution failed/no deliverable; UX QA old ETA-only; weekly SEO task absent.

Next: complete merge-SHA Main CI/Verify and post-deploy, deliver #332 Main copy, then #331 API Studio mobile polish, then choose the next product/site task using #325. Preserve distinct brand directions and portfolio investment boundaries.

---
## Continuation — 2026-11-30 after Main legacy merge

- Main repository HEAD: `8ac81527a9de87f6de8d5e4c87ce3604445019c8`; PR #324 merged the 163-page legacy IE<9 HTTP polyfill cleanup. Archive-wide test remains enabled.
- Feature-head CI [#46355305087](https://github.com/yqh-core/dev-tools/actions/runs/46355305087) and Verify [#46355305072](https://github.com/yqh-core/dev-tools/actions/runs/46355305072) passed. Merge-SHA Verify [#46356217647](https://github.com/yqh-core/dev-tools/actions/runs/46356217647) passed; Main CI [#46356217656](https://github.com/yqh-core/dev-tools/actions/runs/46356217656) was still in progress at build when this record was updated. Production release must be verified separately.
- Portfolio program [Issue #325](https://github.com/yqh-core/dev-tools/issues/325) is now supported by [the UX/content method](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) and [ten-product matrix](DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md).
- Docs PR #326 is being rebased on the new Main HEAD after its earlier exact-head CI/Verify succeeded; re-run exact-head checks before merge.
- API Studio workflow failure #46353772868 was caused by the smoke detector searching historical ancestors on a docs-only commit, then waiting for the old product SHA's Pages check. It did not reach Playwright. Issue #327 / PR #328 replaces ancestry search with exact-current-commit detection.
- Existing automation prompts now reference #325 and the UX method; IDs/enabled states/schedules/timezone unchanged. Low-sample GSC/GA4/AdSense is monitor-only; no weekly SEO task recreated.
- Next: complete Main release verification; merge refreshed handoff; fix smoke detection; then select one real Main homepage/featured-tool gap and one separate API Studio task-based review. Preserve all portfolio priority and visual-identity boundaries.

---

# DigDevBox long-term execution roadmap — 2026-11-30

## AUTHORITATIVE PRODUCTION CHECKPOINT — API Studio Relay error-context delivery (2026-11-30)

- **Main / Production-verified code SHA:** `951790f0b12089bd65b10f2ff0f286177aed45f8`.
- [PR #322](https://github.com/yqh-core/dev-tools/pull/322) merged; [Issue #321](https://github.com/yqh-core/dev-tools/issues/321) closed. The feature classifies local validation, browser-to-Relay connection failures, Relay HTTP errors and unreadable Relay responses; upstream HTTP responses remain in the Response panel. Retry is manual and uses the existing retryability policy. Diagnostic origin metadata is transient; history/backup schema and Relay payload unchanged.
- Feature head `338e87f5d07e34e7a5833cec122fb25bd7560f9f): CI [#46349729728](https://github.com/yqh-core/dev-tools/actions/runs/46349729728) and Verify [#46349729737](https://github.com/yqh-core/dev-tools/actions/runs/46349729737) SUCCESS; API Studio 33/33 browser checks.
- Merge SHA Main CI [#46350435910](https://github.com/yqh-core/dev-tools/actions/runs/46350435910) SUCCESS — 188/188 targeted Chromium E2E, lint, Worker checks/bundle, unit tests, typecheck and build.
- Merge SHA Main Verify [#46350435890](https://github.com/yqh-core/dev-tools/actions/runs/46350435890) SUCCESS — Main build/typecheck, independent API Studio build, 33/33 browser checks and artifact verification.
- API Studio custom-host Production smoke [#46350825292](https://github.com/yqh-core/dev-tools/actions/runs/46350825292) SUCCESS, 4/4 on `https://apistudio.digdevbox.com`; production artifact [#15346510670](https://github.com/yqh-core/dev-tools/actions/runs/46350825292/artifacts/15346510670).
- Main post-deploy smoke and 390px/1440px responsive visual checks [#46350825163](https://github.com/yqh-core/dev-tools/actions/runs/46350825163) SUCCESS; visual artifact [#15346480806](https://github.com/yqh-core/dev-tools/actions/runs/46350825163/artifacts/15346480806).
- Nine-site production technical crawl and aggregate gate [#46350825207](https://github.com/yqh-core/dev-tools/actions/runs/46350825207) SUCCESS — 9/9 jobs. This is a release QA signal, not organic traffic measurement.
- Both CoderKit and API Studio exact-SHA Pages deployments succeeded before their production smoke. A duplicate same-SHA `Cloudflare Pages: apistudio` check-run `141625603320` also completed SUCCESS at 04:16:01 UTC; it introduced no source SHA change.

## Next product execution

1. Select [Issue #195](https://github.com/yqh-core/dev-tools/issues/195) as the next single Main WIP. First produce an endpoint/resource-level CORS/CSP source map and compatibility inventory, then remove or replace the three known plain-HTTP compatibility script references on intentionally noindex legacy pages after source verification. No wildcard header additions/removals, CSP loosening/tightening or Cloudflare setting change without exact evidence and browser regression coverage.
2. Coordinate, do not parallelize, the accessibility findings from [Issue #259](https://github.com/yqh-core/dev-tools/issues/259): form labels, heading sequence, main landmark and legacy route H1/noindex decision.
3. Keep Relay cost/abuse/capacity gates in [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) owner-gated; do not change Main `coderkit` from local Relay mode.
4. Continue API Studio #303 P2/P3 only from reproducible user tasks; preserve the product-specific workbench visual identity, no broad redesign and no unsupported protocol feature expansion.
5. Follow the shared method: inspect task evidence → scope one reproducible improvement → implement within product identity → unit/type/build/keyboard/responsive/E2E → exact-head CI/Verify → merge → exact-SHA production smoke → update the handoff.

---

## Historical checkpoint — API Studio response-inspection release, pre PR #322



## Historical checkpoint — API Studio response-inspection release, pre PR #322

- **Main / Production-verified product-code baseline:** `bf4102e8657c31e87827c93c6266088a88df0b6d`.
- Main generic CI [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339) SUCCESS; Main Verify [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370) SUCCESS.
- API Studio exact custom-host Production smoke [#46347176944](https://github.com/yqh-core/dev-tools/actions/runs/46347176944) SUCCESS (exact Pages deployment SHA, `/`, `/docs/privacy/`, `/app/`, production Chromium 4/4, screenshots/traces).
- Main Post-deploy + production homepage visual [#46347176933](https://github.com/yqh-core/dev-tools/actions/runs/46347176933) SUCCESS (390px/1440px).
- Nine-site production crawl [#46347176935](https://github.com/yqh-core/dev-tools/actions/runs/46347176935) and aggregate quality gate [#46347487817](https://github.com/yqh-core/dev-tools/actions/runs/46347487817) SUCCESS, all nine site jobs complete. This remains release QA only, not a growth-reporting workstream.
- **Current docs PR:** [#320](https://github.com/yqh-core/dev-tools/pull/320), based on this Main SHA. Verify #46347046379 SUCCESS; CI #46347046364 still running its existing targeted tool-page E2E at the time of the refresh.

## Product sequence

1. API Studio #303 P2/P3: improve response/error comprehension, recoverable failure states and retry clarity; keep guides task-led, concise and protocol-accurate.
2. After #320 merges, choose one other ACTIVE portfolio product for a bounded real-task improvement. Preserve each product's own art direction and information architecture.
3. Maintain shared method: inspect actual user task → compare relevant competitor patterns → scope one reproducible change → implement in the current product aesthetic → add unit/type/build/responsive/keyboard/browser tests → exact-head CI/Verify → merge → Production smoke → update handoff.
4. Keep #221 operational work owner-gated. Do not mutate Cloudflare secrets/WAF/billing, load-test, or switch Main `coderkit` to shared limiter before explicit account capacity and same-IP/cross-path, multi-IP and lease/rollback evidence.

## Portfolio and measurement

- Ten sites are not one brand. Share usability and release methods, not color palette, page template or visual density.
- Main broad homepage redesign is closed; #257 and #258 remain complete. API Studio maintains its own workbench aesthetic.
- DigImg #41 remains security-blocked; ImageForge/Draw/TTS Reader HOLD; Fangdai maintenance-only; Geek Typing frozen; StreamPlay/IP Locator selective; Forge Notes editorial support.
- GSC/AdSense small samples remain monitor-only. Use production crawls to catch technical regressions, not as repeated growth reports.
- Automation audit: Product Execution generic failure/no deliverable; weekday UX QA only Main ETA #250; Weekly SEO Growth Review absent from live inventory and state unknown. Do not claim a successful result or invent a schedule.

---
## Historical roadmap

Earlier planning snapshots and strategy details are preserved below; they do not override this latest checkpoint.

**Owner direction:** build a portfolio of task-focused, dependable products with a deliberate discovery surface, not ten simultaneous redesigns.  
**Source-of-truth product/code baseline:** `yqh-core/dev-tools@67e5f1f6321dba8028b603005ec4d63b13f12f84` (latest site code and production checks; API Studio custom-host smoke #46332596012 passed 15/15 and Issue #308 is closed).  
**Current repository main SHA:** `yqh-core/dev-tools@748316475dfd1debef05a29cc6dcda3c002209d8` (documentation-only PR #310 merge; no app/site code changed after the product baseline).  
**Current control board:** [strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md](DIGDEVBOX_EXECUTION_CONTROL_BOARD.md)  
**API Studio 90-day execution issue:** [dev-tools #303](https://github.com/yqh-core/dev-tools/issues/303)  
**Latest portfolio reconciliation:** [2026-11-30 run record](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md)

This plan supersedes outdated status claims in older handoffs, while preserving them as historical records. It is an execution plan, not a declaration that every release, user validation or commercial milestone is complete.

## 1. Product vision and measurable outcomes

Build DigDevBox into a focused family of developer products. Each product should make one important job easy to discover, complete, understand and repeat. Over the next 90 days the work should result in:

1. **A clear acquisition hierarchy:** Main promotes a small number of mature tasks, with API Studio as the independent flagship. Search, category navigation and the complete catalogue remain intact.
2. **Reliable core journeys:** first use, normal completion, output understanding, error recovery, data portability, responsive access and accurate privacy boundaries are verified task by task.
3. **An evidence-based roadmap:** competitor observations produce a concrete implementation, an explicit defer decision or a measured no-go—not a feature-count wishlist.
4. **Responsible product economics:** free personal workflows remain useful; server-side paid capabilities are considered only when demand, security, support and operating costs can be demonstrated.

Evidence stages stay distinct: proposed, implemented, tested, merged, deployed, production-verified, user-validated and commercially validated are not interchangeable.

## 2. Portfolio investment order

| Product | Investment posture | Core task and long-term objective | Execution boundary |
|---|---|---|---|
| DigImg | **ACTIVE · Tier A / first reliability WIP** | Reliable image optimization, target-size/batch exports, transparent format/metadata handling | PR #41 first; blocked on owner-side Windows Runner security A–D. No rebase/push/dispatch on that persistent host before verified remediation. |
| DigDevBox Main | **ACTIVE · Tier A / discovery and acquisition** | Help developers quickly find and complete a task; preserve quick API debugging and guide users to API Studio | Broad homepage redesign is closed. Keep the five existing task groups and full catalogue. Only fix reproducible discovery, task or responsive defects. |
| API Studio | **ACTIVE · independent tenth product** | No-account browser workflow: create/import → send → inspect → assert → save → reuse safely | Independent Production host is live. Product quality, adoption and remaining Relay acceptance now tracked in #303/#221, not in a repeated launch-preparation loop. |
| StreamPlay | Selective maintenance/growth | URL → play/analyze → diagnostics → recover | One measurable workbench/reliability issue at a time. |
| IP Locator | Selective maintenance/growth | Current IP / IPv4/IPv6 → source-attributed network report → CIDR/DNS tasks | Clearly describe data provenance and approximation; avoid unsupported precision claims. |
| Forge Notes | Supporting editorial asset | Original, reproducible technical tutorials that lead to useful product tasks | Editorial quality and meaningful internal links; no thin content volume. |
| ImageForge / Draw | **HOLD** | Preserve the editor/canvas product | Critical security, availability or compatibility fixes only. |
| DigTTSReader | **HOLD** | Preserve long-document reading desk | Critical reliability/security/compatibility only. |
| Fangdai | **MAINTAIN ONLY** | Preserve its Chinese-market mortgage calculator model | Critical calculation/security/availability only; do not relabel as a US mortgage calculator. |
| Geek Typing | **FROZEN** | Preserve the stable typing product | Critical security/availability/compatibility only; no redesign or feature expansion. |

The ten products share evidence and release standards, not a common visual system. Main remains light-first with neutral surfaces and violet actions; API Studio retains its own dark developer-workbench identity. Other sites keep their own brand and audience.

## 3. Main-site featured tool strategy — use what already exists

### Current implementation verified in source

`src/pages/Home.page.vue` already defines five flagship task groups:
- **API:** API Studio is the primary route; API Debugger remains a distinct quick one-off route.
- **JSON:** JSON Workspace is the primary route, with formatter, diff, YAML/CSV and CSV-to-JSON paths.
- **JWT:** JWT Parser is primary, with Base64 support nearby.
- **Conversion:** Percentage Calculator is primary, with ETA, URL, Base64, date and unit tools.
- **Network:** HTTP Status Checker is primary, with HTTP headers, IPv4 subnet and WHOIS tasks.

The same source contains three actual browser-local interactive demo tasks: JSON formatting, JWT decoding and Regex matching. The JWT demo explicitly reports that a signature is present but **not verified**. These are local sample transformations; do not present them as live network requests.

`src/pages/ToolsCatalog.vue` preserves the full directory—101 links across 10 categories in the inspected registry snapshot—and a dedicated API Studio flagship card. Keep that long-tail discovery surface.

### Recommendation decision

- Lead with **API Studio** as the flagship product recommendation, not a generic "most popular" claim.
- Keep **API Debugger** visible as the fast one-request option; avoid forcing every casual debugging visit into the larger Studio workspace.
- Keep the strongest task examples inside the five existing clusters: JSON Workspace, JWT Parser, Regex Tester demo, HTTP Status/Headers and the conversion tools.
- Keep the interactive demo truthful, local and immediately useful. An output should be reproducible, show relevant limits, and link to the real tool.
- Do not create duplicate "popular tools" rows or replace the existing five task groups. Do not remove search, categories, Browse All or any full catalogue links.
- No traffic ranking, "most used", conversion uplift or user popularity claim without trustworthy usage evidence. Select recommendations on task breadth, correctness/reliability, first-use clarity, responsive acceptance, privacy/data boundaries and maintainability.

**Next homepage work is evidence-led maintenance, not a new redesign.** Reopen the layout only for a reproduced mobile/desktop problem or a verified task-discovery gap. Keep Main's existing light-first neutral/violet styling; never apply API Studio's separate theme to Main or vice versa.

## 4. API Studio — 90-day execution path

The separate 90-day backlog is [Issue #303](https://github.com/yqh-core/dev-tools/issues/303). This roadmap gives its strategic sequence.

### P0 — prove the independent Relay operating envelope

The independent Pages project `apistudio` is Production deployed at `https://apistudio.digdevbox.com`. Its SQLite-backed Durable Object Relay is in shared mode. That is a measured milestone; it is not proof that the Main project can safely use the same mode.

Issue #221 was reopened because the issue had been closed while its own latest evidence still said several acceptance gates were open. Remaining work:
1. Capture actual Cloudflare account usage, spend ceiling, alert thresholds, existing account workloads, DO request/duration/SQLite write/storage usage and Worker CPU/subrequest budget.
2. Prove same-real-client-IP continuity across distinct execution paths without spoofing `cf-connecting-ip`. Capture privacy-safe identity evidence only.
3. Separately run a bounded second-network/multi-IP distribution test under an explicit request ceiling; report p50/p95/p99. It is not the same-IP cross-path test.
4. Assert four concurrent leases, release and 20-second expiry on the deployed Worker. Unit tests remain useful regression tests but are not Production proof.
5. Review whether cross-product shared quotas are desirable, then write a canary/rollback plan before considering Main `coderkit`.

**Decision:** Main `coderkit` stays local mode until every account, cross-path and operational gate is evidenced and the owner-side change is authorized. No load tests before cost limits and current usage are known.

### P1 — prove the user task before adding breadth

Run a small, consented task-based evaluation with API developers when participants are available (planning target: 5–10 participants over 90 days; this is a target, not a completed sample). Measure:
- first successful response and time-to-first-response;
- request import, collection save/reopen and backup/restore success;
- OpenAPI refresh conflict understanding and safe preservation of user-authored values;
- collection-run status/failure recovery comprehension;
- secret masking/storage boundary understanding;
- narrow mobile and desktop workbench usability.

Record participant count, task script, observed failure, severity and a regression test. Do not invent adoption, satisfaction, quote or conversion metrics.

### P2 — choose small improvements, one implementation WIP at a time

**Delivered 2026-11-30:** PR [#307](https://github.com/yqh-core/dev-tools/pull/307) merged the conservative JSON request-history redaction slice at `10ec572bc42e2341e86ca70fb57d005634dd0af6`. It masks common credential-like keys in valid JSON history snapshots only; outbound values remain unchanged. Exact feature-head CI #46288434705 and API Studio Verify #46288434714 passed. Merge-SHA CI and production deployment must be checked in `DEVELOPER_HANDOFF.md` before claiming post-deploy verification. Full scope/limitations are in [the dated execution record](../ops/engineering-sessions/2026-11-30-api-studio-request-history-privacy-delivery.md).

The product already has request editing/sending, response inspection, collections/folders, environments/variables, authorization, assertions/scripts, collection-run progress/cancel, Request History, Postman/OpenAPI import, conflict-aware local OpenAPI refresh, data backup/restore and five task guides. The marketing page already has an illustrative four-step walkthrough, clearly labelled as sample-only and non-sending.

Therefore prioritize defects from actual use: reliability, error messages/recovery, keyboard/touch accessibility, response-body inspection, import/restore safety and clear security boundaries. Before changing scripting, re-read `docs/api-studio/PM_SUPPORT_MATRIX.md`: some `pm.*` APIs are intentionally partial/unsupported and fail closed; the documented script runtime is not an absolute malicious-code security boundary.

Defer broad GraphQL/gRPC/WebSocket/MQTT expansion until sessions and support requests establish demand and the protocol/relay/security impact can be designed. No superficial Postman/Apidog parity.

### P3 — make growth truthful

Use Main as discovery, task-focused guides and the existing guided demo as proof. Do not claim sample UI sends a real request. Improve onboarding and troubleshooting from observed problems. Do not claim customer counts, traffic, uptime or revenue without verified measurements.

### P4 — commercialize delivered server-side value, not the basic task

Keep individual HTTP testing, collections and data portability useful without an account. Only evaluate team sync, shared workspaces, hosted secrets, shared environments, published docs and organization governance after real demand plus a secure server-side data/identity/retention/cost/support model exists.

## 5. Competitor review translated into product decisions (2026-11-30)

| Competitor | Current observed strength | What API Studio should learn | What to defer |
|---|---|---|---|
| Postman | Broad protocol coverage (HTTP, GraphQL, gRPC, WebSocket, MQTT), configurable auth and pre/post-request scripting; lifecycle and AI-assisted debugging direction | Clear request/response surface, predictable auth and repeatable test feedback | Entire protocol matrix, AI platform, cloud lifecycle breadth |
| Hoppscotch | Free personal API workflow; its 2026-11 release moves shared workspaces/collaboration to paid organization tiers and offers export/migration | Keep the individual no-account journey valuable; make export/migration and future team boundary explicit | Accounts and paid collaboration before a secure shared backend exists |
| Bruno | v4.4.0 adds collection-linked OpenAPI sync with value preservation, one-click secret marking and 1Password integration | Keep spec refresh conflict-safe; strengthen sensitive-field warnings/redaction and transparent secret handling | Git-native desktop/CLI model and external secret-manager integrations absent a clear user need |
| Apidog | Comprehensive team API lifecycle: visual design/specification, response validation, request orchestration, mocks and self-hosted runners | A future team offering would need complete lifecycle and admin story, not a superficial collaboration flag | Broad team platform, mocks, database connections and self-hosted runner in the current no-account personal slice |

Official primary sources:
- Postman API Client: https://www.postman.com/product/api-client/
- Hoppscotch v2026.11.0, 2026-11-23: https://hoppscotch.com/releases/release-notes-v2026-11-0
- Bruno changelog, v4.4.0 on 2026-11-24: https://www.usebruno.com/changelog
- Apidog introduction: https://docs.apidog.com/introduce-apidog-643492m0

This is public-documentation comparison, not hands-on load/accuracy benchmarking, paid plan verification or customer research. Recheck product tiers before any pricing/packaging decision.

## 6. Cross-portfolio execution sequencing

**Do now / independently:**
- API Studio: follow #303 and #221; task-based product evaluation and a bounded UX defect can advance without changing Main Relay.
- Main: preserve existing featured groups; improve only a verified tool journey or access defect.
- Main acquisition/product documentation and evidence can proceed in dev-tools PRs while the separate governance audit gate is blocked, provided no governance threshold or release bypass is attempted.

**After owner prerequisite:**
- DigImg: close Windows Runner audit A–D; only then full-worktree rebase/merge of PR #41, resolve all conflicts, clean `npm ci`, full tests/typecheck/build/verify, actual browser ZIP download and extraction, mobile delivery and Network/egress acceptance. Keep Draft until exact-head results are green.

**Selective and bounded:**
- StreamPlay and IP Locator: one task each only with a reproduced user problem.
- Forge Notes: publish original how-to/review material when it helps users finish a product task, not generic SEO volume.

**Protected holds:** no feature expansion for ImageForge, DigTTSReader, Fangdai or Geek Typing outside the boundaries in §2.

## 7. Release and evidence standard

Every implementation slice must record:
- exact repo, branch, base/head/merge commit and changed-file scope;
- exact CI, Verify, Preview and Production deployment IDs with terminal outcomes;
- unit/contract/type/build and real browser interaction results, screenshots at 390×844 and 1440×900 (plus narrower viewports when implicated);
- task path, empty/error/success/recovery states, keyboard/focus/contrast and EN/ZH copy as applicable;
- privacy/network/secret boundaries and what was not tested;
- post-merge checks and Production smoke separately;
- user-validation and commercial-validation evidence separately;
- one next action.

No bypassing branch protection, security runner controls, Relay spend boundaries, audit thresholds, or owner-side credentials/account controls. A scheduled task firing, Preview deployment, green PR check or issue closure is not proof of a different stage.

## 8. Analytics and automation cadence

- Current live automations: Product Execution (daily flexible, ID `6b07931a698c8191a5a948c912d627ba`) and Weekday Product UX QA (Mon–Fri flexible, ID `6b07931b2678819186ee54e818945c69`), enabled in America/Chicago. Prompt overrides were refreshed on 2026-11-30; IDs, enabled states, schedule and timezone unchanged.
- Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler error and no diagnostic payload. It is not a completed product review.
- UX QA latest completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250, not API Studio or the full portfolio.
- A separate Weekly SEO Growth Review was not present in the live automation list. Its existence/enabled state is UNKNOWN. The historical 2026-11-23 scheduled attempt failed generically with no crawl/GSC/GA4 output.
- GitHub's weekly technical crawl workflow is separate; do not call it a completed SEO Growth Review.
- Keep low-sample GSC/AdSense interpretation signal-driven and monitor-only. Keep technical crawl/canonical/sitemap and post-deploy smoke as release checks.

See [the dated automation audit](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md) for exact IDs and run/result reconciliation.

## 9. Governance source-of-truth boundary

The cross-project governance repository has stale README/START_HERE/automation register statements about the prior API Studio host and Relay state. These files cannot be directly pushed around the audit gate; governance issues #25 (queue) and #26 (C18 historical evidence) remain separate. This product-repository roadmap and issue #13 correction comment do not claim that the governance entrypoints have been reconciled or the audit gate has passed. Bundle those governance edits into a normal reviewed PR when the C18/#25 route is restored.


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


## Latest CSP/CORS and accessibility source-map update — 2026-12-01

The wildcard ACAO finding is now narrowed to Cloudflare Pages' documented static-asset default (strong likely explanation for public HTML assets); the repository's `public/_headers`, `functions/_middleware.ts`, `wrangler.toml` and inspected API relay contain no explicit ACAO setting. Cloudflare Pages `_headers` does not apply to Pages Function responses, so static HTML/assets and `/api/apiproxy` must be tested separately. Production response headers remain UNKNOWN because direct DNS/header capture was unavailable in this execution. Do not change headers or account rules by inference.

The exact 9-site crawl accessibility deductions are classified to noindex legacy URLs/controls; current indexable Main routes did not show a supported broad accessibility retrofit. Preserve the noindex archive. See #195/#259 comments and the Dec 1 session log for evidence and official Cloudflare documentation links.

