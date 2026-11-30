## CURRENT EXECUTION SNAPSHOT — 2026-11-30, PR #319 merged

**Main SHA:** `bf4102e8657c31e87827c93c6266088a88df0b6d`. **PR #319 MERGED; Issue #318 CLOSED.**
**Production baseline remains** `8fc1ec7f643f7349a68400e1f3557dd129cef458` pending Main merge-SHA CI [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339), Verify [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370), and custom-host production smoke for the new response viewer.

### Delivered response-inspection slice
- Feature head `838e62fab0d028c5eee25f605ba0bdf945d3b278`; exact-head CI #46345561829 SUCCESS; standalone Verify #46345561821 SUCCESS, 29/29 browser tests.
- Search is case-insensitive and line-based; count shows matched/total lines and occurrences; no-match and clear states; reset on new response/request selection.
- Size is UTF-8 bytes of the entire formatted redacted response and labelled `full body`; not wire Content-Length. Search only observes data after existing authentication-sensitive redaction. Assertions continue using the actual unredacted response; search sends zero extra Relay requests.
- First-request guide updated. Desktop/mobile E2E covers 503→200 retry, search/count/no-match/clear, request switch lifecycle and Relay-attempt invariance.
- Feature Cloudflare Preview succeeded at `https://044e69ae.coderkit.pages.dev`; Preview only.

### Current release gate
- Main merge-SHA CI #46346710339 and Verify #46346710370 were IN PROGRESS at last read. Do not advance production baseline until both are green and the API Studio custom-host Production smoke is successful.
- Old handoff PR #317 is behind Main; new clean handoff branch `docs/2026-11-30-handoff-after-response-search-merge` is based on `bf4102e` and supersedes it. Merge new docs PR after latest-head CI/Verify.

### Completed — do not redo
- #315/#316 keyboard tree navigation is merged and Production-verified at `8fc1ec7`.
- Main #257 privacy/consent overlap fix and #258 task-first home walkthrough are merged. Main desktop/mobile screenshot geometry checks passed. No second broad homepage reskin.
- #305 is closed as duplicate of completed #306/#307.

### Next priorities
1. Merge-SHA CI/Verify and API Studio custom-host Production smoke for `bf4102e`.
2. API Studio #303 P2/P3: result/error comprehension, retry/recovery clarity, professional concise tutorials; do not expand features without a reproducible user task.
3. Keep #221 Relay account spend/capacity, real-IP cross-path, multi-IP/lease/rollback tests owner-gated. No account/secret/WAF mutations or load test before cost ceilings and evidence.
4. Continue next ACTIVE product one site at a time; preserve each of ten brand directions. Keep GSC/AdSense low-sample reports monitor-only.

---
## Latest verified checkpoint — 2026-11-30

- Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458`, with API Studio keyboard tree navigation #316 fully merged and custom-host production verified.
- Current API Studio P2 WIP: [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319), exact feature head `838e62fab0d028c5eee25f605ba0bdf945d3b278`.
- Scope: reuses the tested shared `searchBody`, `utf8Bytes`, and `formatBytes` helpers; searches only the formatted, already-redacted response body; shows match line count/occurrences, no-match, clear-to-restore, and complete-body UTF-8 size labelled `full body`; it does not claim wire Content-Length.
- Tests cover 503 body search followed by retry to 200 (query reset), case-insensitive matching, counts, no-match, clear/full-body restore, and the selected-request lifecycle at desktop/mobile. Switching requests clears the old response panel; switching back does not send Relay; only explicit Send triggers the next attempt.
- Previous exact-head #319 Verify failure on `2c7151e` was a test assertion defect: the test expected the request editor draft to update when a tree node is renamed. Existing product behavior intentionally keeps editor draft separate; the correct assertion checks the renamed tree node. This was corrected in head `838e62fab0d028c5eee25f605ba0bdf945d3b278`; latest CI [#46345561829](https://github.com/yqh-core/dev-tools/actions/runs/46345561829) and Verify [#46345561821](https://github.com/yqh-core/dev-tools/actions/runs/46345561821) are running. Do not merge until both latest-head runs pass.
- PR #319 is not merged or production. The Production baseline stays `8fc1ec7` until exact-head checks, merge-SHA checks and API Studio custom-host Production smoke succeed.
- Documentation PR #317 has earlier exact-head CI [#46343758908](https://github.com/yqh-core/dev-tools/actions/runs/46343758908) and Verify [#46343758887](https://github.com/yqh-core/dev-tools/actions/runs/46343758887) SUCCESS, but this live checkpoint refresh creates new runs. Merge #317 only when the current docs head checks are green.
- Historical duplicate #305 was closed as duplicate of completed #306/#307. Product Execution automation last failed generically without a deliverable; weekday UX QA covered Main ETA #250 only; Weekly SEO Growth Review was absent from live automation inventory (state unknown). No manual reruns or schedule changes were made.
- Next sequence: complete #319 → merge/Production smoke → resume API Studio result/error comprehension and concise professional tutorials → choose one other ACTIVE product at a time. Keep #221 Relay spend/capacity and abuse controls owner-gated. Preserve ten distinct brands; no unified visual template; small-sample GSC/AdSense monitor-only.

---
## Current WIP — response inspection follow-up (2026-11-30)

- PR [#319](https://github.com/yqh-core/dev-tools/pull/319) / Issue [#318](https://github.com/yqh-core/dev-tools/issues/318) remains OPEN. Latest feature branch head at this checkpoint: `2c7151e3f18b3c973aba2ecb612771e31c5956f6`.
- Final implementation semantics: the label now says `full body` because the UTF-8 size is calculated over the complete formatted, redacted response, independent of line filtering; documentation explicitly says it is not wire Content-Length.
- Regression also covers the real selection lifecycle: switching request hides/clears the prior response panel; switching back alone does not send Relay traffic; only an explicit Send creates the new response, with an empty search query. This flow is covered at desktop/mobile.
- The most recent known CI/Verify runs were triggered on older heads (`c0ffce2` or earlier) before the latest size-label and lifecycle test refinements. Re-read Actions for this exact SHA and require new exact-head CI + standalone Verify success. Do not merge based on old run results.
- #319 has not been merged and is not Production. Current Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until post-merge checks and custom-host smoke pass.

---
## Latest response-inspection test checkpoint — 2026-11-30

- Active work: [Issue #318](https://github.com/yqh-core/dev-tools/issues/318), [PR #319](https://github.com/yqh-core/dev-tools/pull/319). Latest exact feature head: `c0ffce2622d336f35b0373b0d0ff8fe35a0ad2c3`.
- The response-search feature reuses shared, unit-tested `searchBody`, `utf8Bytes` and `formatBytes`; searches the formatted post-redaction body only; displays line/occurrence counts, no-match, clear and shown-body UTF-8 size. Query resets on response and selected-request changes.
- The selection-reset E2E was aligned with the existing app lifecycle: selecting another request clears the old response panel. It asserts the old panel disappears, switching back does not trigger Relay, and the next explicit Send displays an empty search query. This avoids asserting that an obsolete response remains visible.
- Latest exact-head runs #46343330087 (CI) and #46343330079 (API Studio Verify) were QUEUED immediately after push. Previous feature-head runs #46343191336/#46343191359 were on older SHA `3f81b6d` and do not verify `c0ffce2`.
- Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until #319 merges and its merge-SHA custom-host Production smoke passes. PR #319 remains OPEN.
- PR #317's checkpoint branch must be updated against this latest feature SHA and pass its own exact-head CI/Verify before merge.

---
## Latest exact-head update — 2026-11-30, expanded request-selection regression

- Active API Studio response-inspection work remains [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319).
- The latest feature head is now `3f81b6d0388b28ee35d275969c7c0d9cb03892fa`. It adds an explicit E2E case for switching from the response-producing request to a different request and back, asserting the previous response-body search query is cleared and Relay attempt count remains unchanged.
- This closes the previously uncovered part of the acceptance: query reset is tested both on a new response (503 retry → 200) and on selected-request changes. The desktop/mobile first-request scenario runs at both widths.
- Earlier head `e4e3d14` standalone API Studio Verify [#46342683958](https://github.com/yqh-core/dev-tools/actions/runs/46342683958) SUCCESS; CI [#46342683952](https://github.com/yqh-core/dev-tools/actions/runs/46342683952) was still in progress at the last read. These do not verify the new `3f81b6d` commit. No run for the newest SHA was visible immediately after push; re-read Actions and require new exact-head CI + Verify green.
- PR #319 remains OPEN and not merged. Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until the response-inspection slice merges and passes its custom-host Production smoke.
- PR #317's own new exact-head CI/Verify are also re-triggered by this checkpoint update. Re-read its branch SHA and checks before merging the long-term memory PR.

---
## Latest execution checkpoint — 2026-11-30, response-inspection P2

**Production baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458` (PR #316 fully merged + custom-host Production smoke green).  
**Active next slice:** [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319), feature head `e4e3d14c185a51af34b91ba854a16b4260a6cb6d`.  
**Exact-head gate:** CI #46342683952 and API Studio Verify #46342683958 were in progress at last observation; lint, Relay/DO checks, unit tests and type-check passed; build/browser acceptance not terminal. Do not merge before latest-head CI/Verify both green and post-merge Production smoke.
- Reuses tested response helpers; search only formatted redacted body; line/occurrence counts; explicit no-match; clear restores full content; query resets on new response/request selection; size label refers to redacted shown-body UTF-8 bytes, not wire Content-Length.
- Desktop/mobile first-request tests exercise 503 → search → retry 200 → reset → match/no-match/clear, with zero extra Relay calls.
- Guide `product-api-studio/docs/first-request/index.html` updated.
- #305 is a verified duplicate of completed #306/#307, closed as duplicate.
- #317 documentation memory PR is open; prior-head Verify #46341875693 passed, CI #46341875659 was in progress. This checkpoint update creates fresh runs, so only new exact-head checks authorize merge.
- Automation truth unchanged: Product Execution last run failed with no deliverable; UX QA only Main ETA #250; Weekly SEO Growth Review absent from live inventory/unknown; no reruns/schedule changes.
- Next: finish #319 → merge + custom-host production verification → next API Studio response/error and concise tutorial improvements → one active non-API site at a time. #221 remains owner-gated. No repetitive small-sample SEO/GSC/AdSense analysis.

---

# DigDevBox execution control board

## Current execution snapshot — 2026-11-30 post API Studio keyboard-navigation merge

**Main SHA:** `8fc1ec7f643f7349a68400e1f3557dd129cef458` ([PR #316 MERGED](https://github.com/yqh-core/dev-tools/pull/316)); [Issue #315 CLOSED](https://github.com/yqh-core/dev-tools/issues/315).  
**Production-verified code baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`. Merge-SHA CI #46340923720 and Verify #46340923689 both SUCCESS; API Studio custom-host production smoke #46341367526 SUCCESS; Main Post-deploy SEO smoke #46341367418 SUCCESS. Baseline `67e5f1f6` is superseded.  
**Feature-head evidence:** generic CI [#46339864018](https://github.com/yqh-core/dev-tools/actions/runs/46339864018) SUCCESS; API Studio Verify [#46339863956](https://github.com/yqh-core/dev-tools/actions/runs/46339863956) SUCCESS; standalone product browser suite 29/29. Main lint, Relay/DO lint/bundle, unit tests, typecheck/build, tool-page E2E and responsive screenshot uploads passed.  
**Merge-SHA checks:** general CI [#46340923720](https://github.com/yqh-core/dev-tools/actions/runs/46340923720) and Verify [#46340923689](https://github.com/yqh-core/dev-tools/actions/runs/46340923689) SUCCESS. API Studio exact custom-host Production smoke [#46341367526](https://github.com/yqh-core/dev-tools/actions/runs/46341367526) SUCCESS, including exact Pages SHA, homepage/privacy/app release markers, Playwright production browser verification, and screenshots/traces.

### Completed product slice
- Keyboard support added to existing Collection / Folder / Request tree: managed focus, Up/Down, Home/End, Left/Right, Enter/Space, type-ahead, visible focus and ARIA hierarchy/sibling/expanded/selected metadata.
- Preserved pointer selection, row actions, drag/drop, rename, collection schema and network semantics. Selecting/navigating never sends a request.
- Nested tree, desktop/mobile, no horizontal overflow and zero Relay calls are covered by passing 29/29 API Studio standalone browser tests.
- Feature CoderKit Pages Preview passed on feature head; that Preview is not Production.
- No Relay/Cloudflare account, DO, secret, analytics, localStorage schema or site configuration was changed.

### Already completed — do not duplicate
- #257 Main consent/Privacy panel overlap fix is merged. Do not redo. Production visual QA [#46341367418](https://github.com/yqh-core/dev-tools/actions/runs/46341367418) passed 390px/1440px: document width matches viewport; consent is home-inline/relative, follows hero, both controls 44px high, and overlaps neither preview nor first featured card.
- #258 task-first homepage walkthrough is merged; preserve five task groups and full catalogue.
- Main broad visual redesign is closed; Main and API Studio remain distinct.
- #307 API Studio request-history JSON redaction, #313 custom-host Production smoke and #314 handoff baseline correction are merged milestones.
- #316 is merged; merge-SHA CI/Verify and Production verification are separate gates, not assumed success.
- [PR #317](https://github.com/yqh-core/dev-tools/pull/317) synchronizes handoff/roadmap; its own checks must pass before merge.

### Portfolio and automation guardrails
- Ten sites share a usability/release method, not a shared visual template or palette.
- Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c`: failed generic scheduler message/no deliverable. Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f`: Main ETA #250 only. Weekly SEO Growth Review absent from live inventory; current existence/state UNKNOWN. No manual runs or schedule changes.
- DigImg #41 blocked on owner-side Windows Runner security A–D. ImageForge/Draw and TTS Reader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN; StreamPlay/IP Locator selective; Forge Notes editorial support.
- Low-sample SEO/GSC/AdSense analysis monitor-only. Run crawls as technical release acceptance, not repetitive growth reporting.

### Next priorities
1. Verify merge-SHA CI/Verify and API Studio custom-host Production smoke for `8fc1ec7`; only then advance deployed code baseline.
2. API Studio #303 P2/P3: first-use reliability, response/error comprehension, recovery, task-focused professional docs and tutorial text. Keep #221 Relay spend/capacity, same-real-IP cross-path, multi-IP and lease checks as separate owner-gated operating work.
3. Main only receives reproducible task/discovery/responsive fixes; no second homepage redesign.
4. Apply the same evidence-led UX method on the next ACTIVE site only after reading its latest work and blockers.

---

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
