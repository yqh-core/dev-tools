# DigDevBox Main SEO follow-up — 2026-12-30 19:38 +08

## Scope and boundaries
- DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Other sites remain deferred until Main release, privacy/trust and content-quality gates close.
- Preserve 121 canonical routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide novelty safeguard, English-first architecture, existing route/keyword/cluster registries and S1–S12 / S1′ public-copy freeze.
- All tools and user-facing features remain free/local-first.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data accessed.
- No local WSL command, test, benchmark, browser run or probe is claimed. The GitHub connector cannot execute owner-local WSL2 Ubuntu 24.04.

## GitHub state
- PR #917 merged as `db83f9ac5afbf0752ad7efc3ba02334c76ad8351`, documentation-only. It covers the Dec 30 Google/community research and Main plan pointers.
- This follow-up corrects one freshness gap in that checkpoint: the live Google Search documentation changelog includes Dec 15 and Dec 17 JavaScript updates, so its statement that Dec 11 is the latest documentation entry is no longer current.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; docs-only merges do not establish application deployment or Production acceptance.
- #730 remains OPEN / fail-closed. Production Crawl last recorded 260/260 HTTP 200; homepage visual #627 is CLOSED at 8/8. The remaining gate is paired Googlebot/browser build-marker parity during a natural Main application deployment. Wait for that deployment; no dummy deployment, forced hosted rerun, cache purge, Cloudflare/DNS mutation or weakened assertion.
- #787 remains OPEN. Do not repeat completed 121-route / 30-route inventories. Latest bounded source follow-up at 19:31 confirms API Studio request history uses `api-studio:request-history`, a 50-entry cap and 30-day logical expiry on load; sanitization is heuristic, not comprehensive. Delete/Clear writes an empty envelope with `localStorage.setItem`, not key removal. This is distinct from Collection Run History's 25-run / 100-summary / 512 KiB limits. Both use load-time normalization, not background expiry. Browser eviction and provider/platform retention remain UNKNOWN absent authoritative evidence.
- #787's integrated source + point-of-use disclosure + clear/reset UX + EN/ZH policy + regression batch remains gated by #730 and formal S1–S12 / S1′ clearance. No protected legal copy is changed here.
- #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP or consent change.
- WSL remains owner-local WSL2 Ubuntu 24.04. No separate WSL GitHub repository or shared runner is required or verified; do not reuse DigImg's runner.

## Fresh Google Search Central guidance — checked 2026-12-30
Official changelog: https://developers.google.com/search/updates

- **Dec 17 — JavaScript canonicalization:** canonicalization happens before and after rendering. The canonical in initial HTML should match the rendered canonical. If that cannot be ensured, omit the canonical from the initial HTML rather than publishing a conflicting value.
- **Dec 15 — JavaScript and noindex:** Google clarified that JavaScript-injected `noindex` behavior is not well-defined and may change. If a page might need indexing, do not place `noindex` in the original HTML and rely on later JavaScript to reverse it.
- **Dec 9 — smaller core updates:** Google continuously updates Search algorithms, including smaller updates. This is not a deterministic ranking formula or guarantee.
- **Dec 7 — sitemap lastmod:** timestamps that include a time require W3C Datetime timezone information. Main's current sitemap builder emits `loc` and `changefreq`, not `lastmod`; no new `lastmod` implementation is indicated. Never fabricate freshness.
- **Dec 2 — AI documentation consolidation:** use the current AI optimization guide; no `llms.txt`, AI-only schema, forced chunking, query-fanout pages or parallel AEO/GEO system is required.

### Existing Main checks to preserve
1. Initial and rendered canonical values must be identical for every indexable route.
2. Do not let JavaScript reverse an initial-HTML `noindex` on a page intended to be indexable.
3. Keep important content and crawlable `<a href>` links in initial HTML / stable rendered DOM.
4. Keep sitemap URLs aligned with canonical, indexable routes; only emit `lastmod` if a truthful material-change timestamp can be derived.
5. Treat crawl, render and index as separate stages. HTTP 200, a sitemap entry and successful crawl do not prove indexing.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://developers.google.com/search/docs/essentials

## Community evidence — qualitative only
- A Dec 2026 community case about a homepage selected under an unrelated canonical ultimately resolved after a later recrawl without further changes: https://support.google.com/webmasters/thread/480463995/
- A recent discussion distinguishes whether a linking page's crawled HTML contains a real `<a href>` from ordinary crawl scheduling: https://support.google.com/webmasters/thread/481143345/
- These are volunteer/community anecdotes, not Google ranking rules or evidence about DigDevBox. The useful operational distinction is to inspect stored crawled HTML separately from a live test and verify crawlable links; do not infer a defect or request mass indexing from these examples.

## Product and commercialization direction
- Keep the 121 routes / 26 clusters; no page-count expansion.
- After release/privacy gates close, select one existing route with a source-confirmed task-completion, correctness, data-integrity, accessibility or trust gap. Improve the workflow and add source-linked regression tests.
- Differentiate through fast no-account use, accurate local/network disclosures, precise errors, safe large/nested-data handling, keyboard/mobile usability and connected workflows. Do not invent competitor metrics or user feedback.
- Authentic developer-community participation is appropriate only when it answers a relevant question with genuinely useful technical material. No fake praise, astroturfing, irrelevant link drops or undisclosed paid promotion.
- Affiliate placement requires a relevant existing page with genuine comparative value, program approval, visible disclosure and `rel="sponsored"`.
- Qualified-lead referral must be a separate optional, user-initiated, revocable consent flow with named recipient, purpose, exact fields and retention/deletion controls. Never use tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads. Partner outreach remains NOT SENT.

## Next executable order
1. Keep #730 fail-closed; capture paired before/during/after Windows-proxy and WSL2-direct marker evidence only at the next natural Main application deployment; keep Preview separate.
2. Continue only bounded #787 transitive storage semantics and authoritative owner/provider retention/deletion evidence; do not repeat inventories. Preserve formal S1–S12 / S1′ clearance before integrated source/UX/legal-copy work.
3. Keep #196 blocked until owner-side evidence exists.
4. After release/privacy/formal-copy gates close, improve one existing route using source-confirmed task evidence and exact-SHA regression tests.
5. Only then prepare contextual affiliate/qualified-lead partner applications. Do not add thin pages or transfer tool data.

## Evidence boundary
Documentation/research follow-up only. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No local WSL execution and no traffic/Search Console data access are claimed.
