# Acceptance — Percentage Calculator batch finite-result guard (2026-12-15)

## Objective

Prevent the existing `/percentage-calculator/` batch workflow from presenting or exporting non-finite arithmetic outputs as successful results when both supplied input columns are finite numbers.

## Source-confirmed defect

`runPercentageBatch` validates each input cell with `Number.isFinite(Number(value))`, but the seven calculation branches did not validate arithmetic outputs. Finite JavaScript numbers can still overflow during multiplication, division, subtraction or intermediate absolute-value calculations. The row could then be counted as successful and expose `Infinity` or `NaN` in its formula, result, CSV or TSV export.

Reproducible finite-input examples include:

| Batch mode | Input A | Input B | Failure path |
|---|---:|---:|---|
| Percent of | `1e308` | `1e308` | Product overflows |
| Part to whole | `1e308` | `1e-308` | Quotient overflows |
| Percentage change | `1e308` | `-1e308` | Difference overflows |
| Adjustment | `1e308` | `1000` | Increase/decrease arithmetic overflows |
| Reverse | `1e308` | `-99` | Reverse-increase divisor yields an out-of-range result |
| Percentage difference | `1.7e308` | `-1.7e308` | Intermediate sum/difference produces `Infinity` / `NaN` |
| Percentage points | `-1e308` | `1e308` | Difference overflows |

## Implementation

- Add a shared postcondition to the batch runner that recognizes non-finite numeric output tokens in either the generated formula or result.
- Convert the affected row to an explicit row-level error and clear the formula/result fields so CSV/TSV and row-copy actions cannot emit `Infinity` or `NaN` as a successful calculation.
- Add an English and Simplified Chinese error string and map the message through the existing localization mechanism.

## Acceptance tests

- Unit test all seven modes with finite inputs that produce non-finite arithmetic outputs; each must return the same row-level error with empty formula and result.
- Main Chromium acceptance verifies an overflowing batch row displays the English error and does not expose `Infinity` / `NaN`.
- Chinese Chromium acceptance verifies the same result-range error is localized in Simplified Chinese.
- Existing calculations, zero-denominator errors, valid batch exports, history and task modes must remain unchanged.

## SEO and release scope

This is a correctness fix to an existing P1 route. No URL, route inventory, page title, H1, description, keyword map, canonical, robots, Sitemap, guide, protected public editorial copy, analytics, advertising, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting changes. The new message is a functional validation error, not an SEO title/snippet rewrite.

No traffic, GSC, GA4 event, Bing performance, ranking, ad-performance or revenue data is used. CI/Preview success is not Production deployment or crawl evidence.

## Commercial boundary

All features remain free. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites/ads.txt, Site details, Policy Center and certified CMP evidence. No review request, ad placement, Auto ads or consent change is part of this fix.