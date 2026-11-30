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
# API Studio collection tree keyboard-navigation delivery — 2026-11-30

**Repository Main after merge:** `8fc1ec7f643f7349a68400e1f3557dd129cef458` (PR #316 merge)  
**Previous product code baseline before this WIP:** `67e5f1f6321dba8028b603005ec4d63b13f12f84`; **new Production-verified baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`  
**Merged feature PR:** [#316](https://github.com/yqh-core/dev-tools/pull/316), MERGED  
**Tracking issue:** [#315](https://github.com/yqh-core/dev-tools/issues/315), CLOSED  
**Parent API Studio roadmap:** [#303](https://github.com/yqh-core/dev-tools/issues/303)  
**Feature head at checkpoint:** `b04e2e80844897c5842b59fd7e8c5570c3ea63a8`

## 1. Why this slice was selected

The existing Collection / Folder / Request panel visually resembled an IDE tree and declared tree/treeitem roles, but treeitems were not managed focus targets and no standard tree keyboard model existed. Selection depended on pointer interaction. This is a first-class developer-workbench task-completion and accessibility defect, not decorative polish.

The change was scoped to the existing component rather than introducing a new tree package/framework or altering the persisted collection model.

## 2. Implementation

Files:
- `src/pages/ApiStudio.page.vue`
- `src/api-studio-product/site.e2e.spec.ts`

Behavior added:
- one roving Tab stop across the Collection root and visible tree nodes;
- Up/Down, Home/End, Left/Right expansion/collapse/parent/first-child behavior;
- Enter and Space activate selection without sending a request;
- type-ahead on visible node names;
- `aria-level`, `aria-posinset`, `aria-setsize`, folder `aria-expanded`, selection state and accessible labels;
- visible keyboard focus using the existing API Studio primary color token;
- focus recovery if the current node becomes hidden after a collapse;
- preserved pointer selection, row actions, rename and drag/drop.

No request payload, collection persistence format, localStorage schema, Relay, Durable Object, Cloudflare binding, secret, analytics or production setting changed. Selecting or navigating never calls Relay.

## 3. Verification evidence

### API Studio standalone Verify

Run [#46339863956](https://github.com/yqh-core/dev-tools/actions/runs/46339863956): SUCCESS on exact feature head `b04e2e8`.

Passed: example coverage gate, SEO crawler self-check, typecheck/build, independent API Studio product build, Chromium setup, browser acceptance, artifact validation and screenshot upload.

The standalone browser suite passed **29/29**, including the new tree test. It covers nested folder/request creation, accessible metadata, one roving tab stop, Up/Down/Home/End/Left/Right, collapse/expand, Enter/Space, type-ahead, pointer compatibility, 390px mobile overflow and zero Relay calls.

### Generic repository CI

Run [#46339864018](https://github.com/yqh-core/dev-tools/actions/runs/46339864018): at last read still IN_PROGRESS on the existing Main tool-page Playwright group. Lint, Relay/DO lint, no-deploy Relay bundle, unit tests, typecheck and Main build passed. No failed step was recorded. Do not merge until this exact-head run is terminal-success.

### Preview

Cloudflare CoderKit branch Preview succeeded for this head:
- Preview: `https://7e50f3d2.coderkit.pages.dev`
- Branch alias: `https://feat-api-studio-collection-t.coderkit.pages.dev`

This is Preview only. It is not API Studio custom-host Production acceptance.

## 4. Test fixture correction

The first standalone Verify attempt failed because the new test clicked the folder's inline Add Request action while it was intentionally hidden. The product reveals row actions on hover/focus. The fixture was corrected to hover the folder before invoking the button. The latest exact-head run then passed 29/29. This was a test setup issue; do not describe the earlier failed attempt as a product regression.

## 5. Current product roadmap implications

- Do not redo API Studio homepage or color design as part of this tree task.
- Keep API Studio's independent dark workbench style distinct from Main's light-first neutral/violet discovery surface.
- Keep Cookie/Consent behavior product-specific: Main #257 is already fixed; API Studio does not load analytics and should not receive a redundant analytics-consent overlay.
- Next #303 P2 slices should be picked from reproduced first-use friction, response/error comprehension, keyboard/touch parity, and data portability. Tutorial text should be short, technically precise, task-oriented and use accurate protocol/HTTP/security vocabulary. Do not claim a secure malicious-code sandbox or encrypted localStorage.
- Relay spend/capacity/cross-path/multi-IP acceptance remains a separate owner-authorized operational gate under #221; do not bundle it into UI work.

## 6. Portfolio and operating-method carry-forward

The same method applies to each of ten sites, but not one shared design template:
1. Read current Main, open PRs/issues, last deployment SHA and previous handoff before choosing a task.
2. Reconcile existing decisions and completed changes to prevent duplicate work.
3. Inspect the real task journey at desktop/mobile and compare only relevant competitor patterns.
4. Choose one user-visible, reproducible improvement with bounded scope.
5. Preserve each product's typography, palette, density and information architecture.
6. Add semantic accessibility, responsive and real-task regression coverage at implementation time.
7. Run local/CI/unit/type/build/browser checks; review fresh screenshots at target widths.
8. Merge only on exact-head green checks; then run merge-SHA and Production checks before updating deployed baseline.
9. Update issue, control board, roadmap and live handoff with exact SHA and evidence.
10. Treat SEO/GSC/AdSense small samples as monitor-only; don't replace product work with repeated low-signal dashboards.

## 7. Automation audit carry-forward

- Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c`: generic scheduler failure, no deliverable.
- Weekday Product UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f`: Main ETA Calculator #250 only; not a ten-site audit and not API Studio.
- Weekly SEO Growth Review was absent from the current live automation listing; existence/enabled state UNKNOWN; historical Nov 23 run failed with no useful output.
- No manual automation rerun, schedule change or recreation was performed.

## 8. Merge and handoff

- PR #316 merged successfully at `8fc1ec7f643f7349a68400e1f3557dd129cef458` after exact-head CI #46339864018 SUCCESS and API Studio Verify #46339863956 SUCCESS.
- Merge-SHA general CI #46340923720 and Verify #46340923689 both completed SUCCESS. API Studio custom-host Production smoke [#46341367526](https://github.com/yqh-core/dev-tools/actions/runs/46341367526) completed SUCCESS: exact Cloudflare Pages deployment check, `/`, `/docs/privacy/`, `/app/` markers, Playwright Production browser verification and screenshot/trace upload. Main post-deploy smoke #46341367418 also completed SUCCESS. The deployed baseline is now `8fc1ec7`; `67e5f1f6` is superseded.
- [PR #317](https://github.com/yqh-core/dev-tools/pull/317) records this live handoff and must pass its documentation-only CI/Verify before merge.
- Next operator: re-read merge-SHA CI/Verify, API Studio Production smoke and deployment run; then update deployed-code baseline and add a final verification entry. Do not treat feature Preview as Production or bypass terminal checks.



## 9. Main homepage production visual baseline (same merge SHA `8fc1ec7`)

Post-deploy smoke [#46341367418](https://github.com/yqh-core/dev-tools/actions/runs/46341367418) passed, including production homepage screenshot and geometry capture at 1440×900 and 390×844. Artifact: `production-homepage-visual-46341367418` (artifact ID `15341508709`). Reviewed light and dark desktop plus mobile output.

Geometry assertions:
- Desktop `documentWidth=1440`; mobile `documentWidth=390` — no horizontal overflow.
- Cookie consent is `home-inline` / `relative`, follows the hero and is not a viewport-blocking overlay.
- Accept and Reject controls are each 44px tall.
- Consent does not overlap the demo preview or first featured card at either width.
- Hero title, search, preview CTA and relevant content remain inside the viewport. First featured-card content naturally continues below the first fold.

This confirms the existing Main homepage and #257 consent fix as a current regression baseline; it does not justify another broad reskin. API Studio's custom-host Production smoke for the same merge SHA remains a separate check.


## 10. Final Production verification for API Studio merge SHA

Production smoke [#46341367526](https://github.com/yqh-core/dev-tools/actions/runs/46341367526) passed for exact merge SHA `8fc1ec7f643f7349a68400e1f3557dd129cef458`. The workflow confirmed the exact `Cloudflare Pages: apistudio` deployment check succeeded, then verified the custom host `https://apistudio.digdevbox.com/`, `/docs/privacy/`, and `/app/` release markers. The `playwright.api-studio-production.config.ts` Chromium suite passed against the custom host; production screenshots and traces were uploaded. This closes the deployment acceptance for this product slice. Main Post-deploy SEO smoke #46341367418 passed separately, including responsive homepage screenshot/geometry checks.


## Follow-up P2 — searchable response-body inspection (2026-11-30)

- Tracking [Issue #318](https://github.com/yqh-core/dev-tools/issues/318), implementation [PR #319](https://github.com/yqh-core/dev-tools/pull/319), exact feature head `e4e3d14c185a51af34b91ba854a16b4260a6cb6d`.
- Source gap: independent API Studio previously rendered the formatted response body but did not expose the shared `searchBody`, `utf8Bytes`, `formatBytes` helpers already used/tested by the legacy API Debugger.
- Implementation reuses those helpers. Search is case-insensitive and line-based; shows matched/total lines, occurrences, no-match and clear; response query resets on response/request selection; size is UTF-8 bytes of already-redacted formatted body shown.
- The search is a display-only filter over the post-redaction response. It does not mutate source response/assertions/history or send network requests. No Content-Length/wire-size claim.
- Desktop/mobile first-request Playwright coverage: 503 body search (one matching line of three), retry to 200 resets query, body 4 lines/33 B, case-insensitive one-line match, no-match, clear restores full body, Relay request count remains exactly two.
- `product-api-studio/docs/first-request/index.html` contains a concise usage note.
- Exact-head CI #46342683952 and standalone Verify #46342683958 were IN PROGRESS on `e4e3d14` at last observation; do not mark merged/production until both are terminal-success, then merge-SHA + custom-host Production smoke pass.
- Next: complete this response viewer slice; then inspect another user-observable API Studio workflow gap and add concise precise tutorials only where they support a real task. Keep the portfolio's ten distinct visual identities and current HOLD/FROZEN/security gates.


## Follow-up merge — searchable response-body inspection (2026-11-30)

- [PR #319](https://github.com/yqh-core/dev-tools/pull/319) merged as `bf4102e8657c31e87827c93c6266088a88df0b6d`; [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) closed.
- Exact feature-head CI #46345561829 SUCCESS; standalone Verify #46345561821 SUCCESS; API Studio browser suite 29/29; Cloudflare feature Preview succeeded for `838e62f` at `https://044e69ae.coderkit.pages.dev`.
- Merge-SHA Main CI #46346710339 and Verify #46346710370 were IN PROGRESS when recorded. Production verification remains pending; do not advance baseline `8fc1ec7` until the custom-host `apistudio.digdevbox.com` smoke for merge SHA `bf4102e` passes.
- The response search is display-only on the existing post-redaction response object. It does not alter assertions/request history/Relay. UTF-8 size reports the full formatted redacted body (`full body`), not the currently filtered lines or wire Content-Length.

