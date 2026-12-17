# Acceptance — Percentage Calculator stable arithmetic (2026-12-17)

## Objective

Preserve mathematically representable percentage results when finite inputs are near JavaScript Number limits or are subnormal, without changing the tool's seven modes, route, ordinary-range output, copy/export, local history or user-facing claims.

## Source-confirmed defects

The previous expressions could overflow or underflow before the final operation:

- Percent-of divided the percentage by 100 before multiplying by the whole. For a tiny percentage and a large finite whole, that division could underflow to zero even when the result was representable.
- Part-to-whole multiplied by 100 after dividing the part by the whole; the early ratio could underflow, losing a non-zero result.
- Percentage change formed `current - previous` first. Opposite large finite values can overflow during subtraction although the final percentage change is only -200%.
- Symmetric percentage difference formed both the absolute difference and the average magnitude directly. Opposite large values can produce `Infinity / Infinity` although the mathematical result is 200%; very small subnormal values can also make the average underflow to zero.
- Batch adjustment multiplied `value * percentage` to create a shared delta before dividing by 100. That intermediate can overflow although each directly calculated increase/decrease result remains representable. The primary UI already calculated each final value directly; batch results therefore had inconsistent range behavior.

## Implementation

- Add one shared arithmetic module for the existing primary UI and batch converter.
- Preserve the existing percent-of operation order whenever its intermediate fraction is non-zero; use a scale-first equivalent only when division by 100 underflows.
- Preserve the primary UI's existing (100 × part) ÷ whole order when the numerator stays finite and non-zero; preserve the batch converter's (part ÷ whole) × 100 order when its ratio stays non-zero. Both use an equivalent scaled fallback only when their own intermediate underflows or overflows.
- Preserve the direct percentage-change formula for ordinary inputs and use a ratio fallback only when the subtraction overflows.
- Preserve the direct symmetric-difference formula for ordinary inputs and normalize both operands by their maximum magnitude when the direct numerator/denominator is non-finite or underflows.
- Keep the primary UI's original direct final-value formula unchanged. In batch mode, preserve its established shared-delta result for ordinary finite products and fall back to direct final-value formulas only when the delta multiplication overflows.
- Keep genuine non-finite final results rejected by the current batch row error handling and blank primary result states.

## Acceptance tests

- Utility tests cover ordinary values, subnormal percent-of and part-to-whole, opposite extreme percentage change, symmetric difference at positive/negative numeric limits, subnormal symmetric difference and large adjustment outputs.
- Batch tests cover the same stable results and retain error cases where the final result is genuinely outside the supported range.
- Chromium regression covers primary percentage-change and symmetric-difference results plus matching batch rows for extreme finite inputs.
- Existing seven-mode, batch CSV/TSV, local history, sequential percentage, English/Chinese and existing SEO metadata tests remain unchanged.

## SEO and release scope

Existing `/percentage-calculator/` route only. No new URL, tool route, guide, keyword-map/cluster entry, title, H1, description, FAQ, canonical, robots, Sitemap, locale URL, structured data, internal-link or public-copy change. S1–S12 and S1′ remain frozen.

## Commercial and production boundaries

All user-facing features remain free. No ad placement, AdSense review/account change, CMP/consent, analytics, paid service, DNS, Cloudflare, Pages, Worker or Production setting change.

No traffic, GSC, GA4, Bing performance, ranking, ad-performance, earnings or revenue data is required or accessed. Exact PR-head CI, independent Verify and Preview remain required before integration; post-merge Production smoke/crawl are recorded separately.
