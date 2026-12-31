# Main SEO continuation — 2027-01-01 01:33 +08

## Scope and verified GitHub baseline

- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / `https://digdevbox.com`. Sister-site SEO stays queued until Main release, privacy and publisher-readiness gates close.
- Exact documentation Main base: `282ea4bd6b47c8b97c95f01dce4bff0da89e7826` (PR #1025 synchronized the 01:20 checkpoint indexes).
- The last recorded application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Do not conflate documentation commits with deployed application identity.
- Preserve 121 canonical routes / 26 clusters, 116 primary keyword records + 5 aliases, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ freeze and all-free/local-first positioning.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

## Fresh Google Search Central review — 2027-01-01

Checked the live Search Central documentation updates, Search Central blog and current documentation:

- The current updates page lists the Dec 2026 changes. The Dec 7 sitemap update is relevant: use W3C Datetime with a timezone when `lastmod` contains a time; avoid curly quotes in manually authored XML sitemaps; do not churn timestamps unless the page has materially changed.
- The Dec 2 consolidation into the AI optimization guide reinforces that AI-search visibility uses the same crawlable/indexable foundation. No special `llms.txt`, AI-only schema or artificial chunking layer is justified.
- JavaScript canonicalization (Dec 17) and JavaScript `noindex` (Dec 15) clarifications are in the **2025** changelog section, not 2026. Preserve consistent initial-HTML/rendered canonical signals; avoid an initial-HTML `noindex` on URLs intended to be indexable.
- Dec 9 explicit-video-file guidance and Dec 11 UGC Fresh Data Program eligibility are not applicable to DigDevBox's developer-tool pages.
- The Dec 29 Search Central year-end post and Dec 9 Search Console API announcement do not justify enabling traffic/reporting access; the user's no-traffic instruction remains binding.
- Search Essentials and spam policies remain the governing baseline: useful task completion, accurate content, crawlable links, technical consistency, no scaled low-value pages, and no thin affiliate pages. Relevant affiliate links are permitted when they add value and are appropriately qualified; merchant-copy repetition is not a content strategy.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/blog/
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## Search Central Community cross-check — qualitative only

Recent Dec 6–13, 2026 Community discussions about sitemap fetch states and indexing reinforce several operational cautions:

- A successful live test or HTTP 200 does not mean the sitemap has been processed or that its URLs will be crawled/indexed immediately.
- Sitemaps are discovery hints, not indexing guarantees; repeated resubmission and daily indexing requests are not substitutes for correcting canonical, internal-link, duplication or content-value issues.
- Distinguish not-yet-crawled / unknown-to-Google cases from crawled-but-not-indexed cases. For the latter, examine whether the page adds unique utility rather than merely increasing copy length.
- Community replies are troubleshooting anecdotes, not official ranking policy or evidence about DigDevBox. Do not transfer their site-specific prescriptions blindly.

Sample references:
- https://support.google.com/webmasters/thread/481109864/
- https://support.google.com/webmasters/thread/480850302/
- https://support.google.com/webmasters/thread/481110597/
- https://support.google.com/webmasters/thread/480370308/

## Closeout gates and executable sequence

### #730 — deployment-transition marker parity
- OPEN / fail-closed. Last accepted Production Crawl remains 260/260 in-scope HTTP 200; homepage visual #627 remains CLOSED at 8/8. Neither closes deployment-transition parity.
- The qualifying next evidence remains paired before/during/after marker probes at the next natural Main application deployment, using Windows system-proxy and owner-local WSL2-direct paths; Preview remains separate.
- Do not create a dummy deployment, trigger a hosted retry, purge cache, mutate Cloudflare/Pages/DNS, block user agents or weaken assertions.

### #787 — privacy, persistence and product truth
- OPEN. Keep one integrated source-to-data-flow inventory, persistence semantics, clear/reset UX, point-of-use disclosure, EN/ZH privacy/About/FAQ/footer copy and source-driven regression batch.
- Browser localStorage is not automatically server upload, but plaintext persistence is not encryption and blanket local-only / never-stored claims must match each tool's actual data flow.
- JSON Formatter source/public-copy differences (JSON5 acceptance, default key sorting and local persistence) stay within the integrated batch. Do not edit frozen public/legal copy piecemeal before #730 release clearance and formal S1–S12 / S1′ copy clearance.
- Preserve the explicit user-initiated Send/Run boundary. Never send tool inputs, credentials, files, request bodies, headers, tokens, browser storage or saved workspaces to advertisers or lead partners.

### #196 — AdSense / CMP
- BLOCKED / UNKNOWN pending owner-side AdSense Sites approval, Policy Center (including Regulatory/TCF items) and Privacy & Messaging / certified-CMP evidence where applicable.
- ads.txt authorization, loader presence and analytics-only consent do not prove site approval, ad serving or advertising consent. No review request, Auto ads, ad placement, CMP or account mutation.

### WSL and execution boundaries
- Main's authoritative exact-SHA local validation runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0).
- The connected owner-scoped inventory exposes 18 repositories but still does not identify the newly described independent WSL environment repository. This is a connector visibility result, not proof that no public repository exists elsewhere.
- The GitHub connector cannot execute owner-local WSL commands. Local WSL can reduce hosted compute dependency for local tests, but it cannot bypass REST/GraphQL API quotas or create GitHub checks. No WSL run or quota bypass is claimed.
- Do not confuse DigImg's repository-scoped `digimg-wsl2` runner with a Main runner.

## Work performed and next action

- Reconciled current Main documentation HEAD and existing #64 plan, #730/#787/#196 gates, six-video methodology and WSL runbook.
- Rechecked current Google Search Central documentation/blog and recent Search Central Community sitemap/indexing discussions; corrected applicability boundaries and translated them into the existing plan.
- No application source, public/legal copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, runner, analytics, consent, ads, partner account or user data changed.
- Next: preserve the three closeout gates; prepare #787's integrated batch without publishing frozen copy; obtain #196 owner-side evidence; execute #730 only at the next natural deployment. Resume sister-site SEO only after Main closeout.
- Future monetization remains contextual ads, approved affiliate referrals and separate optional/user-initiated lead referrals. All tools remain free. No partner outreach, application, tracking link, lead form or user-input transfer is live.

Documentation-only checkpoint. It does not claim application validation, Production acceptance, Google crawling/indexing, affiliate approval or revenue.
