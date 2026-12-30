# Main SEO continuation — 2026-12-31 00:20 +08

## Scope and repository baseline

- Scope: DigDevBox Main only, `yqh-core/dev-tools`. Do not start SEO execution for DigImg, Blueprint Atlas or other sites while the Main gate in Issue #730 remains open.
- Repository Main HEAD at start of this continuation: `311e606d38d1f93793bb5184374ff009b0f9f16f` (PR #940, documentation-only). Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; the current docs branch does not change application code.
- Preserve 121 canonical routes / 26 keyword clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, the 30% guide-novelty safeguard, English-first single-URL architecture and S1–S12 / S1′ public-copy freeze.
- Re-read `docs/seo/PROFILE.md`, `docs/seo/CONSTRAINTS.md`, `docs/seo/skill/SKILL.md`, the six-video methodology and the current Main BATCH-PLAN. The six-video method remains the governing workflow; the Skill's evidence, scope, anti-doorway and exact-head rules remain binding.
- GitHub repository inventory confirms no standalone WSL repository. WSL is owner-local Ubuntu 24.04. The GitHub connector cannot execute the local shell; no local validation is claimed here.
- No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data was accessed.

## Fresh Google Search Central review — 2026-12-31

1. **December 2026 documentation updates:** the current official changelog lists Dec 11 UGC Fresh Data Program eligibility clarifications for forum/Q&A platforms; Dec 9 explicit-video crawl guidance; Dec 7 sitemap guidance carried forward from older posts (including W3C Datetime timezone requirements for `lastmod`, unsupported nested sitemap-index files and the fact that HTML sitemaps cannot be submitted in Search Console); Dec 2 consolidation of AI feature documentation into the AI optimization guide; and Dec 1 new Search Console generative-AI reporting guidance. Most are not directly applicable to this developer-tool site. The sitemap details are useful as future XML-generation guardrails; reporting additions remain explicitly out of scope.
   Source: https://developers.google.com/search/updates
2. **404/410 handling:** Google's Nov 27, 2026 documentation update expands guidance on when to ignore 404s, how they relate to crawl budget, keeping removed URLs out of sitemaps, allowing crawlers to fetch 404/410 responses and avoiding redirects of unrelated removed URLs to the homepage. For DigDevBox, retain the already-verified route set; only repair a concrete stale internal link or sitemap entry, and redirect only to a genuinely equivalent replacement. Do not create redirects to mask missing content.
   Source: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors/
3. **Googlebot fetch/render limits:** Google's March 2026 crawler explanation says the initial HTML fetch is limited to 2 MB (including response headers, per the Oct 29 correction), separately fetched resources have their own limits, and the Web Rendering Service executes only resources it successfully retrieved and operates statelessly. It recommends lean HTML and placing critical metadata, canonical, links and structured data early. This is an engineering guardrail, not evidence that DigDevBox currently exceeds a limit; do not run a speculative performance or byte-size campaign without a concrete regression.
   Source: https://developers.google.com/search/blog/2026/03/crawler-blog-post
4. **Core eligibility and quality:** Search Essentials continues to emphasize helpful, reliable, people-first content, descriptive titles/headings, crawlable links and relevant media/structured-data practices. Meeting technical requirements does not guarantee crawling, indexing or serving. Keep product usefulness and page-specific originality ahead of keyword/page-count expansion.
   Source: https://developers.google.com/search/docs/essentials
5. **JavaScript SEO:** Google documents crawl → render → index, recommends server-side or pre-rendering for speed and crawler compatibility, and says the rendered canonical must agree with the original HTML canonical. Existing DigDevBox prerender/canonical parity gates remain the implementation source of truth; do not add a second SEO system.
   Source: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
6. **Community/forum evidence:** recent Search Central Community discussions can suggest diagnostic questions, but are anecdotal and do not establish Google policy or DigDevBox-specific causes. No forum anecdote justifies changing crawl budget, sitemap cadence, page copy or indexing configuration without a reproducible site-specific defect.

## Live Main gates — unchanged

- **#730 OPEN / fail-closed:** production crawl last recorded 260/260 in-scope HTTP 200; homepage visual #627 is closed at 8/8. The remaining issue is deployment-transition build-marker parity, not a general crawl or homepage-visual failure. Next evidence is paired Windows-proxy and WSL2-direct probes before/during/after the next natural Main application deployment. No dummy deployment, hosted Actions rerun, cache purge, Cloudflare/Pages/DNS mutation or assertion weakening.
- **#787 OPEN:** one integrated source inventory must cover browser persistence, URL/network/export paths, clear/reset UX, point-of-use disclosure, EN/ZH policy accuracy and regression coverage. JSON Formatter input and JSON Workspace pipeline state persist in browser localStorage; local persistence must be distinguished from server transmission. Complete source + UX + policy + tests as one coherent batch only after formal S1–S12 / S1′ legal-copy clearance. No telemetry, cloud sync, accounts or paid storage.
- **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites approval/ads.txt states, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence are still required. ads.txt authorization is not site approval. Do not request review, change CMP/consent, enable Auto ads or add placements without the required owner-side evidence and clearance.
- P1 product-code work and sister-site SEO remain gated by #730 and Issue #64. Keep the all-free/local-first model. Never transmit or sell tool inputs, code, credentials, files, API payloads or saved browser workspaces. Any future lead referral must be separate, optional, explicit, user-initiated and revocable, with recipient, purpose and fields disclosed. No partner outreach in this checkpoint.

## Decisions and next action

- No new URL, keyword cluster, AI-only SEO layer, sitemap resubmission, mass guide expansion or analytics inspection is justified by this review.
- Do not alter frozen public copy, routes, canonical, sitemap, robots, ads/CMP, consent, Production, Cloudflare, DNS, runner or billing settings.
- Continue the existing sequence: #730 natural-deployment parity evidence; then the complete #787 persistence/privacy/UX/regression batch after formal copy clearance; then owner-evidence resolution for #196. Meanwhile, preserve and use the existing 121-route/26-cluster map and the six-video/Skill workflows without duplicating audits.
- This checkpoint is documentation/research only. It does not claim local WSL execution, a new application validation, a Production acceptance, AdSense approval or Google indexing.

## Sources

- Google Search Central documentation updates: https://developers.google.com/search/updates
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Googlebot fetching/rendering explanation (March 2026): https://developers.google.com/search/blog/2026/03/crawler-blog-post
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Crawling error troubleshooting / 404 and 410: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors/


## Additional #787 source finding discovered during this continuation

A read-only source pass on the unchanged application baseline identified API Debugger persistence that was not listed in the earlier issue snapshot. `src/tools/api-debugger/api-debugger.vue` persists request method, URL, headers, body, environment variables, request history, saved requests, assertions and collection scripts under nine `api-debugger:*` localStorage keys. `src/tools/api-debugger/store.ts` explicitly notes that raw credential headers remain in localStorage in plaintext; UI masking of Secret variables is not encryption. The page already discloses some boundaries (saved headers as entered; history headers as sent; exports strip auth headers / URL userinfo but not body; data-file rows are sent upstream only on explicit collection Run) and offers some per-item/history deletion, but no single clear-all control covers every persisted key. `src/tools/api-debugger/engine.ts` also defines the one-time `digdevbox:ws-handoff` localStorage handoff, consumed and removed by JSON Workspace. This new source-confirmed finding was appended to Issue #787; it expands the required integrated inventory and clear/reset acceptance. It is not evidence of server-side storage or a policy violation beyond the existing policy mismatch. No code, public copy or account setting changed.
