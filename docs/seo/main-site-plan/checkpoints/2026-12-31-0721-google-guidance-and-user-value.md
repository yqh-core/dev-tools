# Main SEO continuation — Google guidance and user-value checkpoint — 2026-12-31 07:21 +08

## Scope and evidence boundary

DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains queued until Main release, privacy and copy gates close.

- Documentation base Main HEAD before this branch: `36a1ad6e088f963c443f5b342ff5086dba99c54a` (PR #967, merged; documentation-only).
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Do not conflate documentation HEAD with application or live Production identity.
- Preserve 121 canonical routes / 26 clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, all-free/local-first and S1–S12 / S1′ freeze.
- #622 CLOSED; #627 CLOSED (Production homepage visual 8/8); #730 OPEN/fail-closed; #787 OPEN; #196 BLOCKED/UNKNOWN; #64 remains the SEO source of truth.
- No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data accessed. No application source, public copy, route/indexability, Production, Cloudflare, DNS, billing, analytics, consent/CMP, ads, partner outreach or user-data transfer changed. No local WSL command/test/probe is claimed.

## Fresh official Google guidance reviewed

1. Google's 2026 year-end Search Central recap (published Dec 29) describes expanded documentation for crawling, agentic crawlers, CDN moves, Search Console reporting and AI search. It explicitly reiterates that foundational SEO remains relevant. This does not justify an AI-only SEO system or a change to the existing route architecture.
2. Google's Search Central AI-content guidance says generative AI may assist research and structuring original content, but generating many pages without added user value can violate scaled-content policies.
3. The current spam policy defines scaled-content abuse by purpose and lack of original value, regardless of production method. Thin affiliate pages copied from merchants are also explicitly identified as a risk; good affiliate pages need meaningful added information, original reviews/testing, or useful comparisons.
4. JavaScript SEO still requires separate crawl, render and index stages. Initial and rendered canonical signals must agree; important URLs should be discoverable through crawlable links; meaningful HTTP statuses should be preserved.
5. Sitemap timestamps must remain truthful. Keep `lastmod` omitted unless significant per-route change dates can be verified; do not manufacture freshness.

Sources:
- https://developers.google.com/search/blog/2026/12/thank-you-2026
- https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/updates

## Community and competitor evidence

- Recent Search Central Community discussions about similar interactive tool pages distinguish discovery from post-fetch selection and repeatedly advise against treating a successful sitemap or HTTP 200 as proof of indexing. The useful response is to make each existing page independently valuable in server-rendered content and connect it through relevant hubs and descriptive internal links. These are community observations, not official ranking rules.
- The recent discussion about many similar tool pages reinforces the need to avoid bulk templated variants and generic content. Do not create new routes or mass noindex rules from anecdotal threads.
- DevToys' public project positioning emphasizes a trusted bundle of small developer tasks and local desktop convenience. A Show HN discussion about browser-local utilities also surfaced a discoverability tension: some developers prefer searching directly for a specific tool rather than remembering a large toolbox site. These are qualitative product signals, not market-share or user-satisfaction measurements.
- DigDevBox's response remains: improve the usefulness and findability of existing task pages, contextual links, consistent brand presentation, exact feature limits, input/output fidelity, error recovery, privacy clarity and portability. Do not add a directory page or claim parity from feature lists.

Community/product sources:
- https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-%E2%80%94-best-practices
- https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed
- https://github.com/DevToys-app/DevToys
- https://news.ycombinator.com/item?id=46511469

## Decision and execution order

No new application implementation is justified by this research alone. It reinforces the current plan and the release/privacy gates:

1. **#730:** wait for the next natural Main application deployment; collect paired before/during/after build-marker probes from Windows system-proxy and owner-local WSL2 direct paths. Keep Preview separate. No dummy deployment, hosted retry, cache purge, infrastructure mutation or weakened assertion.
2. **#787:** after #730 and formal S1–S12 / S1′ copy clearance, ship one integrated source-backed batch: full persistence/network/export/share inventory; per-key retention and true deletion semantics; point-of-use disclosure; usable clear/reset behavior; regression tests; coordinated EN/ZH policy update. Keep browser-local storage distinct from server transmission and relay.
3. **#196:** obtain owner-side AdSense Sites approval, Policy Center including Regulatory/TCF, and certified CMP evidence. ads.txt authorization alone is not site approval. No review request or account/CMP mutation.
4. Only after those gates, select one bounded existing-route product-quality batch from verified user pain. Sister-site SEO and partner outreach remain deferred.

## WSL and commercialization boundaries

The owner reports a separately assembled open-source WSL environment to reduce dependence on GitHub-hosted quotas. Its repository/entrypoint is not identifiable in the connected GitHub inventory, and this connector cannot execute the owner's local shell. Do not claim the environment was inspected or run. Once an exact repository/entrypoint is available through a supported execution surface, use it for clean exact-SHA local validation and keep its evidence separate from GitHub CI, Preview and Production.

All tools remain free. Organic search remains the acquisition strategy. Affiliate referrals and qualified leads are separate models. Do not send partner applications or collect/transfer leads before #730/#787 and formal copy gates close. Never repurpose tool inputs, code, credentials, files, API payloads, browser storage or saved workspaces. Any future lead must be a separate optional user-initiated submission with named recipient, explicit purpose and exact fields, revocable consent and retention/deletion controls. Affiliate links require clear disclosure and appropriate `rel="sponsored"`.

## Review outcome

This is a research and operating-plan checkpoint only. It does not claim new rankings, indexing, traffic, application validation, Production acceptance, AdSense approval, partner eligibility or revenue.