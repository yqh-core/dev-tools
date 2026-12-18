# Google Search Central guidance check — 2026-12-18

**Scope:** DigDevBox main site only. This is a source-guidance review, not a traffic, ranking, Search Console or analytics review.

## Guidance verified against Google's current documentation

> Date correction recorded 2026-12-18: the JavaScript canonicalization and JavaScript `noindex` clarification entries are dated December 17 and December 15 **2025** in Google's update log, not 2026. The Sitemap `lastmod` update is December 7 **2026**. The technical recommendations remain valid; only the two publication-year labels were wrong.

### JavaScript `noindex` — December 15, 2025

Google clarified that when the original HTML contains `noindex`, Google may skip rendering the JavaScript page; the behavior is not a stable mechanism for later removing `noindex`. Pages intended to be indexed must not ship a source-level `noindex` directive in their initial HTML.

**DigDevBox disposition:** Keep all intended indexable Main routes indexable in the initial HTML. Preserve intentional noindex on app shells and legacy archives. Do not use client-side hydration to turn an initially noindex page into an indexable page.

Source: [Google Search Central documentation updates](https://developers.google.com/search/updates) (December 15, 2025); [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

### JavaScript canonicalization — December 17, 2025

Google clarified that canonicalization happens before and after rendering. The canonical URL in original HTML and rendered HTML should be the same. If that cannot be achieved, Google recommends leaving the canonical out of the original HTML rather than presenting conflicting signals.

**DigDevBox disposition:** Keep the existing SSR / prerender and hydrated tool layout on the same `canonicalUrl()` source. Retain the existing browser regression that compares the initial canonical with the post-hydration canonical. Do not add duplicate canonical tags or create an alternate URL family.

Source: [Google Search Central documentation updates](https://developers.google.com/search/updates) (December 17, 2025); [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

### Sitemap `lastmod` accuracy — December 7, 2026

Google clarified that sitemap `<lastmod>` must use W3C Datetime. If a time is included, include a timezone offset; otherwise the value is treated as invalid. More importantly, `<lastmod>` should reflect a significant page update, such as a change to main content, structured data or links — not a copyright-year or unrelated cosmetic edit.

**DigDevBox disposition:** Source inspection of `scripts/build-seo.mjs` on Main `9f46e24` shows `buildSitemap()` currently emits `<loc>` and `<changefreq>` only; it does **not** emit `<lastmod>`. This is a safe omission because the build has no verified per-page significant-content modification timestamp. Do not add the current build date or a deployment timestamp as a proxy. Google also ignores `<changefreq>` and `<priority>`; the existing weekly/monthly values are not a crawl schedule or ranking signal, so removing them is not urgent. Add `<lastmod>` only if a reliable per-URL significant content update source can be generated and checked end-to-end. Preserve absolute canonical URLs and do not claim that a Sitemap submission guarantees crawling or indexing.

Source: [Google Search Central documentation updates](https://developers.google.com/search/updates) (December 7, 2026); [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

### Other December documentation changes assessed for relevance

- The December 11 UGC Fresh Data Program eligibility update concerns forum and Q&A platforms. DigDevBox is a developer-tool site, not a creator/forum/Q&A platform; no program/schema action is applicable.
- The December 9 explicit-video-file crawl update concerns sites hosting significant explicit video content; no DigDevBox tool-route action is applicable.
- The December 2 consolidation of AI-features documentation into the AI optimization guide does not justify an AI-content rewrite or a new AI landing page.
- Google's existing guidance that `llms.txt` is not needed for Google Search remains a reason not to create an SEO workstream around that file.

## Engineering actions

1. Preserve source-level indexability checks for all indexable routes.
2. Keep canonical parity covered at original HTML, prerendered output and hydrated-browser levels.
3. Maintain the existing route, canonical, sitemap and locale registries; no parallel SEO system.
4. Do not bulk-edit protected S1–S12 / S1′ public copy or add pages solely in response to documentation changes.
5. Revisit only when a concrete source/build regression or a relevant Google policy/documentation change is verified.

**Result:** The directly relevant December guidance remains canonical parity (Dec 17, 2025), source-level `noindex` handling (Dec 15, 2025), and accurate sitemap `<lastmod>` (Dec 7, 2026). These support existing architecture and release gates; no new route, bulk metadata rewrite or public-copy change is indicated.


## Structured-data eligibility recheck — 2026-12-18

Checked current Main `scripts/build-seo.mjs` at `e29347322690e61011455b7fa41f6c5a0e41ea6b` (implementation blob `f9e27a6f028290c6ec3cdfc2e3cb73a2592637dc`):

- Tool pages emit `SoftwareApplication` and `BreadcrumbList` JSON-LD in initial HTML. The application object truthfully declares a free offer (`price: 0 USD`), existing application category, browser requirement and canonical URL. It does not emit `aggregateRating` or `review`.
- Google's Software App rich-result requirements include `name`, `offers.price`, and either `aggregateRating` or `review`. A free app may declare price 0, but without real, visible, verifiable user review / rating data DigDevBox is **not eligible for that Google rich result**. Do not fabricate rating values, review bodies, authors, counts or aggregates. Keep truthful application description markup if useful to parsers; do not claim Google rich-result eligibility.
- The generator emits `FAQPage` only where matching FAQ items are also visible in page content; the static FAQ page similarly uses source-of-truth questions. Google retired FAQ rich results from Search on May 7, 2026 and removed the feature documentation on June 17, 2026. Keep visible FAQs where they answer real tasks; do not build FAQ content or invest in markup solely for a rich result Google no longer shows. No urgent markup churn is justified solely by feature retirement.
- BreadcrumbList remains grounded in existing route hierarchy and internal navigation; do not add fictitious category URLs.

Sources: [Google Software App structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app); [Google structured data general policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies); [Google documentation updates](https://developers.google.com/search/updates) (FAQ rich-result retirement / documentation removal).

## AI-search documentation disposition

Google consolidated its AI-features documentation into the AI features / AI optimization guide on December 2, 2026. That does not establish a need for an AI landing page, “AI-powered” marketing claim, mass AI-generated content, or a new structured-data type. The correct Main-site response remains source-grounded task utility, clear tool boundaries, accurate examples and ordinary crawl/index/canonical quality. Google continues to state that `llms.txt` is not needed for Google Search; no standalone SEO task is opened for it.

No structured-data, visible FAQ, metadata or route change is included by this documentation review.