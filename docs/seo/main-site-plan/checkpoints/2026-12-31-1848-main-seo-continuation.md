# DigDevBox Main SEO continuation — 2026-12-31 18:48 +08

## Scope and operating contract

- Primary scope remains DigDevBox Main: `yqh-core/dev-tools` / `https://digdevbox.com`. Sister-site SEO is queued until Main's release, privacy and publisher-readiness gates are closed.
- Preserve the six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 121 canonical routes / 26 task clusters, 116 primary keyword records + 5 intentional aliases, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ freeze, and all-free/local-first product positioning.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data was accessed or used.
- No public/legal copy, route, canonical, robots, sitemap, application, Production, Cloudflare, DNS, consent, ad or partner-account setting was changed in this checkpoint.

## Exact GitHub state

- Latest verified documentation Main commit: `273fe3afb71da32075cac2ebe033177f66c2d5b5`, merged from PR #1013.
- PR #1013 exact-head CI and Verify passed; post-merge Main push CI and Verify also completed SUCCESS. This was documentation-only. The docs-only path skipped application validation and Production acceptance.
- Last recorded application / Production source baseline in the SEO plan remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; it is not a fresh live Production marker or new app acceptance.
- Current open PR inventory is dominated by documentation/QA records (including #849); no active SEO application-code PR is evidenced by this review.
- Existing master issue #64 remains the source of truth for continuation; this checkpoint updates the existing plan rather than creating a parallel SEO system.

## Google Search Central date correction and current applicability

A date correction is important because the Search Central changelog has separate 2026 and 2025 sections:

- **Latest 2026 changelog entry currently listed: Dec 11, 2026.** It updates UGC Fresh Data Program eligibility for forum/Q&A platforms. It is not applicable to DigDevBox's utility pages.
- **Dec 9, 2026:** explicit-video-file crawling guidance; not applicable to this developer-tool site.
- **Dec 7, 2026:** sitemap guidance, including timezone-qualified W3C Datetime when `lastmod` includes a time, and meaningful significant-change dates. Do not fabricate or churn `lastmod`.
- The JavaScript canonicalization clarification is **Dec 17, 2025**, and the JavaScript/noindex clarification is **Dec 15, 2025** (not 2026). Preserve initial-HTML/rendered canonical consistency; do not rely on JavaScript to remove an initial-HTML noindex directive for a page that may be indexed.
- Search Central continues to distinguish crawling, rendering and indexing. Sitemap processing and HTTP 200 do not guarantee indexing. Keep ordinary crawlable internal links, useful task-specific content and valid status codes as the foundation. Do not add `llms.txt`, AI-only schema, artificial chunking, mass sitemap resubmission or thin routes as ranking shortcuts.
- Recent Search Central Community sitemap threads are qualitative troubleshooting context only, not Google policy or evidence about DigDevBox. Repeated resubmission is not a substitute for URL-level evidence and internal discovery.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/essentials

## Current product-quality opportunity: JSON Formatter

The 18:01 source-to-live-page review of `/json-prettify/` remains the highest-value existing-route opportunity:

- The implementation accepts JSON5 input while the public page says comments are rejected.
- Key sorting is enabled by default while the public page implies original key order is preserved without sorting.
- Raw input and preferences persist in browser localStorage. This is browser-local persistence, not evidence of server upload, and is already included in #787's persistence inventory.
- Competitor task review (JSONwiz, jsoneditor.io, json0) identifies practical patterns worth evaluating: actionable parse diagnostics/repair, deep/large-payload navigation, query/path extraction, diff, sorting, size comparison and clear privacy/persistence explanations.
- These are product observations and public feature claims, not verified customer reviews, demand data or ranking evidence.
- Do not patch frozen public copy piecemeal. Keep the correction inside the integrated #787 product-truth/privacy/clear-reset/EN-ZH/regression batch after release and formal S1–S12 / S1′ copy clearance. Keep JSON Formatter focused and JSON Workspace as the advanced tree/query/schema workflow; do not create duplicate routes or a parallel feature.

## Release, privacy and monetization gates

- **#730 OPEN / fail-closed:** production crawl last accepted 260/260 in-scope HTTP 200; homepage visual #627 is closed at 8/8. The owner-supplied WSL2 steady-state sample (64/64 HTTP 200, no marker mismatch) does not prove parity during a deployment transition. Capture paired before/during/after probes only at the next natural Main application deployment, using Windows proxy and owner-local WSL2 direct paths; keep Preview separate. No dummy deployment, forced hosted rerun, cache purge or weakened assertion.
- **#787 OPEN:** one integrated source-to-data-flow, persistence, clear/reset, point-of-use disclosure, EN/ZH privacy-policy and regression batch remains gated by release and formal copy clearance. Do not equate browser localStorage with server transmission; API Debugger's network path and retained request/environment state must be disclosed accurately.
- **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites approval, Policy Center (including regulatory/TCF items), and Privacy & Messaging / certified-CMP evidence are still required. ads.txt authorization and analytics-only GA4 consent do not prove site approval or advertising consent. No review request, ad placement or CMP change.
- **Affiliate research — candidates, not approved partners:** DigitalOcean routes its affiliate program through CJ and currently advertises 10% of a referred new paying customer's monthly spend for 12 months. Zoho Catalyst currently advertises 15% of eligible invoice value for two years, a 90-day cookie, free signup and same-data-center registration; commission requires the referred project to reach production and generate paid invoices. CJ publisher registration is free, but an active website and valid complete URL are required.
- Prioritize contextual referrals in genuinely useful hosting/deployment/API/database tutorials only after approval. Existing partner emails remain drafts / NOT SENT. No affiliate links, tracking links, lead forms, partner applications or data transfer are live.
- Never sell or forward tool inputs, credentials, files, request bodies, headers, tokens, browser storage or saved workspaces. Any future lead handoff must be a separate optional, user-initiated action with named recipient, purpose, exact fields, retention and revocable consent disclosed before submission. Affiliate referrals and lead brokerage are separate business models.

Official partner sources:
- https://www.digitalocean.com/affiliates
- https://www.cj.com/support
- https://catalyst.zoho.com/affiliate-program.html
- https://catalyst.zoho.com/affiliate-program-agreement.html

## WSL environment boundary and next action

- Main's exact-SHA local validation runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (owner-local Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0 and lockfile-matched Playwright).
- Connected GitHub inventory has 18 repositories and no separately named WSL environment repository was identified. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused as a shared Main runner.
- The GitHub connector can inspect/update GitHub but cannot execute the owner's local WSL shell. No local WSL command or test is claimed. WSL can reduce hosted compute use for local validation; it does not bypass GitHub API/REST/GraphQL quotas or create a GitHub status check.
- The exact repository URL for the newly mentioned open-source WSL environment remains unidentified. Once identified, review its workflow, scripts, dependency pinning, test selection, artifact handling, credential isolation and repository-scoping contract before using it for Main. Do not change runner registration or workflow routing as a shortcut.

## Next sequence

1. Keep #730 fail-closed and wait for the next natural Main application deployment to capture the required transition evidence.
2. Prepare #787's integrated product-truth/privacy/clear-reset/EN-ZH/regression implementation, but do not publish frozen copy or bypass its release gates.
3. Obtain owner-side #196 publisher/CMP evidence before any AdSense action.
4. After those gates, ship one bounded, task-led improvement to an existing Main route and validate on exact SHA.
5. Re-check affiliate eligibility and terms before any owner-approved application or placement. Keep emails unsent until a partner and promotion fit are selected.
6. Resume sister-site SEO only after Main's release, privacy and publisher-readiness closeout.

This checkpoint is documentation-only; it does not claim application validation, Production acceptance, Google indexing, affiliate approval or revenue.
