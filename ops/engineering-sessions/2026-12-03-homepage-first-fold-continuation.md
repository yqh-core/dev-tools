# Homepage first-fold continuation — 2026-12-03

## Measured friction

This is a bounded mobile UX correction, not a wholesale homepage redesign. Preserve task-first search, API Studio flagship CTA, API Debugger quick path, five task groups, full `/tools` directory, and genuine JSON/JWT/Regex service-backed examples.

Production Playwright artifact #47039135519 measured:

| Viewport | Hero height | Demo panel | Demo CTA bottom | First featured card |
|---|---:|---:|---:|---:|
| 320×740 | 841px | y=577–944 | 931px | y=1419 |
| 360×800 | 737px | y=528–840 | 827px | y=1283 |
| 390×844 | 712px | y=520–815 | 802px | y=1238 |

The mobile first screen is occupied by the complete demo panel. It is clipped at 320px, its CTA is clipped at 360px, and at 390px it pushes all five task cards far below the fold.

## Candidate

Branch: `feat/homepage-mobile-first-fold-disclosure`

- Keep the desktop preview and its eyebrow presentation unchanged.
- On 320–600px, show a 44px native disclosure summary and collapse the full workbench by default.
- Support keyboard/touch expansion and preserve open state across tab/run/copy updates and viewport changes.
- Preserve service-backed samples, Run/Copy, routes and JWT `NOT VERIFIED` warning.

Files: `src/pages/Home.page.vue`, `src/pages/home-task-discovery.e2e.spec.ts`, `src/pages/homepage-visual-baseline.e2e.spec.ts`.

Acceptance: 320×740 and 360×800 summary visible/collapsed/no overflow; 390×844 Enter expansion and all three demo paths with 44px controls; 1440×900 desktop preview remains expanded. Visual artifacts include open/closed state.

No Production acceptance until fresh exact-head CI, Verify, both required Pages lanes and post-merge Production browser checks pass.

## Design translation

Use progressive disclosure from mature developer tools to reduce first-screen complexity while retaining a truthful working example as product proof. Transfer workflow principles, not another company's skin. Keep each product's palette, typography, density and art direction distinct.

## Delivery and follow-on

One cohesive candidate, one exact-head CI/Verify/Preview set, retain independent API Studio validation for shared code. Do not increase Actions concurrency or replace the serialized release gate without evidence; issue #400's Cloudflare event path remains unproven.

After acceptance: audit five homepage tasks; select the next Main tool by a reproduced task gap; reconcile Forge Notes #36/#37 against live Main and recover old empty-step Actions in one consolidated branch; then selective StreamPlay/IP Locator. DigImg remains owner-gated by Windows Runner proof A–D; Fangdai MAINTAIN-ONLY, ImageForge/Draw and DigTTSReader HOLD, Geek Typing FROZEN.

## Scheduled work attribution

Product Execution run `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was a source/competitor audit, not code implementation. UX QA run `093bb19b-b5d8-8332-b2f7-e6c5401c8459` reviewed the then-failing auth candidate, not all ten products. Both schedules were left unchanged; verify current IDs before attributing future results.


## 2026-12-03 exact-head failure and remediation

PR #413 prior head `ee7550a444907c85bc4448abcdb7308201700cf8`: CI SUCCESS; Verify Main validation FAILED with 199 passed / 2 failed; API Studio validation and both Pages previews SUCCESS.

Root causes from exact Actions log:
- At 390×844 the summary's bottom was y=856.09, 12.09px below the viewport.
- The light/dark palette test expected an internal preview CTA to remain visible while its parent disclosure was correctly collapsed.

The corrected candidate shares the existing eyebrow class, trims only compact-mobile hero spacing by 14px and explicitly expands the work surface in the palette test. The first-fold test still requires a closed summary inside the viewport; task-flow E2E still opens it by keyboard Enter and runs/copies JSON, JWT and Regex outputs.

A small CI optimization is included in this remediation batch: classify exactly `Home.page.vue` and the two Main homepage E2E specs as Main-only, with regression tests proving `ApiStudio.page.vue`, unknown pages and shared paths remain fail-closed. The previous candidate's extra API Studio validation passed but was unrelated; the new exact-head run must prove the lane is safely skipped.

Do not reuse any successful check from the failed old SHA. Require new CI, Verify Main E2E and both Pages previews before merge, then check Production identity and visual behavior.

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


## 2026-12-03 post-merge release outcome

Main PR #413 was merged as `d9cd888112f4bf551db7ca42918b5d4bbdc7eda1`. Tested candidate `cfca5812aa8ebc232c64b3d85bbe8a61f9b61db4` passed CI #47090546613 and Verify #47090546563; CoderKit Preview succeeded. Because the merge tree exactly matched the accepted candidate tree, Main push CI #47102351719 and Verify #47102351798 safely reused exact-head checks.

Production validation is complete:
- Post-deploy Production Smoke #47102430047: SUCCESS.
- Production homepage visual job: SUCCESS; homepage responsive baseline 8/8 and HTTP Status Checker mocked journeys 5/5; Unit Converter EN/ZH interactions at 320–1440px; homepage captures 320/360/390/1440.
- SEO production crawl #47102430152: SUCCESS — 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors.
- API Studio production smoke was skipped because the exact diff did not touch API Studio. No API Studio behavior changed.

Next homepage work is a separate five-destination audit (API, JSON, JWT, Conversion, Network), not another hero redesign. API Studio's next product gap is Postman Environment file portability after issue #303's source audit.
