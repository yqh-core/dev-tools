# Color Contrast Checker — browser acceptance record

Date: 2026-12-09  
Baseline Main: `f9967a57ccd7183c012b0e030373c78d59f9c9f2` (PR #465 merged)  
Branch: `test/seo-color-contrast-checker-browser-acceptance-2026-12-09-mainline`  
Status: PREPARED / NOT YET VALIDATED  
Scope: existing DigDevBox main-site route only

## Source evidence

- Route: `/color-contrast-checker/` (`src/tools/color-contrast-checker/index.ts`).
- Input support: `#rgb`, `#rrggbb`, `rgb()` and `rgba()`; the current implementation ignores the alpha channel when calculating contrast.
- WCAG thresholds in `contrast.service.ts`: AA normal 4.5:1, AA large 3:1, AAA normal 7:1 and AAA large 4.5:1.
- Verdicts compare the unrounded contrast ratio; the result display rounds to two decimal places.
- Existing service unit tests cover `#777777` / white (about 4.48:1), `#767676` / white (about 4.54:1), and a rounded-display false-pass guard.
- Current Main has no dedicated Color Contrast Checker E2E spec.

## Browser acceptance

| Workflow | Assertion |
|---|---|
| Default | Existing default colours, displayed ratio and four verdict rows |
| WCAG boundary | `#777777` vs white fails normal AA but passes large AA; `#767676` vs white passes normal AA and large AAA |
| Recovery | Invalid colour clears the verdict; valid input restores it |
| Swap | Swapping foreground/background preserves the contrast ratio |
| Copy | Copy summary produces the displayed ratio and normalized hex colours |
| Mobile | 320px viewport has no horizontal document overflow |

The spec is assigned to the existing Main Chromium Verify job and Main/API Studio ownership guard. It uses the existing workflow lane; no new job/lane is proposed.

## Scope and limits

This batch adds browser acceptance and engineering documentation only. It does not change the Vue component, calculation service, visible copy, guide, metadata, keyword map, route registry, canonical, robots, Sitemap, locale policy, analytics/consent or production configuration.

No claim about search volume, ranking, indexing, traffic or revenue is made. Exact-head CI/Verify have not yet been run for this reconciled Mainline branch. A test pass is not Production publication authorization.
