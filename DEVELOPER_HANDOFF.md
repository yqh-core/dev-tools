## AUTHORITATIVE LIVE HANDOFF — 2026-11-30 after API Studio response-inspection merge

- **Main SHA:** `bf4102e8657c31e87827c93c6266088a88df0b6d`. API Studio searchable response-body inspection is merged in [PR #319](https://github.com/yqh-core/dev-tools/pull/319); [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) is CLOSED.
- **Production-verified code baseline remains:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`. Do not advance it yet: merge-SHA Main CI [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339) and Verify [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370) were still IN PROGRESS at this checkpoint; the API Studio custom-host Production smoke has not yet been observed for `bf4102e`.
- **Exact feature-head evidence:** PR #319 head `838e62fab0d028c5eee25f605ba0bdf945d3b278`; generic CI [#46345561829](https://github.com/yqh-core/dev-tools/actions/runs/46345561829) SUCCESS; standalone API Studio Verify [#46345561821](https://github.com/yqh-core/dev-tools/actions/runs/46345561821) SUCCESS with **29/29 browser tests**. Main targeted tool-page E2E, build, lint, unit, type and Relay/DO checks all passed.
- **Feature Preview:** Cloudflare CoderKit branch Preview deployed for exact feature head `838e62f` at `https://044e69ae.coderkit.pages.dev` (branch alias `https://feat-api-studio-response-bod.coderkit.pages.dev`). Preview is not Production.
- **Shipped response viewer:** independent API Studio reuses tested shared `searchBody`, `utf8Bytes`, `formatBytes`; case-insensitive line search; match lines / total lines / occurrences; no-match; clear restores full formatted content; body size labelled `full body` means complete formatted, post-redaction UTF-8 bytes (not wire Content-Length); search resets on new response and request selection. It operates only on the redacted object after `redactAuthSensitiveText`; assertions still use the actual response. Filtering does not mutate response/history/assertions or send a request.
- **E2E coverage:** first-request desktop/mobile path tests 503 response search, retry 200 and query reset, 33 B full-body label, matching/no-match/clear, switch to another request and back, reset after explicit Send, and unchanged Relay-attempt count during search/navigation. The prior test-only failure on `2c7151e` was fixed: rename assertions now target the collection tree node rather than the intentionally separate editor draft.
- **Next merge-SHA gates:** wait for #46346710339 and #46346710370 terminal success; then verify post-deploy Production smoke for `apistudio.digdevbox.com` and only then advance Production baseline. Do not mark Production based on feature Preview.
- **Long-term handoff:** this clean-branch PR supersedes [old PR #317](https://github.com/yqh-core/dev-tools/pull/317), whose base fell behind after #319 merged. New docs branch is `docs/2026-11-30-handoff-after-response-search-merge` based on current Main `bf4102e`; once its latest exact-head CI/Verify pass, merge it and close #317 as superseded.
- **Prior delivered API Studio feature:** Collection / Folder / Request keyboard navigation #315 / PR #316 merged at `8fc1ec7` and custom-host Production verified; this remains the last Production-verified baseline until #319 merge-SHA smoke passes.
- **Main homepage baseline:** #257 privacy/consent layout fix and #258 task-first homepage are already merged; 390px/1440px production visual geometry checks passed. No broad homepage redesign is open.
- **Automation audit:** Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically without deliverable; Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA #250 only; Weekly SEO Growth Review was absent from live automation inventory (state unknown). No manual reruns or schedule changes. Low-sample GSC/AdSense remains monitor-only.
- **Portfolio rules:** ten products share one evidence-led UX/release method, not one shared template. DigImg #41 remains blocked on owner-side Windows Runner security; ImageForge/Draw/TTS Reader HOLD; Fangdai maintenance-only; Geek Typing frozen; StreamPlay/IP Locator selective; Forge Notes editorial.
- **Next sequence:** (1) verify merge SHA `bf4102e` CI/Verify and API Studio production smoke; (2) continue API Studio #303 P2/P3 around response/error comprehension, reliability and concise technical tutorials; keep #221 Relay capacity/lease/cross-isolate/multi-IP checks separately owner-gated; (3) select one other ACTIVE site for a scoped product-quality task; (4) update the handoff after each exact-head/production result. Do not restart low-value SEO dashboards.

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
## Latest live continuation — 2026-11-30  (supersedes older WIP status below)

- **Main / Production baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`. API Studio tree keyboard navigation #316 is merged and custom-host Production verified: CI #46340923720, Verify #46340923689, API Studio Production smoke #46341367526, Main Post-deploy smoke #46341367418 all SUCCESS.
- **Next active P2 work:** Issue [#318](https://github.com/yqh-core/dev-tools/issues/318), PR [#319](https://github.com/yqh-core/dev-tools/pull/319), branch `feat/api-studio-response-body-search-20261130`, exact feature head `e4e3d14c185a51af34b91ba854a16b4260a6cb6d`. Title: searchable response-body inspection.
- **#319 scope:** reuses tested shared `searchBody`, `utf8Bytes`, `formatBytes` helpers from `src/tools/api-debugger/response.ts`; adds case-insensitive line search, matched/total line count, occurrence count, no-match state, clearing to restore full body, response-size label explicitly meaning UTF-8 bytes of the already-redacted body shown in the UI, and query reset on a new response or selected request. It does not claim wire `Content-Length`.
- **#319 safety:** all search/size calculations operate on response body after existing redaction; view-only filtering does not mutate request/response/assertion/history or Relay payload and must not send any request. No Relay/DO, Cloudflare, secrets, analytics, collection schema or global theme changes.
- **#319 tests/docs:** extends existing first-request desktop/mobile E2E. Tests cover 503 body search then reset after retry to 200, case-insensitive match, count, no-match and clearing, full body restore, and exact Relay-attempt count. First-request guide explains the feature using precise technical language. Error fixture formats to 3 lines (1 matching / 3 total); successful two-field body formats to 4 lines and 33 UTF-8 bytes (33 B shown).
- **#319 exact-head checks:** CI [#46342683952](https://github.com/yqh-core/dev-tools/actions/runs/46342683952) and API Studio Verify [#46342683958](https://github.com/yqh-core/dev-tools/actions/runs/46342683958) were IN PROGRESS at last observation on exact head `e4e3d14`. Lint, Relay/DO lint and no-deploy bundle, unit tests, and type-check had passed in CI; main build was in progress. Standalone Verify passed example coverage and SEO script self-check; typecheck/build was in progress before Chromium/product browser test. Do not merge or call Production until both latest-head runs are terminal-success and then merge-SHA Production smoke passes.
- **Long-term memory PR:** [#317](https://github.com/yqh-core/dev-tools/pull/317), branch `docs/2026-11-30-execution-checkpoint-refresh`; the last checks on the previous docs head were CI #46341875659 IN PROGRESS and Verify #46341875693 SUCCESS. This checkpoint refresh triggers new exact-head checks; merge only after those new checks pass.
- **Backlog cleanup:** #305 was verified duplicate of completed #306 / PR #307 and closed as duplicate. It is not open product work.
- **Automation audit:** Product Execution last run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically without a deliverable; Weekday UX QA last run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA #250 only; Weekly SEO Growth Review was absent from live inventory (existence/state UNKNOWN). No manual reruns or schedule changes. Low-sample GSC/AdSense remains monitor-only.
- **Next sequence:** finish #319 exact-head CI + Verify → merge only on green → verify post-merge checks + `apistudio.digdevbox.com` Production smoke → update Main/Production SHA and this handoff → continue #303 P2 around response/error comprehension and concise technical tutorials. Keep #221 Relay spend/capacity, cross-path real-IP, bounded multi-IP and lease/rollback work owner-gated. After API Studio, select one other ACTIVE site for a scoped task; preserve distinct brand directions across all ten sites.

---

# LIVE DEVELOPER HANDOFF — 2026-11-30 (authoritative current checkpoint)

- **Current repository Main SHA:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`; API Studio keyboard-navigation [PR #316 MERGED](https://github.com/yqh-core/dev-tools/pull/316). [Issue #315 CLOSED](https://github.com/yqh-core/dev-tools/issues/315). Feature was merged from exact head `b04e2e80844897c5842b59fd7e8c5570c3ea63a8`.
- **Deployed product-code baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458` is now Production-verified. Merge-SHA general CI [#46340923720](https://github.com/yqh-core/dev-tools/actions/runs/46340923720) and Verify [#46340923689](https://github.com/yqh-core/dev-tools/actions/runs/46340923689) both SUCCESS; API Studio custom-host Production smoke [#46341367526](https://github.com/yqh-core/dev-tools/actions/runs/46341367526) SUCCESS; Main Post-deploy SEO smoke [#46341367418](https://github.com/yqh-core/dev-tools/actions/runs/46341367418) SUCCESS. The previous production code baseline `67e5f1f6` is superseded.
- **Feature-head evidence:** generic CI [#46339864018](https://github.com/yqh-core/dev-tools/actions/runs/46339864018) SUCCESS; standalone API Studio Verify [#46339863956](https://github.com/yqh-core/dev-tools/actions/runs/46339863956) SUCCESS. API Studio browser suite: 29/29 including the new collection-tree case. Main repo lint, Relay/DO lint and no-deploy bundle, unit tests, typecheck, build, existing tool-page E2E and responsive screenshot uploads all passed.
- **Post-merge evidence:** merge-SHA general CI [#46340923720](https://github.com/yqh-core/dev-tools/actions/runs/46340923720) and Verify [#46340923689](https://github.com/yqh-core/dev-tools/actions/runs/46340923689) SUCCESS. API Studio custom-host Production smoke [#46341367526](https://github.com/yqh-core/dev-tools/actions/runs/46341367526) SUCCESS: exact Pages deployment check passed, custom homepage, `/docs/privacy/`, `/app/` release markers passed, Playwright browser production verification passed, and screenshots/traces uploaded.
- **Preview only:** CoderKit feature branch Preview succeeded on feature head `b04e2e8` at `https://7e50f3d2.coderkit.pages.dev`; branch alias `https://feat-api-studio-collection-t.coderkit.pages.dev`. These are Preview URLs, not a claim of new Production.
- **Long-term memory PR:** [PR #317](https://github.com/yqh-core/dev-tools/pull/317) updates this handoff, execution board, 90-day roadmap and dated implementation log. It must pass its own CI/Verify before merge; after #316 merge, refresh its base/snapshot if needed.
- **API Studio keyboard change:** existing Collection / Folder / Request tree only; one roving tab stop, Up/Down, Home/End, Left/Right, Enter/Space, type-ahead, ARIA hierarchy/sibling metadata and visible focus. No collection storage, outbound request, Relay, Worker, secret or analytics change. Navigation/selection sends no request. Tests cover pointer compatibility, nested folders, 390px mobile overflow and zero Relay calls.
- **Main Cookie / privacy panel:** already fixed and merged in #257; non-blocking first-visit panel, Accept/Reject equal prominence, analytics default-denied and re-openable Privacy settings. API Studio intentionally has no redundant analytics-consent overlay because it does not load GA/third-party analytics. Main production visual run [#46341367418](https://github.com/yqh-core/dev-tools/actions/runs/46341367418) passed 390px and 1440px live screenshots: document width exactly matched each viewport, consent stayed in normal flow after the hero, 44px Accept/Reject controls, and no overlap with preview or first featured card. Dark/light screenshot artifacts are available; this is a technical visual QA snapshot, not a new redesign.
- **Main homepage:** broad redesign closed. Keep five task groups and complete catalogue; API Studio is the independent tenth product; API Debugger remains quick one-off. Preserve task-first demo and no duplicate Popular grid.
- **Portfolio rules:** ten distinct brands/art directions; do not converge on one template. DigImg #41 blocked on owner-side Windows Runner security A–D; ImageForge/Draw and DigTTSReader HOLD; Fangdai maintenance-only; Geek Typing frozen; StreamPlay/IP Locator selective; Forge Notes editorial support.
- **Automation audit:** Product Execution ID `6b07931a698c8191a5a948c912d627ba` latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generic/no deliverable. Weekday UX QA ID `6b07931b2678819186ee54e818945c69` latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA #250 only. Weekly SEO Growth Review absent from live inventory; existence/state UNKNOWN; historical Nov 23 run failed without useful output. No manual reruns or schedule changes.
- **Next execution order:** (1) verify merge-SHA CI/Verify and API Studio custom-host Production smoke for `8fc1ec7`; (2) continue #303 P2/P3 workflow reliability, response/error comprehension, precise docs and task-led tutorials; keep #221 Relay spend/capacity and deployed acceptance owner-gated; (3) apply the evidence-led UX method to one other ACTIVE portfolio site at a time; (4) update this handoff after each merge/automation outcome. Low-sample GSC/AdSense is monitor-only; release crawls are technical gates, not growth reporting.
- **Competitor translation:** learn task-first storytelling from Abacus Bot, compact navigation/keyboard conventions from GitHub, workbench hierarchy/focus patterns from JetBrains. Borrow patterns only when they improve a task; do not copy brand assets or impose one palette across sites.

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
