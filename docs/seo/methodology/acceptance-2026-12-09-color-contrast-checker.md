# Color Contrast Checker — browser acceptance record

Date: 2026-12-09  
Prepared against HMAC branch head: `e5b801acf572163133307feed10019399585226a`  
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

The spec is assigned to the existing Main Chromium Verify job and Main/API Studio ownership guard; no new workflow lane is proposed.

## Scope and limits

This branch adds E2E acceptance and documentation only. It does not change the Vue component, calculation service, visible copy, guide, metadata, keyword map, route registry, canonical, robots, Sitemap, locale policy, analytics/consent or production configuration.

No claim about search volume, ranking, indexing, traffic or revenue is made. A test pass is not Production publication authorization.
