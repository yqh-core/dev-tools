# DigDevBox Main SEO continuation — 2026-12-30 19:38 +08

## Scope and evidence boundary
- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Other sites remain sequenced after Main release, privacy/trust and content-quality gates.
- Preserve 121 canonical routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide novelty safeguard, English-first architecture, existing route/keyword/cluster registries and S1–S12 / S1′ public-copy freeze.
- All tools and user-facing features remain free/local-first.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.
- No local WSL command, test, benchmark, browser run or probe is claimed. GitHub connector cannot execute owner-local WSL2 Ubuntu 24.04.

## GitHub status reconciled
- Latest Main documentation checkpoint PR #915 merged as `e082aeb058ea1ec5f9a61437b403c5aff522d331`; this is documentation-only.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; documentation merges do not imply product deployment or Production acceptance.
- PR #914 is CLOSED / unmerged and superseded by the merged continuation PR #915. Do not treat its earlier open-state note as current.
- #730 remains OPEN / fail-closed. Production Crawl last recorded 260/260 HTTP 200; homepage visual #627 is CLOSED at 8/8. The remaining gate is paired Googlebot/browser build-marker parity during a natural application deployment. Wait for that deployment; no dummy deployment, forced hosted rerun, cache purge, Cloudflare/DNS mutation or weakened assertion.
- #787 remains OPEN. Do not repeat the completed 121-route / 30-route inventories. Latest bounded source follow-up (19:31 +08) confirms API Studio request history uses `api-studio:request-history`, a 50-entry cap and 30-day logical expiry on load; sanitization is heuristic, not comprehensive. Delete/Clear writes an empty envelope with `localStorage.setItem`, not key removal. This is distinct from Collection Run History's 25-run / 100-summary / 512 KiB limits. Both use load-time normalization, not background expiry. Browser eviction and provider/platform retention remain UNKNOWN absent authoritative evidence.
- #787's integrated source + point-of-use disclosure + clear/reset UX + EN/ZH policy + regression batch remains gated by #730 and formal S1–S12 / S1′ clearance. No protected legal copy is changed in this checkpoint.
- #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP or consent change.
- WSL remains owner-local WSL2 Ubuntu 24.04. No separate WSL GitHub repository or shared runner is required or verified; do not reuse DigImg's runner.

## Fresh Google Search Central guidance checked — 2026-12-30
Official changelog: https://developers.google.com/search/updates
- Dec 17, 2026: JavaScript canonicalization guidance now explicitly stresses that canonicalization occurs before and after rendering. The initial HTML canonical should match the rendered canonical; if that cannot be guaranteed, omit the canonical from initial HTML rather than publishing a conflicting value.
- Dec 15, 2026: Google's JavaScript guidance clarifies that JavaScript-injected `noindex` behavior is not well-defined and may change. If a page may need indexing, do not put `noindex` in the original HTML and expect later JavaScript to reverse it.
- Dec 9, 2026: core updates documentation clarifies that Google continuously makes smaller ranking updates; meaningful content improvements need not wait for a major core update. This is not a ranking guarantee.
- Dec 7, 2026: sitemap `lastmod` needs timezone-aware W3C Datetime when a time is specified. Main's current sitemap builder emits `loc` and `changefreq`, not `lastmod`; therefore no `lastmod` change is indicated. Never fabricate timestamps.
- Dec 2, 2026: AI-feature documentation was consolidated into the AI optimization guide. Continue foundational SEO; no `llms.txt`, AI-only schema, forced chunking, query-fanout pages or parallel AEO/GEO system is required.

Applicable existing implementation checks (no new parallel framework):
1. Keep initial and rendered canonical signals identical for every indexable route.
2. Ensure no indexable route has an initial-HTML `noindex` that later JS tries to undo.
3. Keep important page content and crawlable `<a href>` links available in initial HTML / stable rendered DOM.
4. Keep sitemap entries aligned to canonical, indexable URLs; only add `lastmod` if the generator can derive a truthful material-change timestamp.
5. Preserve crawl → render → index as distinct stages; HTTP 200, a sitemap entry and successful crawl are not proof of indexing.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://developers.google.com/search/docs/essentials

## Search Central Community / qualitative signal
- Dec 2026 community discussion on a homepage selected under an unrelated canonical: https://support.google.com/webmasters/thread/480463995/
  - The reported case ultimately resolved after a later recrawl without further changes. This is anecdotal, not a guarantee or ranking rule.
  - Useful diagnostic distinction: compare the last crawled HTML/canonical with the live test; a passing live test alone does not establish what the prior crawl stored.
- Recent discussion on crawlable links and discovered URLs: https://support.google.com/webmasters/thread/481143345/
  - The useful check is whether the linking page's crawled/rendered HTML contains a real `<a href>`; if it does, distinguish link discovery from ordinary crawl scheduling.
- Community posts are volunteer/anecdotal. Do not infer a DigDevBox defect or trigger mass indexing requests from them.

## SEO and product direction
- No route expansion. The current 121 routes / 26 clusters remain the controlled inventory.
- After release/privacy gates close, choose one existing route with source-confirmed task-completion, correctness, data-integrity, accessibility or trust friction; fix the workflow and add source-linked regression tests.
- Differentiate through fast no-account use, accurate local/network disclosures, precise errors, safe handling of large/nested data, keyboard/mobile usability, and connected workflows. These are product hypotheses to validate against source and task fixtures, not invented competitor statistics.
- Authentic developer-community participation may build reputation when it answers a relevant question with a genuinely useful technical explanation. No fake praise, astroturfing, irrelevant link drops or undisclosed paid promotion.

## Commercialization boundary
- All tools remain free/local-first. Publisher ads remain blocked pending owner-side AdSense/CMP evidence.
- Affiliate placement requires an existing page with genuine comparative/editorial value, program approval, visible disclosure and `rel="sponsored"`.
- Qualified-lead referral is a separate optional, user-initiated, revocable consent flow with named recipient, purpose, exact fields and retention/deletion controls.
- Never use tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads. Partner outreach remains NOT SENT.

## Next executable order
1. Keep #730 fail-closed; collect before/during/after Windows-proxy and WSL2-direct marker evidence only at the next natural Main application deployment; keep Preview separate.
2. Continue only bounded #787 transitive storage semantics and authoritative owner/provider retention/deletion evidence; do not repeat inventories. Preserve formal S1–S12 / S1′ clearance before integrated source/UX/legal-copy work.
3. Keep #196 blocked until owner-side evidence exists.
4. After release/privacy/formal-copy gates close, improve one existing route using source-confirmed task evidence and exact-SHA regression tests.
5. Only then prepare contextual affiliate/qualified-lead partner applications. Do not add thin pages or transfer tool data.

## Change boundary
This checkpoint records research and GitHub issue evidence only. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No local WSL execution and no traffic/Search Console data access are claimed.
