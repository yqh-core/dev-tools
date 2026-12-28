# P0-E Production crawl and build-marker mismatch — 2026-12-28

**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / `https://www.digdevbox.com/`.  
**Purpose:** Record the completed P0-E code/crawl work and the separate Production deployment-identity failure without conflating their acceptance states.  
**Traffic boundary:** No Search Console, GA4, Bing performance, rankings, impressions, clicks, search volume, ad-performance or revenue data was queried.

## Release and source lineage

- Mainline base at the start of this documentation refresh: PR #666 merge `8343a0a6d4d8e7dd60e44dfdb98e586b46a0d33c` (docs-only; no deployable application files changed).
- Latest deployable application revision for this sequence: PR #650 merge `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f`.
- PR #650 exact-head CI and Verify passed; post-merge Main CI #52322905086 and Verify #52322905166 passed.
- PR #652 merged homepage visual test-wait stabilization as `3459c6b568acff439d5ed90b0e2fbc93f00ba9cd`. This is a test-only change; its exact PR validation passed. It does not itself constitute a new Production deploy or Production acceptance.
- PR #666 post-merge Main CI #52326779687 and Verify #52326779848 both passed. The docs-only classifier intentionally skipped Main application validation; this does not represent a new Production deployment or app-runtime acceptance.

## P0-E — code batch complete

PR #650 changed only the internal primary keyword for `/numeronym-generator/` to `numeronym generator`. The definition/reference intent remains served by the existing guide; no public copy, title, URL, feature, canonical, robots, Sitemap, locale or S1′ copy was changed. Issue #645 is closed for this implementation decision.

## Fresh Main-only Production crawl — SUCCESS

Workflow: [SEO production crawl audit #52322998438](https://github.com/yqh-core/dev-tools/actions/runs/52322998438). The exact deployment wait, crawl, artifact upload and downstream production SEO quality gate all completed successfully.

- Artifact: `seo-crawl-main`, ID `18063190093`, SHA-256 `ad10fe0a84fd037d9990d7d47d3848f1cdcf3dacf7cfc256d41b5f048b304218`.
- SiteOne Crawler `2.5.1.20260627`, mobile UA, single worker, 1 request/second, max 260 visits.
- 260/260 responses returned HTTP 200; no 404 or redirect rows; crawler exit code 0.
- The SEO table contains 200 HTML rows: 198 are indexable and 2 are explicitly noindex (`/api-studio/` and `/legacy/`). Every indexable row has a title, meta description and H1; the run summary also reports all indexable pages have canonical URLs.
- The single form-label warning points to the legacy noindex archive. The single no-heading notice is the intentional noindex API Studio application shell. Neither warrants a change to indexable Main pages.
- The non-clickable phone-number heuristic points to sample phone values in the Phone Parser guide. They are example data, not an actionable telephone contact; keep them as non-clickable examples.
- The duplicate-description heuristic reports the common prefix “Check a public URL from DigDevBox” for the HTTP Status Checker and its guide. The crawler's full SEO table records distinct full descriptions for `/http-status-checker/` and `/guides/http-status-checker/`; no duplicate full meta description is confirmed. Do not change the protected copy from this heuristic.
- SiteOne reports Brotli warnings for HTML, while the same run's five direct edge probes (homepage, `/tools/`, `/api-debugger/`, `/json-workspace/`, and `/guides/token-generator/`) each returned `Content-Encoding: br`. Preserve the measured discrepancy; no Cloudflare change is justified.
- The report emits broad security heuristics for wildcard ACAO and CSP `unsafe-inline`. They are repeated response-header observations, not 500 independently proven vulnerabilities. No header, CSP, CORS or hosting change is made from this aggregate result.

This is technical crawl and release-gate evidence only. It is not evidence of Google indexing, rankings, traffic or user growth.

## Separate Production Smoke failure — OPEN

Workflow: [Post-deploy SEO smoke #52322998482](https://github.com/yqh-core/dev-tools/actions/runs/52322998482), on P0-E app marker `6c43250...`. The homepage identity check accepted the expected marker, but the fail-closed cross-UA parity step failed on `/http-headers/`.

Exact job: [production-smoke #161822378697](https://github.com/yqh-core/dev-tools/actions/runs/52322998482/job/161822378697).

- Initial normal-browser response marker: `5f116302848f15eaf2b25c00e9c0f8a58203365b` (previous Main build).
- Googlebot response marker: `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f` (target build).
- Four bounded sequential probes alternated: Googlebot current, normal browser current, Googlebot old, normal browser current.
- All observed responses were HTTP 200, final URL unchanged, and body size 17,988 bytes. Captured headers included `CF-Cache-Status: DYNAMIC`, `Cache-Control: public, max-age=0, must-revalidate`, `Vary: accept-encoding`, and different `CF-Ray` values in PDX.

### Bounded source review

- `functions/_middleware.ts` only redirects the apex host and HTTP requests to the canonical HTTPS www origin; it contains no user-agent-dependent page selection.
- `public/_redirects` has explicit legacy redirects and the legacy-only fallback; it does not rewrite arbitrary tool routes to a different HTML page.
- `vite.config.ts` injects the build marker from `CF_PAGES_COMMIT_SHA` into the Vite HTML template. `scripts/build-seo.mjs` generates prerendered route files from the shared build template.
- This source review did not identify an application-level UA branch or a route-specific marker source. It does not explain the old marker response and does not identify a specific Cloudflare/Pages/cache layer.

**Root cause remains UNKNOWN.** Do not call it a cache defect, deployment propagation problem, UA bug, billing issue or CDN misconfiguration without additional evidence. Keep the gate fail-closed. No cache purge, DNS, Cloudflare, Pages, Worker, build variable, response-header, billing or production configuration change is authorized by this finding.

Issue [#622](https://github.com/yqh-core/dev-tools/issues/622) is OPEN again. The successful crawl does not cancel the smoke failure. Close the marker gate only after a new exact-Main Production Smoke shows stable marker parity and the required browser/crawl acceptance passes on the corrected release lineage.

## Homepage visual acceptance remains separate

Issue [#627](https://github.com/yqh-core/dev-tools/issues/627) remains CLOSED based on Production homepage visual run #50257338617, which executed the homepage lane and passed 8/8. PR #652 is subsequent test-wait hardening and preserves the assertions; it is not a new Production homepage acceptance.

## Google guidance checked on 2026-12-28

- [Search Central documentation updates](https://developers.google.com/search/updates): Dec 17 clarified JavaScript canonical parity; Dec 15 clarified that indexable pages should not start with `noindex` in initial HTML; Dec 7 clarified W3C Datetime and timezone formatting for Sitemap `lastmod`; Dec 2 consolidated AI feature documentation into the AI optimization guide.
- [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): ordinary SEO foundations remain relevant; prioritize helpful and original content, crawlability, semantic structure and real page experience. No AI-only markup, `llms.txt`, forced chunking or query-fanout pages are introduced.
- [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq): a Sitemap helps Google discover URLs but does not guarantee crawling or indexing. Treat forum/community answers as supplementary discussion, not overrides to Search Central documentation.
- Google’s Dec 11 UGC forum/Q&A data eligibility clarification is not applicable to a browser-based developer tools product; do not add `QAPage` markup to tool pages.

## Next sequence

1. Resolve Issue #622 with evidence; do not weaken or skip the marker gate.
2. Keep the Main-only P0-F research queue (Regex Tester / Regex Memo) on hold until the production identity loop is closed. Do not begin sibling-site SEO work.
3. Then resume one tool batch at a time using the six-video method: observed intent, current SERP and direct competitor page review, actual source/product task audit, differentiator decision, targeted implementation, regression tests, exact-SHA CI/Verify/Preview and Production acceptance.
4. Keep all user-facing tools free. Evaluate transparent affiliate partnerships and third-party lead referral only after site quality acceptance; lead capture must be separate, explicit and revocable. Never disclose or sell content pasted into free tools.
5. The owner-described WSL environment is not currently identifiable among the 18 connected `yqh-core` repositories. No runner, credential, workflow or local machine has been modified or claimed tested. Review it only after its exact repository URL / authorized repository connection is available.


## New diagnostic correction — deployment-pinned preview vs Production custom domain

The failed run already proves that the Production custom-domain route can return both the previous and current build markers in the same bounded probe set. The previous source review did not identify a UA branch, route-specific marker source, or cache evidence. It therefore remains incorrect to label the root cause as a cache or propagation defect.

A new diagnostic-only change is being prepared: read the deployment-specific preview URL from the exact successful Cloudflare Pages check summary (validated against the same live SHA and the coderkit.pages.dev host), then, only when a Production route marker mismatch occurs, request that same route from the pinned deployment preview using Googlebot and normal-browser user agents. Record status, final URL, marker, CF-Cache-Status, Cache-Control, CF-Ray and whether the preview stayed on its deployment-specific host. This distinguishes a stable deployment artifact from a Production custom-domain routing/serving discrepancy without changing the acceptance rule.

The Production marker mismatch remains fail-closed. The preview comparison is evidence only; it cannot turn a failing Production response into a pass. No cache purge, DNS, Cloudflare, Pages, Worker, build-variable or production configuration change is included. The new post-deploy smoke will run only after this diagnostic change is merged and Main Verify succeeds; no manual Smoke/Crawl rerun is being requested.
