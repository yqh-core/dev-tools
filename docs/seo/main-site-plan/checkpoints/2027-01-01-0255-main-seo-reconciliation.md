# DigDevBox Main SEO reconciliation — 2027-01-01 02:55 +08

## Scope and exact GitHub state

- Scope: DigDevBox Main only — `yqh-core/dev-tools`, canonical site https://www.digdevbox.com. Sister-site SEO remains queued until Main closeout.
- Current documentation Main HEAD: `6a16173cbddb499dd5ff3990a7ceee01702e33c7`, PR #1031 merge. PR #1031 added the 02:43 checkpoint and was documentation-only.
- Exact PR-head CI/Verify and post-merge Main CI/Verify were recorded SUCCESS. Verify's docs-only classifier/build passed; Main/API Studio application validation was skipped as intended. These checks validate documentation/build integrity only.
- Last recorded application/Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Do not treat the newer documentation HEAD as application source, a deployment, Production acceptance or Google indexing.
- The latest 02:43 checkpoint was present in the repository but the four existing plan indexes still pointed to 02:40. This checkpoint synchronizes those indexes; no parallel plan is created.
- Preserve 121 canonical routes / 26 clusters, 116 primary keyword records + 5 aliases, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ freeze and all-free/local-first positioning.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

## Google Search Central recheck

Official sources reviewed on 2027-01-01:

- Search Central documentation updates: https://developers.google.com/search/updates
- Search Essentials: https://developers.google.com/search/docs/essentials
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Search Status Dashboard: https://status.search.google.com/

Current implications:

1. The latest major 2026 Search Central documentation update listed is Dec 11 (UGC forum/Q&A eligibility, not applicable to DigDevBox utility pages). Dec 7 guidance clarifies that timestamped sitemap `lastmod` values need a timezone offset and should represent significant page updates.
2. JavaScript Search still has separate crawl, render and index phases. Preserve meaningful pre-rendered HTML, crawlable `<a href>` links, unique task-focused titles/snippets and source/rendered canonical consistency.
3. Sitemap submission is a discovery hint, not an indexing command or guarantee. Do not mass-resubmit unchanged sitemaps or set `lastmod` to routine build/deploy times.
4. Search Essentials prioritizes useful, reliable, people-first content and crawlable links. No AI-only layer, `llms.txt`, route expansion, keyword-variant pages or artificial content chunking is justified.
5. The January 2027 core update is listed on the Search Status Dashboard as active/announced. This is general status, not evidence of a DigDevBox-specific impact; no reactive rewrite or ranking inference is justified.
6. Recent Search Central Community discussions remain qualitative troubleshooting signals only. Distinguish not-yet-crawled from crawled-but-not-indexed, improve genuine task value and contextual internal links, and do not treat forum anecdotes as Google policy or proof about this site.

## Current closeout gates

### Issue #730 — Production deployment-transition marker parity

- OPEN / fail-closed. Production Crawl 260/260 HTTP 200 and homepage visual #627 8/8 are separate accepted gates.
- The historical transient concurrent Googlebot/browser build-marker mismatch still needs paired before/during/after evidence at the next natural Main application deployment.
- Capture from Windows-proxy and owner-local WSL2-direct paths; keep Preview separate. No dummy deployment, hosted rerun, cache purge, Cloudflare/Pages/DNS mutation, user-agent blocking or weakened assertion.

### Issue #787 — persistence, privacy and product truth

- OPEN. One integrated batch must cover the full source inventory, local/network data-flow map, point-of-use disclosures, clear/reset UX, EN/ZH privacy wording and drift-detecting regression tests.
- Confirmed scope includes JSON Formatter, JSON Workspace, API Debugger and the one-time Workspace handoff. API Debugger browser storage includes plaintext request/header/environment values; masking is not encryption. Keep browser-local persistence distinct from first-party relay transmission.
- Preserve frozen public/legal copy until formal clearance and required release gates. Never send tool inputs, credentials, files, API payloads, browser storage or saved workspaces to advertisers, affiliates or lead buyers.

### Issue #196 — AdSense / CMP

- BLOCKED / UNKNOWN pending owner-side AdSense Sites status, site detail, Policy Center issue details and Privacy & Messaging / certified-CMP evidence where applicable.
- ads.txt authorization, script presence and analytics opt-in do not establish site approval or advertising consent. No review request, ad placement, Auto ads, CMP or consent change without the required evidence.

### Issue #64 — single Main growth backlog

- Keep #64 as the single SEO planning/progress entry point. No parallel SEO system.
- Product work remains behind the relevant release, truth and privacy gates. Once gates clear, ship one bounded improvement on an existing route with source-backed behavior, regression coverage and explicit task-completion value.
- Preserve the existing route/keyword architecture. No thin pages, keyword stuffing, bulk indexing requests or route-count targets.

## WSL environment and quota boundary

- The Main local runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`, for exact-SHA validation in owner-local WSL2 Ubuntu 24.04.
- The connected GitHub inventory exposes 18 `yqh-core` repositories and no separately identifiable WSL-named environment repository. The exact URL/name of the newly described open-source WSL project is still not established in this connected inventory.
- This GitHub connector can inspect and update repository content but cannot execute the owner's local WSL shell. No local command, build, test or quota bypass is claimed.
- WSL moves local compute away from hosted runners; it does not grant extra GitHub REST/GraphQL requests or bypass API/secondary limits. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused for Main.

## Commercialization: free tools first

- All tools remain fully free. Affiliate links are only appropriate when they directly help a real task and are supported by original, hands-on content, clear disclosure and correct paid-link qualification (for example, `rel="sponsored"`).
- DigitalOcean/Awin and Zoho Catalyst remain researched candidates; the official DigitalOcean page/CTA destination discrepancy must be rechecked at application time. The generic partner application email is prepared in the existing commercialization checkpoint but remains unsent.
- Direct lead referral is a separate later decision requiring a named recipient, purpose, exact minimal fields, optional user-initiated consent, retention/deletion/revocation, secure transfer, contract terms and regional legal review.
- Never transfer tool inputs, code/JSON, credentials, files, API payloads, saved collections, browser storage or workspaces. No application, tracking link, lead form, partner outreach or data transfer is live.

## Next sequence

1. Keep #730 fail-closed and collect transition evidence only at the next natural Main application deployment.
2. Continue #787 as one integrated source-to-UX/privacy/regression batch after release and formal copy clearance; do not publish piecemeal legal-copy edits.
3. Obtain the exact owner-side #196 Sites / Policy Center / Privacy & Messaging evidence before any AdSense action.
4. After those gates clear, implement one source-backed existing-route product improvement; then verify the exact SHA and deployed behavior.
5. Keep sister-site SEO and commercialization queued until Main closeout.

## Change record

Documentation-only. This checkpoint and index synchronization do not change application source, routes, canonical, robots, sitemap, public/legal copy, Production, Cloudflare, DNS, billing, runners, analytics, ads, CMP, consent, partner accounts or user data.
