# API Studio release record — collection tree and searchable response body

## Final production state — 2026-11-30

- **Main / Production-verified SHA:** `bf4102e8657c31e87827c93c6266088a88df0b6d`.
- API Studio Collection tree keyboard navigation PR #316 / Issue #315 is merged and Production verified.
- Searchable response-body PR #319 / Issue #318 is merged and Production verified.
- Main CI [#46346710339](https://github.com/yqh-core/dev-tools/actions/runs/46346710339), Verify [#46346710370](https://github.com/yqh-core/dev-tools/actions/runs/46346710370), API Studio custom-host Production smoke [#46347176944](https://github.com/yqh-core/dev-tools/actions/runs/46347176944), Main post-deploy/visual [#46347176933](https://github.com/yqh-core/dev-tools/actions/runs/46347176933), and nine-site aggregate crawl gate [#46347487817](https://github.com/yqh-core/dev-tools/actions/runs/46347487817) all SUCCESS.
- API Studio Production smoke confirmed exact `Cloudflare Pages: apistudio` deployment for `bf4102e`, release markers on `/`, `/docs/privacy/`, `/app/`, and production browser suite 4/4. Artifact [#15344751501](https://github.com/yqh-core/dev-tools/actions/runs/46347176944/artifacts/15344751501).
- API Studio standalone Verify on feature head `838e62f` was 29/29 browser tests; Main targeted tool-page E2E also passed in the merge-SHA CI.
- Durable long-term handoff is in PR #320 based on current Main; stale #317 closed as superseded. PR #320 Verify #46347046379 passed; CI #46347046364 was still in its existing E2E stage at this refresh.

---
## Historical implementation details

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

