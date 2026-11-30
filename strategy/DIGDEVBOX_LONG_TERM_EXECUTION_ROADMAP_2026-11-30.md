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
