# Google Search Central guidance check — 2026-12-18

**Scope:** DigDevBox main site only. This is a source-guidance review, not a traffic, ranking, Search Console or analytics review.

## Guidance verified against Google's current documentation

### JavaScript `noindex` — December 15, 2026

Google clarified that when the original HTML contains `noindex`, Google may skip rendering the JavaScript page; the behavior is not a stable mechanism for later removing `noindex`. Pages intended to be indexed must not ship a source-level `noindex` directive in their initial HTML.

**DigDevBox disposition:** Keep all intended indexable Main routes indexable in the initial HTML. Preserve intentional noindex on app shells and legacy archives. Do not use client-side hydration to turn an initially noindex page into an indexable page.

Source: [Google Search Central documentation updates](https://developers.google.com/search/updates) (December 15, 2026); [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

### JavaScript canonicalization — December 17, 2026

Google clarified that canonicalization happens before and after rendering. The canonical URL in original HTML and rendered HTML should be the same. If that cannot be achieved, Google recommends leaving the canonical out of the original HTML rather than presenting conflicting signals.

**DigDevBox disposition:** Keep the existing SSR / prerender and hydrated tool layout on the same `canonicalUrl()` source. Retain the existing browser regression that compares the initial canonical with the post-hydration canonical. Do not add duplicate canonical tags or create an alternate URL family.

Source: [Google Search Central documentation updates](https://developers.google.com/search/updates) (December 17, 2026); [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

### Other December documentation changes assessed for relevance

- The December 11 UGC Fresh Data Program eligibility update concerns forum and Q&A platforms. DigDevBox is a developer-tool site, not a creator/forum/Q&A platform; no program/schema action is applicable.
- The December 2 consolidation of AI-features documentation into the AI optimization guide does not justify an AI-content rewrite or a new AI landing page.
- Google's existing guidance that `llms.txt` is not needed for Google Search remains a reason not to create an SEO workstream around that file.

## Engineering actions

1. Preserve source-level indexability checks for all indexable routes.
2. Keep canonical parity covered at original HTML, prerendered output and hydrated-browser levels.
3. Maintain the existing route, canonical, sitemap and locale registries; no parallel SEO system.
4. Do not bulk-edit protected S1–S12 / S1′ public copy or add pages solely in response to documentation changes.
5. Revisit only when a concrete source/build regression or a relevant Google policy/documentation change is verified.

**Result:** Current implementation direction remains aligned with the two directly relevant December clarifications. This review identifies no new route, metadata or public-copy change to make.
