# Color Contrast Checker — browser acceptance record

Date: 2026-12-09  
Route: `/color-contrast-checker/`  
PR: [#466](https://github.com/yqh-core/dev-tools/pull/466)  
Original test head: `01bd4e2993bf30827f670a2a36c096e704d0e9e9`  
Merge commit / current Main at closeout: `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`  
Status: PASSED / MERGED

## Validation evidence

- PR exact-head CI [#48269000828](https://github.com/yqh-core/dev-tools/actions/runs/48269000828): SUCCESS.
- PR exact-head Verify [#48269000826](https://github.com/yqh-core/dev-tools/actions/runs/48269000826): SUCCESS. Main validation included SEO/example gates, typecheck/build, the selected full Chromium E2E suite, responsive screenshots and artifact validation/upload. Main/API Studio ownership correctly skipped API Studio validation for this Main-only batch.
- PR preview checks for Cloudflare Pages `apistudio` and `coderkit`: SUCCESS. These were preview checks, not a Production deployment.
- PR merged by squash on 2026-12-09 at 09:30:04 UTC as `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`.
- Post-merge Main CI [#48271361996](https://github.com/yqh-core/dev-tools/actions/runs/48271361996) and Verify [#48271361844](https://github.com/yqh-core/dev-tools/actions/runs/48271361844): SUCCESS. The changed-path classifier correctly skipped app validation lanes for the test/documentation-only merge.

## Source evidence

- Four WCAG thresholds use the raw (unrounded) contrast ratio; the UI displays a two-decimal rounded ratio.
- Existing service tests cover `#777777` / white (about 4.48:1) and `#767676` / white (about 4.54:1).
- Input support is `#rgb`, `#rrggbb`, `rgb()` and `rgba()`; current implementation ignores alpha while calculating contrast.

## Browser acceptance integrated

| Workflow | Assertion |
|---|---|
| Default | Existing default colours, displayed ratio and four verdict rows |
| WCAG boundary | `#777777` vs white fails normal AA but passes large AA; `#767676` vs white passes normal AA and large AAA |
| Recovery | Invalid colour clears the verdict; valid input restores it |
| Swap | Swapping foreground/background preserves the contrast ratio |
| Copy | Copy summary produces the displayed ratio and normalized hex colours |
| Mobile | 320px viewport has no horizontal document overflow |

## Scope and limits

PR #466 changed the browser spec, existing Main Verify selection, exact Main/API Studio ownership guard and SEO evidence only. It did not change the Vue component, calculation service, visible copy, guide, metadata, keyword map, route registry, canonical, robots, Sitemap, locale policy, analytics/consent or production configuration.

This test pass is engineering verification only; no search-volume, ranking, indexation, traffic or revenue claim is made. No Production publication or deployment was performed.
