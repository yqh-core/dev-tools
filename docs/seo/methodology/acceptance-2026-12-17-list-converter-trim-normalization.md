# Acceptance — List Converter whitespace normalization (2026-12-17)

## Source-confirmed behavior gap

The existing `/list-converter/` route supports optional trimming, duplicate removal, reverse and ascending/descending sort. In the existing model, duplicate removal and sorting ran before optional trimming. This meant visually identical values such as `" alpha"` and `"alpha"` could survive as duplicates, and leading whitespace could alter alphabetical order even when the user had enabled Trim list items.

## Implementation

- Apply the existing optional trim operation immediately after splitting the input into lines.
- Remove empty results, then perform duplicate removal, reverse and sorting on the normalized values.
- Preserve current behavior when trimming is disabled; whitespace remains part of each value in that mode.
- Preserve existing output wrapping, separators, line-break behavior, case conversion, reverse/sort exclusivity and browser-local preference storage.

## Regression acceptance

- Unit: whitespace variants collapse to one entry when Trim and Remove duplicates are both enabled.
- Unit: alphabetical sort compares trimmed values.
- Unit: whitespace-bearing values remain distinct when trimming is disabled.
- Existing unit cases preserve empty-input and wrapper behavior.
- Existing Main Chromium E2E suite: mixed-whitespace duplicates are covered by the current deduplication task; a new browser case checks ascending sort with leading whitespace.
- Existing responsive 320px test and screenshot remain in the same selected E2E spec.

## SEO and release boundary

Existing canonical route only: `/list-converter/`. No route, title, H1, description, keyword-map entry, guide, FAQ, canonical, robots, Sitemap, locale, internal-link graph or protected public copy changes. S1–S12 and S1′ remain frozen. No new URL or content page is created.

## Commercial and privacy boundary

All features remain free. No ads, AdSense, Auto ads, CMP, consent, analytics, account, remote storage or payment changes. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed. No DNS, Cloudflare, Pages, Worker or Production setting changed.

## Validation

Use the existing exact-head CI and independent Main Verify workflows. The existing List Converter Chromium spec is already included in the Main Verify selection; no new workflow, runner, Playwright project or CI lane is introduced. Production deployment and post-deploy smoke/crawl remain separate release evidence.
