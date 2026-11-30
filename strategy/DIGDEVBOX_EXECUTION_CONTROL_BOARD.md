## CURRENT AUTHORITATIVE HANDOFF — 2026-12-01 (Asia/Tokyo)

This status block supersedes all older status snapshots below. Repository `main` at the time of this update is **`de9192139414ace780c25bdaecb4e47c69ede7a4`**.

### Release truth: API Studio and Main

- PR [#358](https://github.com/yqh-core/dev-tools/pull/358) merged the page-level accessible H1 inside the existing single `main` landmark. API Studio app code at `13536d0` was verified on its independent Production host by [smoke #46446667611](https://github.com/yqh-core/dev-tools/actions/runs/46446667611) (5/5). It checked seven public routes, privacy, `/app/` noindex, empty-on-open/no-auto-send, and 320/390/1440 responsive behavior. This remains the latest exact product-code Production smoke; later workflow-only changes did not alter API Studio app source and the subsequent API Studio smoke job was SKIPPED.
- PR [#359](https://github.com/yqh-core/dev-tools/pull/359) merged portfolio memory/handoff; PR [#360](https://github.com/yqh-core/dev-tools/pull/360) merged lineage-aware Production identity; PR [#362](https://github.com/yqh-core/dev-tools/pull/362) merged the separation of the current-Main smoke harness checkout from the classified deployable production marker SHA.
- On current Main `de91921`, CI [#46456837484](https://github.com/yqh-core/dev-tools/actions/runs/46456837484) and Verify [#46456837489](https://github.com/yqh-core/dev-tools/actions/runs/46456837489) completed SUCCESS; Cloudflare Pages `coderkit` and `apistudio` checks completed SUCCESS. These are build/Verify/deploy facts, not proof that the Main post-deploy crawler finished.
- Main Post-deploy run [#46457517906 / run 831](https://github.com/yqh-core/dev-tools/actions/runs/46457517906) FAILED in the final homepage acceptance loop. This was **not a Main availability outage**: the first identity stage proved live SHA `de91921` is an ancestry-safe descendant of deployable target `13536d0`, the exact Cloudflare Pages check for the live SHA succeeded, the homepage returned HTTP 200 with expected H1, and the archive + three legacy routes passed `noindex,follow`. The second homepage loop then incorrectly compared the live marker against the older `TARGET_SHA=13536d0` instead of the exact live SHA already accepted by the first stage. Twenty polls therefore timed out before the remaining crawler-facing assertions.
- Correction [PR #364](https://github.com/yqh-core/dev-tools/pull/364), head `08e1660f2a879f9357a9571a428fdc62d7a3616d`, carries forward only the exact SHA accepted by the first exact-target or full ancestry + Pages-check proof and reuses it for the final homepage poll. It does not accept arbitrary newer markers; H1, final URL, canonical, exact Pages identity and current-Main revalidation remain.
- PR #364 Verify [#46458859169](https://github.com/yqh-core/dev-tools/actions/runs/46458859169) completed SUCCESS (19/19). CI [#46458859503](https://github.com/yqh-core/dev-tools/actions/runs/46458859503) had passed lint, Relay lint/bundle, unit tests, typecheck, build, Noto font install and Chromium install; the broad Chromium E2E step remained IN_PROGRESS with no reported failure. GitHub's run/step updated timestamp remained `2026-11-30T16:10:52Z` over repeated polls; Cloudflare Pages `apistudio` Preview also remained IN_PROGRESS, with no terminal result surfaced. Treat both as **PENDING/UNKNOWN**, not PASS. Do not merge PR #364 until its latest-head CI and the required Preview are terminal-success (or a specific failed step is diagnosed and corrected).
- Issue [#356](https://github.com/yqh-core/dev-tools/issues/356) stays OPEN. Close only after #364 is green/merged, merge-SHA Main CI/Verify succeed, and a fresh exact-Main Post-deploy smoke completes all crawler-facing assertions (canonical host/redirect variants, robots, sitemap, legacy noindex, required tool/guide/product links and final gate). A skipped workflow or Pages check is not a smoke pass.

### Nine-site crawl dedupe — corrected evidence, not a new code change

Issue [#361](https://github.com/yqh-core/dev-tools/issues/361) has been closed as NOT PLANNED after checking all 11 matching `workflow_run` events for Main SHA `13536d0`. The first actual crawl [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609) ran all nine site jobs and the quality gate successfully. The next ten workflow-run events (#46447883707, #46449367741, #46449473332, #46449763271, #46449814011, #46449845584, #46449869496, #46450102515, #46450342158, #46450671988) reported overall workflow SUCCESS but their deployment wait, matrix crawl and quality-gate jobs were explicitly SKIPPED. They did not run SiteOne a second time. This is small detector-job overhead, not repeated nine-site crawling. Do not add persistent check-run dedupe logic absent evidence that the matrix actually executes twice. Keep scheduled/manual health crawls intact.
- Last complete nine-target technical crawl for that release: [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609), 9/9 site jobs SUCCESS and final quality gate SUCCESS. Later no-change skips are not new crawls and technical crawl health is not search traffic/indexation/revenue evidence.

### API Studio next P2 — Issue #363 (after #364 production acceptance)

Issue [#363](https://github.com/yqh-core/dev-tools/issues/363) is the next approved narrow product slice, but **do not start a second code WIP before #364's Production gate is green**.

Add local, read-only request readiness signals to the collection tree:
1. Request row gets a restrained non-color-only “Needs attention” state when its saved/current draft has a blank URL, unresolved variable references, incomplete/invalid auth, or unresolved manual/auth field collision.
2. Folder and collection/root rows aggregate descendant requests needing attention; count each affected request once, even when it has several reasons.
3. Expose concise accessible counts/reasons. Keep repair detail in the request editor.
4. Recompute from the collection tree and currently selected environment/draft; do not persist diagnostics.
5. Reuse engine preflight logic safely. `buildProxyPayload` assembles credential-bearing payloads, so any new readiness helper must drop the payload internally and return only safe reason codes + missing variable names. Never store/render/log/report/track resolved credentials, secret values or assembled request payloads.
6. Never send a request, touch `/api/apiproxy`, execute scripts or mutate storage during tree rendering. Do not count upstream HTTP 4xx/5xx as local configuration issues. Preserve the selected Send path's existing fail-closed error behavior.

Competitor evidence checked against official sources on 2026-12-01:
- Bruno v4.3.0 (2026-10-22) surfaces unresolved variables on a request info card.
- Bruno v4.4.0 (2026-11-24) adds invalid-request counts on collections/folders, plus value-preserving OpenAPI sync, collection auth, sensitive-field warnings and improved multiple-error UI. See [Bruno official changelog](https://www.usebruno.com/changelog) and [v4.4.0 release](https://github.com/usebruno/bruno/releases/tag/v4.4.0).
- Hoppscotch v2026.11.0 (2026-11-23) keeps personal API testing/workspaces free, charges for shared workspaces, and provides export/migration. See [official release notes](https://hoppscotch.com/releases/release-notes-v2026-11-0).
These support a two-level request-reason + folder/collection-count pattern, not a wholesale sidebar clone, protocol expansion or paid/team feature. Preserve API Studio's personal no-account workflow.

Acceptance for #363: pure unit tests for blank URL, missing URL/header/body/auth variables, incomplete/invalid auth and collision; safe output must contain no payload or credential; nested aggregate counts must not double-count; E2E adds/removes environment variables and observes row/folder/root state with zero relay calls; keyboard/focus/screen-reader labels; responsive 320/390/1440 no overflow; preserve existing Send errors; exact-head CI/Verify/Preview and separate custom-host Production smoke.

### Automation and important historical execution results

The live inventory still contains exactly two enabled tasks; no newer result was visible at this update:
- **Weekday Product UX QA** `6b07931b2678819186ee54e818945c69`: latest actual successful run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` on 2026-11-27 covered only Main ETA Calculator #250. It is not all-ten-site or API Studio QA. Its next scheduled local slot at last inventory read was 2026-12-01 06:00 Asia/Tokyo.
- **API Studio Product Execution** `6b07931a698c8191a5a948c912d627ba`: latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` on 2026-11-29 failed generically with no deliverable. Its next scheduled local slot at last inventory read was 2026-12-01 23:00 Asia/Tokyo.
- Older UX run `3831f5e8-8a18-8323-8697-d84c8e89ed33` exercised API Studio on Preview with a mocked relay, not a live Production relay. Weekly SEO Growth Review is absent from live inventory; its historical `ade0917c-4d2c-832a-a089-299479899fc3` failed with no report. Do not recreate it or attribute stale latest_result data to a different run.
- Full historical run IDs, exact results, caveats and prompt history remain in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`. Do not change automation IDs/cadence/timezone or manually trigger tasks without an explicit request.

### Portfolio direction and guardrails

- Ten product experiences share research, writing, accessibility and release methodology, **not** one visual skin. Interpret the user's bot.abacus.ai reference as coordinated, restrained violet/blue/teal accents, calm surfaces and strong type/contrast adapted to each brand.
- Main remains task-first: API, JSON, JWT, Conversion, Network; API Studio flagship; API Debugger single-request path; complete `/tools` catalogue. Do not reopen broad homepage redesign or add duplicate Popular sections without a reproduced gap.
- Each tool page: clear task/outcome, supported input, primary action, result/units, important limits, recovery path and concise tested tutorial.
- Portfolio tiers: DigImg Tier A but owner-gated on Windows Runner security audit A–D (no rebase/push/dispatch); StreamPlay/IP Locator selective; Forge Notes editorial support; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- Issue #221 Relay/account/capacity/real-IP gates remain owner-gated; Main `coderkit` remains local Relay mode while independent API Studio `apistudio` uses shared DO. Do not mutate Cloudflare account, WAF, DO, billing, secrets, DNS or production policy.
- Issue #219 product-name clearance/CNIPA remains UNKNOWN; no legal availability claim. Design-system PR #28 matched C18 + eight UNKNOWNs remains fail-closed; no audit-gate bypass.
- Low-sample GSC/GA4/AdSense is monitor-only. Do not spend runs on sparse summaries.

### Single ordered execution queue

1. Resolve PR #364 CI E2E + Cloudflare Preview to terminal state; if it is genuinely stuck, diagnose the exact runner/test step and use an explicit, evidence-based retry, never skip the test.
2. Merge #364 only after terminal green checks; then validate exact merge-SHA Main CI/Verify, Pages, and fresh Post-deploy smoke. Close #356 only after all crawler assertions and final gate pass.
3. Implement Issue #363 readiness state/counts as the next single product-code WIP, then exact CI/Verify/Preview and independent API Studio Production smoke.
4. Continue portfolio review in current tier order; keep SEO growth data monitor-only and owner-side/account/runner gates intact.

---

## ABSOLUTE LATEST CONTINUATION — 2026-11-30 (post-merge reconciliation)

## LATEST CONTINUATION — 2026-11-30 23:00 Asia/Tokyo (PR #358 merged; post-merge release gates)

This block supersedes older status rows below.

### Current Main and API Studio change
- **Main HEAD:** `13536d063f0f762d0539b1cbe63d59d2c0510e89`.
- **PR #358 merged:** [fix(api-studio): add accessible workspace heading](https://github.com/yqh-core/dev-tools/pull/358). The workspace now has one page-level H1, `API Studio request workspace`, inside the existing single `main` landmark. Browser coverage asserts one main landmark and the H1 within it. No request, collection, environment, relay, or persistence behavior changed.
- Exact PR-head checks: [CI #46427697193](https://github.com/yqh-core/dev-tools/actions/runs/46427697193) SUCCESS; [Verify #46427697125](https://github.com/yqh-core/dev-tools/actions/runs/46427697125) SUCCESS (19/19 workflow steps; dedicated API Studio browser checks 36/36). Cloudflare branch Preview for the exact PR head `1ab12d4769f9535dee0a9709c6e2fc49b7cb0be6` succeeded.
- Exact merge-SHA Pages checks for `13536d0`: [Cloudflare Pages: coderkit](https://github.com/yqh-core/dev-tools/runs/141944910570) SUCCESS and [Cloudflare Pages: apistudio](https://github.com/yqh-core/dev-tools/runs/141945506665) SUCCESS. These are build/deployment checks, **not** post-deploy browser acceptance.
- Post-merge [CI #46445785582](https://github.com/yqh-core/dev-tools/actions/runs/46445785582) and [Verify #46445785482](https://github.com/yqh-core/dev-tools/actions/runs/46445785482) were still IN_PROGRESS at this snapshot, with no failed steps observed; Verify was running the independent API Studio browser suite. Do not convert this to terminal PASS until re-polled.
- The custom-host API Studio production smoke for merge SHA `13536d0` has not yet surfaced. The independent Pages deploy is successful, but live route/relay/browser acceptance remains PENDING/UNKNOWN until its dedicated smoke is complete. The external research browser could not open the API Studio host; this is a tool-access limitation, not evidence that the site is down.
  
### Newly reconciled Main post-deploy smoke failure
- Issue [#356](https://github.com/yqh-core/dev-tools/issues/356) remains OPEN until an exact post-merge Main smoke reaches and passes the crawler assertions.
- [Post-deploy smoke #46427928664](https://github.com/yqh-core/dev-tools/actions/runs/46427928664) failed **before crawler-facing assertions**. Its classifier selected `TARGET_SHA=2fecd81307b30b69e23c3eef5403ee8e0d7f74d1`; live Production served build marker `27b50082e47798fa0aa613b9c51ba35d5f5e6a78` with the expected H1 on all 20 polls. It timed out only because the exact marker did not equal the stale target. The exact `Cloudflare Pages: coderkit` check for `27b5008` is SUCCESS ([check #141877827888](https://github.com/yqh-core/dev-tools/runs/141877827888)). The failure was release-identity classification/waiting, not a failed content, robots, sitemap, canonical, or route assertion.
- Root-cause clue from the classifier log: it called `scripts/lib/deployment-identity.mjs`, its test, and `scripts/post-deploy-workflow.test.mjs` “Deployable files”, although these are verification/control-plane code rather than Main rendered-site inputs. PR #357 solved stale-trigger ancestry, but this current-Verify/non-stale case exposes the remaining classification boundary. Keep #356 open; inspect the next exact post-merge run for `13536d0`. If it fails, update the classifier or implement a strictly proven deployment-lineage fallback (target ancestor -> live SHA -> current Main, plus successful exact Cloudflare check and exact live build marker/H1/final URL). Never accept an arbitrary newer marker.
- [SEO production crawl audit #46432789404](https://github.com/yqh-core/dev-tools/actions/runs/46432789404) SUCCESS for its nine configured crawl targets (Main plus eight satellite targets). It is technical release QA, not traffic, indexing, or revenue evidence; it does not replace the separate API Studio host smoke.
- The earlier [API Studio production smoke #46427928556](https://github.com/yqh-core/dev-tools/actions/runs/46427928556) was triggered on docs-only SHA `c21e404`; its production-smoke job was SKIPPED. Do not count its overall workflow conclusion as API Studio Production acceptance.

### Automation memory — keep facts separate from schedule names
- Live inventory still shows exactly two enabled automations. **Weekday Product UX QA** last successful run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` (2026-11-27) covered only Main ETA Calculator #250; it is not QA of all ten sites or the current API Studio. The older API Studio single-request run `3831f5e8-8a18-8323-8697-d84c8e89ed33` used a mocked relay and must not be described as a live relay test.
- **API Studio Product Execution** latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` (2026-11-29) FAILED with the scheduler's generic error and no deliverable. The surfaced result from a different older successful run was DigImg #41 audit, not that Product Execution run.
- Weekly SEO Growth Review is absent from the live inventory; prior historical run `ade0917c-4d2c-832a-a089-299479899fc3` failed generically and produced no SEO work. Do not claim it is currently scheduled or recreate it without a decision.
- Full run identifiers, timestamps, caveats and prompt-change history remain in [the automation audit](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md). Do not change automation IDs, schedules, timezone or enabled state as part of this checkpoint.

### API Studio P2 and portfolio direction
- Source review confirms the Collection Runner already presents run outcome, passed/failed/not-run request counts, assertion/script-test counts, per-request error/assertion details, cancellation, Run again, Dismiss, and a redacted copy/download report. The task E2E also verifies saved request + selected environment reuse after reload. Do not duplicate these surfaces or assume a missing summary; next P2 change must come from a reproduced failure or consented task observation under [#303](https://github.com/yqh-core/dev-tools/issues/303).
- Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting work. Keep fail-closed unsupported `pm.*` APIs and the documented malicious-code sandbox residual honest; no Postman parity or hostile-code security claims.
- Preserve the ten-site plan: share research, accessibility, writing and release methods, **not a universal visual skin**. Translate the user's bot.abacus.ai reference into each product's own palette/type system with calm surfaces, restrained violet/blue/teal accents and strong contrast. Main homepage remains task-first with the five groups (API, JSON, JWT, Conversion, Network), API Studio as flagship, API Debugger as one-request path, and complete `/tools` catalogue; no duplicate Popular grid or broad redesign without evidence.
- Low-sample GSC/GA4/AdSense remains monitor-only. Keep one active code WIP at a time and preserve portfolio tiers: DigImg owner-gated on Windows Runner audit A–D; StreamPlay/IP Locator selective; Forge Notes editorial support; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN. Keep [#221](https://github.com/yqh-core/dev-tools/issues/221) account/capacity/relay gates and [#219](https://github.com/yqh-core/dev-tools/issues/219) naming/CNIPA status open/UNKNOWN; no Cloudflare account, WAF, DO, billing, secret, DNS or production policy changes.

### Next actions (single ordered queue)
1. Poll post-merge CI #46445785582 and Verify #46445785482 to terminal status.
2. Inspect the API Studio Production smoke for exact merge SHA `13536d0`; verify public routes, `/app/` noindex, no auto-send on open, one main landmark/H1, request relay and the tested 320/390/1440 viewport paths. Keep Preview and Production evidence separate.
3. Inspect the new Main post-deploy smoke for `13536d0`; if it fails, fix the deployment identity classifier/lineage test under #356; close #356 only after a real exact post-merge smoke passes.
4. Resume #303 with one evidence-backed API Studio P2 slice; do not add a speculative feature while the current runner already covers its intended summary/reuse workflow.


This snapshot supersedes all earlier status rows below. Main currently contains the post-deploy smoke fix and the API Studio Guide 03 tutorial.

### Exact merged work
- **Current Main `main` HEAD:** `27b50082e47798fa0aa613b9c51ba35d5f5e6a78` (API Studio Guide 03 documentation/tutorial PR #355 merge).
- **PR #357** merged at `2fecd81307b30b69e23c3eef5403ee8e0d7f74d1`. It fixes the Main post-deploy smoke's stale Verify-trigger problem without relaxing release identity: GitHub compare must prove the trigger SHA is an ancestor of current Main; only `ahead` / `identical` are accepted; the latest deployable Main SHA is selected; production must serve that exact build marker, expected H1 and final URL; Main movement is rechecked during polling and immediately before crawler assertions. Unrelated, diverged, unknown or not-ready deployments fail closed.
- **PR #357 exact-head evidence:** CI run #46422950898 SUCCESS (28/28); Verify #46422950891 SUCCESS (19/19); the API Studio workspace/home browser suite was 36/36. Cloudflare coderkit branch Preview for exact head `33437db252f39f1182106dc5bbdf3454cf1cf90c` succeeded. This is Preview + code verification, not post-merge Production acceptance.
- **Issue #356 remains OPEN deliberately.** GitHub auto-closed it when #357 merged; it was reopened because production acceptance is a separate gate. The previous incident #46416073469 timed out waiting for the superseded SHA and never reached crawler assertions. No claim is made that the post-merge Main smoke has passed. The remaining acceptance is to identify the actual post-merge Main smoke run, prove current production build identity, and inspect the unchanged robots/sitemap/canonical/route assertions.
- **PR #355** Guide 03 Scripts & assertions tutorial merged at `27b50082e47798fa0aa613b9c51ba35d5f5e6a78`. Exact feature-head CI #46418079567 and Verify #46418079510 succeeded; dedicated API Studio browser/tutorial checks were 36/36 and guide/meta checks 121/121. Its observed Cloudflare preview was on coderkit; do not infer the independent `apistudio.digdevbox.com` Production guide has been re-read after merge.
- **PR #354** remains the long-term handoff/method/matrix update on branch `docs/api-studio-settings-production-handoff-20261130`. Its pre-update CI #46419243102 and Verify #46419243160 succeeded and coderkit Preview succeeded; these are stale-head evidence after #357/#355. Refresh its exact-head CI/Verify/Preview before merge.

### Current next sequence
1. Re-poll the post-merge Main deployment/Production smoke. Keep #356 open until its real run ID and terminal crawler result are recorded; if the connector cannot surface a push-triggered run, record UNKNOWN instead of inferring PASS.
2. Finish this durable memory PR #354 on its updated branch and rerun exact-head checks.
3. Continue API Studio P2 under #303: improve collection-run result comprehension/reuse, recoverable error states and first-use friction. Do not duplicate existing collections, environments, history, OpenAPI safe refresh, backup/restore or sample-only homepage walkthrough. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting work; do not claim full Postman compatibility or malicious-code sandbox isolation.
4. Continue the narrow IP Locator #29 mobile consent target follow-up (>=44px at 320/360/390/640) after the one active code WIP clears; preserve site-local opt-in, path-only GA4, and no lookup IP/results/query in analytics.
5. StreamPlay #40 is merged and its branch Preview passed; live Production verification remains UNKNOWN. Do not count a Preview as Production.
6. Keep DigImg Tier A blocked by owner-side Windows Runner security audit A–D. Preserve Issue #221 Relay/capacity/account gates, Issue #219 naming/CNIPA UNKNOWN, Strategy PR #27 C01/UNKNOWN gate, and all HOLD / MAINTAIN ONLY / FROZEN tiers.

### Portfolio, visuals, analytics and automation truth
- Ten experiences share research, copy, accessibility and release methods, **not a universal visual skin**. The user prefers bot.abacus.ai-like modern color/font coordination; adapt restrained violet/blue/teal accents, calm surfaces and strong contrast to each product's own identity. Main remains task-first with five groups (API, JSON, JWT, Conversion, Network), API Studio as flagship, API Debugger as one-request path, and complete `/tools` catalogue. Do not reopen a broad redesign or add a duplicate Popular grid without evidence.
- Every tool page should clarify task/outcome, accepted inputs, primary action, result/units, important limits and recovery path. Tutorials must use current UI labels and precise professional terms.
- GSC/GA4/AdSense low-sample data remains monitor-only. Technical CI/crawl/route tests are release QA, not traffic or revenue evidence.
- The live automation inventory has two enabled tasks only. API Studio Product Execution's latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler message and no deliverable. Weekday Product UX QA's latest successful run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250 on a historical checkpoint, not API Studio or all ten products. Weekly SEO Growth Review was not present in the live inventory; historical failure is recorded in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`. The two current automation prompts were updated without changing IDs, schedules, timezone or enabled state.
- Detailed exact run/result IDs and older automation history are recorded in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`; use it rather than reconstructing from task titles alone.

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
