# DigDevBox Main SEO continuation — 2026-12-30 12:30 +08

## Work completed and verified

- PR [#900](https://github.com/yqh-core/dev-tools/pull/900) merged to Main as `5533a19a966a4747227c746e9b41a4d195c6c1eb`.
- Exact merge-SHA push CI run [#52678975241](https://github.com/yqh-core/dev-tools/actions/runs/52678975241) and Verify run [#52678975311](https://github.com/yqh-core/dev-tools/actions/runs/52678975311) both completed SUCCESS. PR #900 is documentation-only; this validates documentation/build integrity, not application, Preview, Production, privacy, or Google indexing acceptance.
- The merged research confirms the live homepage and `/tools/` already provide task search, task-first navigation and category browsing. Do not add a duplicate directory/category system.
- The live JSON Formatter localStorage persistence disclosure gap remains part of Issue #787's coordinated source + UX + EN/ZH policy + point-of-use disclosure + clear/reset + regression remediation. Do not edit frozen public/legal copy piecemeal.
- Latest application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; PR #900 did not change application source or trigger a product deployment.

## Google Search Central refresh — 2026-12-30

Official sources reviewed:
- Search Central documentation update log: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Search Essentials: https://developers.google.com/search/docs/essentials
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies

Relevant chronology and decisions:
1. **2026-12-07 sitemap clarification:** Google ported guidance covering W3C Datetime time-zone requirements for XML sitemap `lastmod`, manual XML sitemap curly-quote pitfalls and multilingual accented-character matching. Emit a timezone-aware W3C Datetime only when a page has a real significant update; do not touch timestamps merely to make URLs look fresh.
2. **2026-11-27 sitemap and 404 guidance:** nested sitemap index files are not supported; HTML sitemaps cannot be submitted as Search Console sitemaps. For removed URLs, update the sitemap and use the correct removal response/redirect behavior; do not block 404 URLs in robots.txt or redirect unrelated removed pages to the homepage.
3. **2025-12-17 JavaScript canonical clarification:** canonicalization happens before and after rendering. Keep the canonical in initial HTML identical to the rendered canonical; if it cannot be supplied in initial HTML, omit it there rather than emitting a conflicting value.
4. **2025-12-15 JavaScript/noindex clarification:** do not put an initial-HTML `noindex` on a URL that may need indexing, because Google’s JavaScript handling can change and the behavior is not guaranteed.
5. **Crawlable navigation:** use actual `<a href>` anchors with descriptive, destination-specific text. Script-only click handlers are not a reliable substitute for crawlable links.
6. **People-first value:** pages should satisfy the visitor's real task with original, reliable and complete information. No word-count target, route-count target, generic AI-generated expansion or duplicate SEO architecture is justified.
7. The 2026-12-01 Search Central documentation update about new generative-AI reporting is not used: the owner explicitly excludes Search Console/traffic/search-performance data from current decisions. No reporting or traffic tools were accessed.

## Recent Search Central Community signals — qualitative only

Recent December 2026 threads reviewed:
- https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december
- https://support.google.com/webmasters/thread/482916468/indexing-and-crawling
- https://support.google.com/webmasters/thread/482827204/two-urls-remain-discovered-with-no-recorded-crawl-despite-successful-sitemap-processing
- https://support.google.com/webmasters/thread/482457762/22-pages-crawled-currently-not-indexed-only-homepage-indexed-sitemap-2022

Observed discussion themes:
- A successful sitemap read or live URL test does not guarantee that every URL is crawled or indexed.
- Community replies repeatedly distinguish discovery, crawl scheduling, rendering, canonical selection and index selection. A reported status is not automatically proof of a site defect.
- Some threads discuss low-value or highly templated pages and weak internal links as possible factors. These are case-specific hypotheses, not confirmed diagnoses or universal ranking rules.
- Repeated sitemap submissions or mass manual indexing requests are not a substitute for improving page value and crawlable internal linking.

Operational decision:
- Keep the current 121 canonical routes / 26 topic clusters. Do not expand the route inventory based on forum anecdotes.
- Preserve the existing homepage, category and related-tool navigation; do not create another directory.
- Continue bounded source review under #787 and preserve #730's fail-closed release gate. Do not change public copy, product source, sitemap, canonicals, robots or Production without the documented acceptance and formal-copy gates.
- Continue using deterministic route, rendered-HTML, canonical, sitemap, internal-link and production-crawl regression evidence already in the repository. Do not claim Google indexing acceptance from HTTP/crawl tests.
- Competitor capability claims about large JSON inputs remain unverified until DigDevBox runs repeatable synthetic fixtures across supported browsers/devices; do not publish performance claims beforehand.

## Current gates and constraints

- #730 remains OPEN / fail-closed. The only qualifying next diagnostic is the paired Windows system-proxy and WSL2-direct before/during/after marker evidence at the next natural Main application deployment, with Preview separate. No dummy deployment, forced hosted retry, cache purge, infrastructure mutation or weakened assertion.
- #787 remains OPEN. The latest bounded review inspected 15 additional existing-route components at the unchanged application baseline and recorded storage/reset semantics; it did not repeat the 121-route scan. Owner/provider expiry, deletion and retention facts remain UNKNOWN unless evidenced.
- #196 AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified CMP evidence. No AdSense review or settings change.
- All tools remain free/local-first. Affiliate and lead outreach remain NOT SENT. Existing drafts are preparation-only. No affiliate links, forms, tracking, ads or partner data transfer before #730/#787 and formal-copy gates close.
- Affiliate referrals and qualified-lead sales are separate models. Never use tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads. Any future lead flow must be separate, optional, user-initiated, minimal, named-recipient/purpose/field-specific and revocable.
- WSL identity remains owner-local WSL2 Ubuntu 24.04; no separate WSL GitHub repository is required or identified. The GitHub connector cannot execute the local shell. No local build, test, benchmark, browser probe or deployment is claimed.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.
- No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, ads, consent, billing, runner or partner settings changed.

## Next action

Continue from #730 and #787 without repeating completed scans. At the next natural Main application deployment, collect the exact paired marker-transition evidence required by #730. In parallel, finish only the bounded #787 write/remove/expiry and owner/provider evidence reconciliation, then prepare one integrated implementation batch after release and formal S1–S12 / S1′ review. Once those gates close, select one existing-route product-quality improvement using reproducible task tests, then sequence sister-site SEO and partner activation separately.

