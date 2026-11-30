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

## LATEST PORTFOLIO RECONCILIATION — 2026-11-30 23:25 Asia/Tokyo

This section supersedes the older status snapshots below, including older Main SHAs and production-gate states.

### Current release state
- **DigDevBox Main:** Main SHA `13536d063f0f762d0539b1cbe63d59d2c0510e89`. Main CI #46445785582 and Verify #46445785482 completed SUCCESS. Exact-SHA Main Production smoke #46446667540 completed SUCCESS; the nine-target technical crawl #46446667609 and rerun #46447883707 completed SUCCESS.
- **API Studio (independent tenth product):** PR #358 merged at Main SHA `13536d0`. Its exact Production smoke #46446667611 completed SUCCESS on `apistudio.digdevbox.com`; public routes, privacy route, `/app/` noindex, workspace empty-on-open/no-auto-send and narrow 320px viewport checks passed. The PR-head browser suite was 36/36. Preview is not the Production evidence; the exact production smoke is.
- **PR #359:** current portfolio execution memory/handoff update is open on `docs/reconcile-portfolio-memory-20261130`; latest branch checks were running when the supplement was written. Merge only after latest-head CI/Verify are terminal-success.
- **Issue #356 / PR #360:** #356 remains OPEN. PR #360 `fix(ci): prove descendant Cloudflare production markers` is the current control-plane fix. It excludes the three deployment identity helper/test files from Main's deployable file boundary and adds a fail-closed two-range ancestry proof + exact Cloudflare Pages check before accepting a later live marker. Do not close #356 until latest-head checks pass, PR #360 merges, and the resulting Main post-deploy workflow completes with the docs/control-only case proven.
- The previous failed smoke #46427928664 did not reach crawler assertions: it waited for an obsolete target marker despite Production serving a successful exact Pages build. This is a release classifier/identity false negative, not evidence of a broken homepage or crawler-facing metadata.

### Ten-product investment order (unchanged)
| Product | Current posture | Next scoped action |
|---|---|---|
| DigDevBox Main | Tier A; current task-first homepage and catalogue preserved | Continue useful tool journeys, clear field/output layout and precise tutorials; no broad homepage redesign without a reproduced gap |
| API Studio | Independent flagship / tenth product | After PR #360 release gate, select one evidence-backed first-use, error recovery or response-comprehension P2 slice; do not duplicate the existing Collection Runner summary/report/re-run functionality |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; no rebase/push/dispatch until owner-side proof |
| Forge Notes | Editorial support | Original, tested task-completing guides with precise terminology and meaningful tool links |
| StreamPlay | Selective maintenance | Production-verified playback/reliability fixes only |
| IP Locator | Selective maintenance | Narrow mobile consent follow-up and precise source/accuracy explanations; never overstate geolocation |
| ImageForge / Draw | HOLD | Critical security, reliability, accessibility or data-integrity fixes only |
| DigTTSReader | HOLD | Critical reliability/accessibility/compatibility fixes only |
| Fangdai | MAINTAIN ONLY | Preserve local-market assumptions, units and financial terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility fixes only |

### Cross-product rules and evidence boundaries
- Use shared research, writing, accessibility and release methods, **not** a universal visual skin. Interpret the user's bot.abacus.ai reference as coordinated, restrained violet/blue/teal accents, calm surfaces and readable type/contrast, adapted to each product's own identity.
- Main keeps five task groups (API, JSON, JWT, Conversion, Network), API Studio as flagship, API Debugger as one-request path and the complete `/tools` catalogue. Avoid a duplicate Popular section.
- Every tool page should state task/outcome, supported input, primary action, result/units, material limits and recovery path. Guides must use current UI labels and verified steps.
- API Studio's Collection Runner already has outcome, request pass/fail/not-run totals, assertion/script counts, per-request errors, cancel/re-run/dismiss and a redacted copy/download report. Existing E2E verifies saved request + selected environment reuse after reload. Do not reimplement those surfaces. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting changes; keep unsupported `pm.*` fail-closed and the sandbox residual risk explicit.
- Two live automations remain enabled. The latest successful Weekday Product UX QA run only covered Main ETA Calculator #250 on 2026-11-27; it is not ten-site/API Studio coverage. The latest actual API Studio Product Execution run on 2026-11-29 failed generically and yielded no deliverable. Weekly SEO Growth Review is absent from the live inventory; its older run failed. Exact IDs and caveats are in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`.
- Low-sample GSC/GA4/AdSense remains monitor-only. Production crawl, CI and browser tests are technical release evidence—not traffic, indexing or revenue proof.
- Keep Issues #221 relay/account/capacity gates and #219 naming/CNIPA UNKNOWN. No account billing, WAF, Durable Object, secrets, DNS or owner-side runner policy bypass.

---

## ABSOLUTE LATEST CONTINUATION — 2026-11-30 (post-merge reconciliation)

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

## Latest ten-product state — 2026-11-30 20:30 Asia/Taipei

| Product | Current state | Next scoped action |
|---|---|---|
| DigDevBox Main | HEAD `ea207eb`; CI and Verify pass; CoderKit Pages deploy succeeded; post-deploy crawl wait still pending | Preserve task-first homepage, five categories and curated lead tools; next focus useful tool journeys and clear tutorials |
| API Studio (tenth product) | #351 Environment Manage and #353 Workspace Settings both merged; exact production smoke #46416073732 4/4 passed on `apistudio.digdevbox.com` | Continue #355 Guide 03, then API Studio P2 #303 |
| Forge Notes | Editorial support | Original, reproducible task-completing guides |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; don't bypass |
| StreamPlay | Selective maintenance; #40 44px mobile consent PR Verify pass; Pages Preview still building | Finish preview/screenshot, merge and verify live site |
| IP Locator | Selective maintenance; #29 opened for 44px consent targets | Separate small implementation after StreamPlay |
| ImageForge / Draw | HOLD; real editor settings surfaces identified | Critical problems only unless priority reset |
| DigTTSReader | HOLD; reader Settings drawer and Preferences form identified | Critical reliability/accessibility issues only unless priority reset |
| Fangdai | MAINTAIN ONLY | Preserve local assumptions and professional terminology |
| Geek Typing | FROZEN; theme/practice settings identified | Critical security/availability/compatibility only |

### Shared portfolio rules
- Main keeps API Studio as flagship, API Debugger one-request path, full `/tools` catalogue and category leads: JSON Workspace, JWT Parser, Percentage Calculator, HTTP Status Checker. Do not add duplicate Popular grids.
- Ten products share research/content/accessibility/release methods, **not** a universal brand skin.
- API Studio keeps its own neutral/violet marketing surface and dense dark-capable workbench; its new Settings panel is viewport bounded, keyboard accessible and points to its exact privacy boundary.
- StreamPlay and IP Locator keep their own consent state/storage and page-only analytics boundaries; mobile consent actions should be 44px.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl/build/browser/production checks are QA, not growth outcomes.

---
## Latest ten-product state — 2026-11-30 20:22 Asia/Tokyo

| Product | Current state | Next scoped action |
|---|---|---|
| DigDevBox Main | Main `ea207eb`; merge CI 28/28 and Verify 19/19 pass | Preserve task-led home; improve only reproduced issues |
| API Studio (tenth product) | Independent host; #351 Environment production-verified; #353 Settings/Privacy merged and Production verified 4/4; #340 closed | Current P2 code WIP #355 Guide 03 tested tutorial; then return to #303 |
| Forge Notes | Editorial support | Original, tested task guides |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; no bypass |
| StreamPlay | Selective maintenance | Reproduced playback/device/reliability fixes |
| IP Locator | Selective maintenance | Reproduced issues; preserve precision/provenance |
| ImageForge / Draw | HOLD | Critical security/availability only |
| DigTTSReader | HOLD | Critical reliability only |
| Fangdai | MAINTAIN ONLY | Preserve local assumptions and professional terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

### Shared quality and visual rules
- Ten products share research, UX writing, accessibility and release acceptance, not one forced brand skin.
- bot.abacus.ai is the preferred modern color/font coordination reference: restrained violet/blue/teal accents, calm surfaces and readable contrast. Adapt per product.
- Main keeps its task-first hero, five groups, API Studio flagship, API Debugger one-request path, search and full `/tools`.
- API Studio retains its independent marketing/workbench identity; Settings groups Appearance and Data & privacy without request side effects.
- Tool copy covers task, accepted input, action, output, material limits and recovery. Tutorials use current UI labels and accurate protocol terms.
- Low-sample analytics is monitor-only; technical tests are release QA.

---
---
---
---
---

---

## Latest ten-product state — 2026-11-30

| Product | Evidence-backed state | Next scoped action |
|---|---|---|
| DigDevBox Main | `2793762` exact Production smoke success #46389184783; homepage/SEO technical gates and screenshots pass; #338 closed | PR #350 completes 4-width privacy settings acceptance |
| API Studio | #347 Copy body/headers merged; 35/35 CI/Verify pass; Production pending exact product deploy | PR #351 44px Environment Manage + panel ARIA and mobile tree layout, then custom-host smoke |
| Forge Notes | Editorial support | Original, tested task-completing guides |
| StreamPlay / IP Locator | Selective | Reproduced user problem only |
| DigImg | Tier A, owner-side gate | Windows Runner security A–D; do not bypass |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless reset |
| Fangdai | MAINTAIN ONLY | Local-market assumptions and terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

### Current cross-cutting release items
- PR #342 `7c2c55b` merged: API Studio app shell remains `noindex,follow`, no sitemap/canonical/hreflang; archive URL redirect audit scoped to current indexed pages.
- PR #349 `2793762` merged: post-deploy smoke checks out the classifier-selected deployable SHA.
- PR #350 open: Main privacy dialog 320/360/390/1440 acceptance, exact Verify green, CI active.
- PR #351 open: API Studio environment Manage 44px, visible keyboard focus and stable ARIA panel link. Current mobile envbar uses 3px vertical padding to preserve tree/sidebar bounds.
- API Studio #347 exact Production proof still awaited; the #279 API Studio smoke was skipped because no API product source changed in that particular Main commit. #351 source merge must produce fresh exact host smoke.
- Issue #340 stays open until #350 + #351 + exact API Studio Production smoke all pass.

## Delivery reconciliation — 2026-11-30

| Product | Current state | Next action |
|---|---|---|
| DigDevBox Main | H1 / homepage verified in Production at `ebba379`; Issue #338 closed. Main app shell/index boundary update `7c2c55b` is in post-deploy smoke #46388535376. | Finish exact smoke; PR #350 extends privacy settings test coverage across 320/360/390/1440. |
| API Studio | PR #347 response Copy body/headers merged `117eb`; exact Verify 35/35 and CI passed. Production smoke #46387500136 still pending exact deployment. | PR #351 makes Environment Manage entry 44px and improves accessible state/focus; test 4 viewports. |
| Forge Notes | Editorial support | Continue original, tested task-completing guides. |
| StreamPlay / IP Locator | Selective maintenance | Only scoped changes from reproduced user problems. |
| DigImg | Tier A but gated | Keep owner-side Windows Runner security A–D gate; no bypass. |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless priorities reset. |
| Fangdai | MAINTAIN ONLY | Preserve localized financial assumptions and terminology. |
| Geek Typing | FROZEN | Critical security/availability/compatibility only. |

## Main release / privacy work
- PR #346 `ebba379`: locale persistence, deploy input classifier and real polling delay; exact Main Production smoke passed and #338 closed.
- PR #342 `7c2c55b`: client app shell `noindex,follow`, sitemap exclusion and archive redirect check scope; Main post-deploy smoke active.
- PR #349 `2793762`: production smoke checks out the latest deployable ancestor selected by classifier, not a docs-only trigger commit.
- PR #350 open, Main privacy prompt/dialog tests 320/360/390/1440; Verify passed, CI pending E2E.

## API Studio work
- PR #347 merged `117eb`, Copy body / Copy headers, full-source copy despite search filter, clipboard failure feedback, no additional Relay requests, responsive keyboard/touch tests. Exact standalone host Production smoke was still in progress at handoff.
- PR #351 open, Manage action from 28px to 44px, focus ring and ARIA linkage, four-width environment-manager E2E; current exact CI/Verify in progress.

## Live delivery reconciliation — 2026-11-30

| Product | Current verified state | Active next step |
|---|---|---|
| DigDevBox Main | Main source HEAD `97fa9bb`; task-first H1 is in source; Issue #332 closed, but exact Production proof remains open in #338 | Finish PR #346 polling/locale/classifier, verify exact Main release, then #340 consent/settings polish |
| API Studio | Independent product at `apistudio.digdevbox.com`; Issue #331 mobile empty-state fix closed; last recorded custom-host smoke #46350825292 passed 4/4 | PR #347 Copy body/Copy headers is open at `d6ae834`; CI/Verify pending at handoff; Production proof must follow merge |
| Forge Notes | Editorial support | Publish original, tested task-completing guides; avoid thin-content production |
| StreamPlay / IP Locator | Selective maintenance/growth | Only scoped changes from reproduced user problems |
| DigImg | Tier A but gated | No PR #41 rebase/push until owner-side Windows Runner security A–D is proven |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless priorities are explicitly reset |
| Fangdai | MAINTAIN ONLY | Preserve Chinese-market financial assumptions and terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

## API Studio response workflow — new WIP

- Issue/PR #347 adds contextual Copy body and Copy headers, including complete source semantics independent of search filtering, clipboard failure feedback, 44px controls, keyboard activation and responsive tests.
- Exact branch head: `d6ae834912f125fe0128812429a9b4af63852bcc`; Verify run #46384972933 and CI run #46384972936 were in progress at the time of this matrix update.
- The change must not add Relay calls, auto-send/retry, response persistence, collection/history mutation or changes to auth redaction. Do not mark delivered until exact-head checks and post-merge custom-host Production smoke pass.

# DigDevBox ten-product UX improvement matrix

**Updated:** 2026-11-30  
**Source of truth:** this matrix and the [product UX/content method](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md).  
**Purpose:** make the portfolio sequence explicit so future sessions continue the right work without reopening completed redesigns or reactivating HOLD/FROZEN products.

There are nine core portfolio sites plus API Studio as an independent tenth product. The portfolio shares a quality method, not a shared brand template.

## 1. Portfolio investment order and UX focus

| Product / experience | Investment posture | Visual and interaction direction | Highest-value UX/content focus | Current boundary |
|---|---|---|---|---|
| **DigImg** | Tier A · first reliability WIP | Image-first, preview-led, precision-focused; show original/result, format, quality and size clearly | Optimization quality, target-size behavior, batch flow, format/metadata transparency, progress and export clarity | PR #41 remains blocked until owner-side Windows Runner security A–D is verified. No rebase/push/dispatch against the persistent runner before that. |
| **DigDevBox Main** | Tier A · second portfolio priority | Light-first neutral/violet; task-first discovery; restrained technical visual language | Homepage first fold, featured-task clarity, search/category discovery, tool-card hierarchy, input/output layouts, consent/settings fit, concise tool help | Broad homepage redesign is closed. Preserve five groups and complete `/tools` catalogue; implement only evidence-backed improvements. |
| **API Studio — by DigDevBox** | Independent tenth product · flagship | Own marketing direction with light neutral/violet and a dark-capable professional workbench; docked/collapsible collection tree and contextual task panes | First-use workflow, request/response readability, collection tree, environment/auth clarity, settings, docs, error recovery and honest privacy boundaries | Live at `https://apistudio.digdevbox.com`. Separate Pages/Relay gates. #221 account/cost/operating-envelope evidence remains owner-gated; Main `coderkit` remains local Relay mode. |
| **StreamPlay** | Selective maintenance / growth | Media-first player, clear transport controls and focused diagnostics | Playback first-use, supported-source messaging, error recovery, playlist and media metadata | Only scoped improvements grounded in an actual playback or reliability task. |
| **IP Locator** | Selective maintenance / growth | Data/report surface; source attribution and precision hierarchy | Explain IP/network provenance, IPv4/IPv6/CIDR results, DNS/WHOIS boundaries and approximation | Never imply location precision or source authority beyond what is measured. |
| **Forge Notes** | Supporting editorial asset | Reading-first editorial layout; calm typography, strong code blocks, useful diagrams and article navigation | Original technical tutorials tied to real tools; tested commands, edge cases, source links, updated dates and task-completing internal links | No thin-content volume or keyword stuffing. Preserve its own editorial identity. |
| **ImageForge / Draw** | HOLD | Canvas/image-first; preserve editor focus and creative space | Critical security, availability, compatibility or data-integrity fixes only | No cosmetic redesign or feature expansion until posture changes. |
| **DigTTSReader** | HOLD | Long-form reading desk; typography, speech controls and reading progress | Critical reliability, accessibility, compatibility and reading-session continuity | No redesign or feature expansion without a critical issue or explicit reprioritization. |
| **Fangdai** | MAINTAIN ONLY | Chinese-market calculator; trust, precise units and legible financial assumptions | Calculation correctness, clear assumptions, Chinese financial terminology and result explanations | Preserve its Chinese mortgage model; do not relabel as a US mortgage calculator. |
| **Geek Typing** | FROZEN | Focused practice/game loop; fast feedback and readable performance metrics | Critical security, availability or compatibility only | No redesign or feature expansion. |

The nine-site investment matrix remains DigImg → DigDevBox Main → Forge Notes support → selective StreamPlay/IP Locator → Fangdai maintenance → HOLD/FROZEN boundaries. API Studio has its own independent product track and does not silently reorder that matrix.

## 2. DigDevBox Main homepage and featured-tool decision

The current `src/pages/Home.page.vue` has five first-level groups:

1. **API:** API Studio is the primary route; API Debugger remains the quick one-request route.
2. **JSON:** JSON Workspace leads; formatter, diff, YAML/CSV and CSV-to-JSON remain nearby.
3. **JWT:** JWT Parser leads; Base64 support is nearby.
4. **Conversion:** Percentage Calculator leads; ETA, URL, Base64, date and unit tools remain accessible.
5. **Network:** HTTP Status Checker leads; headers, IPv4 subnet and WHOIS tasks remain nearby.

The homepage also contains three actual browser-local demo tasks: JSON, JWT and Regex. The JWT example must continue to say **signature not verified**. The complete `/tools` catalogue and search/category discovery must remain available.

Do not:
- add a duplicate Popular/Trending grid without trustworthy evidence;
- claim “most used”, conversion uplift, user counts or rankings without measurements;
- place a long generic feature paragraph above the primary task;
- show sample output as if a live request or production operation occurred;
- apply API Studio's separate workbench theme to Main.

Next Main review should walk the live 1440px and mobile first fold, then follow one featured task to completion. Any new code change must cite a reproduced issue or a measured usability gap.

## 3. API Studio: competitor-informed product priorities

**Product promise:** a useful no-account browser workflow to create/import a request, send it deliberately, inspect the response, assert behavior, save/reuse collections and move data safely.

Current capabilities already include request editing/sending, response inspection/search, collections/folders, environments, auth, assertions/scripts, collection runs, history, Postman/OpenAPI import, conflict-aware local OpenAPI refresh, backup/restore and five guides. The homepage walkthrough is sample-only and non-sending.

Prioritize:
1. first-request comprehension and clean empty/ready states;
2. request editor / response viewer scanability and pane sizing;
3. collection-tree context actions, keyboard behavior and mobile navigation;
4. environment/auth/secret labels and collision explanations;
5. readable settings, preferences and privacy/consent surfaces;
6. concise guides with accurate protocol terminology, examples and limits;
7. task-based usability evidence before broader protocols or team features.

Benchmark:
- Postman: clear request/response structure and broad lifecycle reference, not parity target.
- Hoppscotch: preserve personal no-account value; understand its current distinction between personal and shared workspace.
- Bruno: value-preserving OpenAPI sync, sensitive-field marking, context menus and collection tree details.
- Apidog: understand the actual breadth required for team lifecycle before claiming team-platform parity.

Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before script/API work. Defer unsupported protocol and collaboration breadth until demand, relay semantics, security boundaries and operating cost are known.

## 4. Site-by-site execution queue

| Sequence | Work | Entry condition | Acceptance evidence |
|---|---|---|---|
| 0 | Main legacy mixed-content remediation PR #324 | Active WIP | Archive-wide no-HTTP-polyfill test, CI/Verify, route/noindex confirmation |
| 1 | Main homepage and featured-task UX review | #324 closed or no shared-code overlap | Current screenshots, one real task walkthrough, named issue and exact acceptance |
| 2 | Main tool-page copy/layout slice | Reproduced high-friction task in a featured tool | Before/after desktop/mobile, copy audit, keyboard/form states, unit/E2E |
| 3 | API Studio workbench/settings/guides review | Main WIP clear; current product SHA checked | One task journey, 320/360/390/1440 as appropriate, real workspace behavior, browser acceptance |
| 4 | Forge Notes editorial improvement | One useful product task has a technical explanation gap | Tested article, source references, meaningful tool link, readability/editing review |
| 5 | DigImg Tier A | Owner confirms Windows Runner security A–D closed | Safe runner/branch baseline and existing PR #41 revalidated before code |
| 6 | StreamPlay and IP Locator | Concrete user-task/reliability evidence | Separate product-specific screenshots and regression tests |
| 7 | HOLD / MAINTAIN ONLY / FROZEN products | Critical issue or explicit portfolio reprioritization | Narrow critical fix; no general redesign |

## 5. Shared page-level copy template

Every core tool page should make these items clear without a long preamble:

- **Title:** name the task precisely.
- **Outcome:** one sentence describing what the user receives.
- **Input:** visible label, accepted format, unit or constraint.
- **Action:** one clear primary verb.
- **Result:** show output, status, units and next action.
- **Options:** explain only material parameters; disclose advanced settings progressively.
- **Example:** use realistic input and truthful output.
- **Limits:** describe unsupported formats, approximations, privacy or security boundaries.
- **Help:** provide a concise task-led guide where the workflow warrants it.

Every sentence should answer one user question. Preserve professional terms such as HTTP status, CIDR prefix, JWT signature, OpenAPI schema, response body, bitrate, sample rate and mortgage principal where relevant; explain unfamiliar terms in context rather than replacing them with imprecise wording.

## 6. Governance and evidence

- Keep low-sample GSC/GA4/AdSense monitor-only; use meaningful data accumulation windows or material incidents as triggers.
- Treat the production technical crawl as release QA, not an organic-growth result.
- Keep each site visually distinct. Share checklists, research method, quality gates and proven components only where they fit.
- Keep one active product-code WIP at a time.
- Maintain exact source SHA, CI/Verify result, Preview-vs-Production distinction, screenshots, tested viewport, unresolved limitation and next owner action.
- Do not re-open accepted changes unless new evidence demonstrates a regression or real user need.

See [DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) for the full design, content, interaction and release method.
