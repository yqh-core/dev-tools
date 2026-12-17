# Acceptance — Unit Converter linear conversion avoids intermediate overflow (2026-12-17)

## Objective

Preserve every mathematically representable linear-unit result when a finite input is close to JavaScript's numeric limit.

## Source-confirmed defect

The linear conversion path first multiplied the input by its source-unit factor to materialize a reference-unit value, then divided by each destination factor. For a finite input of `Number.MAX_VALUE` kilometres, the multiplication by 1,000 overflows to `Infinity`. The converter consequently marks even the original kilometre value and the mathematically representable miles result as unavailable, although those results are representable. This is an avoidable intermediate-overflow defect, not a request for arbitrary-precision arithmetic.

The temperature category already uses ratio-first arithmetic and has an existing `Number.MAX_VALUE` regression. The linear categories needed the same numerical-range treatment.

## Implementation

- Convert each linear destination directly using `value * (sourceFactor / destinationFactor)`.
- Preserve the input value in its own unit through a ratio of exactly 1.
- Keep non-finite destination results unavailable; the existing UI continues to render them as an em dash rather than exposing `Infinity` or `NaN`.
- Keep all factors, unit definitions, temperature formulas, formatting, copy behavior, route and public text unchanged.

## Acceptance tests

- Service regression uses `Number.MAX_VALUE` kilometres and confirms that kilometres retain the exact input value, miles remain finite, and metres are unavailable because that destination exceeds the JavaScript number range.
- Chromium regression verifies the same three user-visible outcomes on the existing `/unit-converter/` page.
- Existing SI/IEC, customary, physical-dimension, temperature, locale and responsive tests remain in place.

## SEO and release scope

This is a correctness-only repair on the existing `/unit-converter/` route. No new URL, title, H1, description, keyword-map or cluster entry, guide, canonical, robots, Sitemap, locale URL, structured data, internal link, protected editorial copy or analytics change is included. S1–S12 and S1′ remain frozen.

## Commercial and production boundaries

All user-facing features remain free. No ad placement, AdSense review or account change, CMP/consent change, paid service, DNS, Cloudflare, Pages, Worker or Production setting change is part of this batch.

No traffic, GSC, GA4, Bing performance, rankings, ad-performance, earnings or revenue data is required or accessed. Exact PR-head CI, independent Verify and Preview remain required before integration; a passing source-level calculation is not a substitute for those gates or for Production acceptance.
