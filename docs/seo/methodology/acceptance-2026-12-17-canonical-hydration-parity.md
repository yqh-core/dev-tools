# Acceptance — canonical URL consistency after JavaScript hydration (2026-12-17)

## Google guidance

Google's December 17, 2026 JavaScript SEO update clarifies that canonicalization happens before and after rendering. The canonical URL in the initial HTML should match the rendered HTML. When the canonical cannot be supplied in the original HTML, Google advises leaving it out there rather than emitting a different URL that JavaScript later changes.

Official references:
- https://developers.google.com/search/updates (December 17, 2026)
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

## Source audit

Current Main uses the same canonical URL normalizer on both render paths:
- `src/seo/use-page-seo.ts` calls `canonicalUrl(path)` and registers the value through `useHead`.
- `src/entry-server.ts` renders the page and collects the head with `renderHeadToString`.
- `scripts/build-seo.mjs` places those SSR head tags in the original HTML, requires exactly one canonical element, and verifies it self-references the route's registered canonical URL.
- `src/layouts/tool.layout.vue` derives the hydrated tool-page canonical from the normalized current route with the same `canonicalUrl(toolPath.value)` helper.

No implementation defect was identified. The remaining gap was a direct browser regression that compares the initial HTML canonical with the canonical after the actual tool UI has hydrated.

## Regression

The existing `src/pages/static-html-discovery.e2e.spec.ts` adds one Chromium case for `/json-workspace/`:
1. Fetch the server response without running JavaScript and require exactly one canonical pointing to `https://www.digdevbox.com/json-workspace/`.
2. Navigate the browser to the route and wait for the real tool UI to replace the source-only SEO skeleton.
3. Require exactly one canonical after hydration and assert that its href equals the original response's href.

The test is registered through the repository's existing Main Verify Chromium suite; no workflow-selection changes are required.

## Scope and release

- Test and acceptance documentation only. No application runtime, route, title, H1, description, public copy, canonical policy, robots, locale, Sitemap or internal-link graph changes.
- No new URLs or page-content additions. S1–S12 and S1′ remain frozen.
- All DigDevBox features remain free/local-first.
- Exact-head CI, independent Main Verify and applicable Preview checks are required before merge. Production smoke/crawl are separate release evidence and must not be inferred from this test.

