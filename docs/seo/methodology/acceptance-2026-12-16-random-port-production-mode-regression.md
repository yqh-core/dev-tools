# Random Port Generator production-mode asset regression — 2026-12-16

**Related incident:** [Issue #590](https://github.com/yqh-core/dev-tools/issues/590)  
**Scope:** existing route /random-port-generator/ only  
**Implementation branch:** seo/random-port-prod-build-acceptance-2026-12-16

## Why this slice exists

The 2026-12-15 SiteOne Production crawl found a JavaScript 404 attributed to /random-port-generator/. Its original artifact did not contain the page's full HTML source or the served main bundle mapping. The exact-tree GitHub Verify artifact also showed a different asset graph from Production, so a crawler-only pass was not enough to exercise the real route-level import in a browser.

Source inspection confirms:
- src/router.ts builds tool routes from the shared tools registry.
- src/tools/random-port-generator/index.ts registers the UI with a lazy import('./random-port-generator.vue').
- src/entry-server.ts and scripts/build-seo.mjs intentionally render the shared ToolSeoPage SEO skeleton instead of loading the real browser-only tool component during Node prerender. Thus static HTML/crawl success does not validate the route chunk or the interactive task.

## Changes in this acceptance slice

1. Main Verify sets VITE_VERCEL_ENV=production for its Main validation job. Without this application-specific variable, src/config.ts defaults app.env to development; src/router.ts then includes development-only demo routes. This makes the Verify build's intended route registry explicit. It does not read or modify the real Pages environment variable.
2. Add src/tools/random-port-generator/random-port-generator.e2e.spec.ts to the existing Main Chromium suite.
3. The browser regression checks:
   - first-party hashed JS/CSS asset responses under /assets/ have no non-2xx response on this route;
   - the generated port is an integer in the supported 1024–65535 range;
   - Refresh continues to produce a valid port;
   - Copy writes the exact displayed value to the clipboard;
   - the 320px regression sets the viewport before navigation, scrolls the app's internal layout container to the actual tool, and asserts the generated value plus Copy and Refresh bounding boxes all fit inside the 320×844 viewport;
   - the retained screenshot is captured only after those viewport-bound assertions, so the evidence includes the real control surface rather than only the page's top section.
4. Upload the 320px screenshot as a retained Verify artifact.
5. Extend scripts/workflow-validation-ownership.check.mjs so future workflow edits cannot silently remove this route spec, its production-mode setting or screenshot artifact.

## Evidence labels and limitations

- **VERIFIED source:** the real UI is a route-level dynamic import and the SEO prerender uses a skeleton.
- **TO_VERIFY:** the exact Cloudflare Pages Production build environment, published asset manifest and served main-JS dynamic-import mapping remain unavailable through the repository connection.
- **NOT FIXED BY THIS PR:** this branch does not change production JavaScript, asset publication, caching, the service worker, DNS or Cloudflare settings. It does not purge assets or deploy.
- A successful Verify result will prove only that this exact-source, explicit-production-mode GitHub build loads its local route assets and completes the tested interactions. It is not proof that the current Production origin serves the same asset graph.
- The actual production acceptance remains Issue #590: the referenced bundle must return HTTP 200; no deployed HTML/JS mapping may reference a missing asset; Generate/Refresh/Copy must work in a fresh browser profile; exact deployed Main SHA and a fresh Production crawl must pass.

## Validation / merge gates

- Exact-head CI and independent Verify must reach terminal SUCCESS.
- Confirm the new browser test ran on the exact PR head and inspect the retained screenshot/artifact.
- Confirm the Pages preview check is scoped and green; Preview is not Production.
- Merge only after the repository's exact-head checks and mergeability rules are satisfied.
- Keep Issue #590 open until its Production acceptance criteria are independently met.

## Unchanged scope

No route, keyword map, title, H1, description, public page copy, guide, canonical, robots, sitemap, locale, internal-link graph, analytics, consent, ad/CMP, CSP/CORS, cache header, PWA/service-worker strategy, Cloudflare, Pages, Worker, DNS or Production setting changed. No traffic, GSC, GA4 event, Bing performance, rankings, ad-performance or revenue data accessed.
