# Main SEO continuation — 2026-12-31 10:13 +08

## Scope and evidence boundary

- DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.
- No application source, public copy, routes, canonical, sitemap, robots, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner configuration or partner outreach changed.
- All tools remain free. No tool input, pasted code/JSON, credentials, files, API payloads, browser storage or saved workspace is a lead.

## GitHub reconciliation

- Main now points to merge commit `4dc9043c56fe297384d6ce7aeb64388e6bc7583f`.
- PR [#978](https://github.com/yqh-core/dev-tools/pull/978) is merged. It corrected one ambiguous sentence in `docs/seo/main-site-plan/BATCH-PLAN.md`: the latest Search Central documentation changelog entry is Dec 11 (UGC Fresh Data Program eligibility for forum/Q&A platforms, not applicable to DigDevBox), while the latest materially relevant technical sitemap guidance remains Dec 7.
- PR #978 exact-head CI run `52884313510` and Verify run `52884313511` both completed SUCCESS before merge. The post-merge commit status had no checks reported at this inspection; do not claim post-merge validation until terminal runs are observed.
- PR #629 is MERGED; Issue #622 is CLOSED. The current independent release gate is Issue [#730](https://github.com/yqh-core/dev-tools/issues/730), not #622/#627.
- Issue [#64](https://github.com/yqh-core/dev-tools/issues/64) remains the SEO execution source of truth.

## Current work gates

1. **#730 — Production deployment-transition marker parity: OPEN / fail-closed.** Production Crawl and homepage visual acceptance are separately recorded as passed/closed; marker parity still requires paired before/during/after evidence at the next natural Main deployment. No dummy deployment, manual hosted rerun, cache purge, weakened assertion or Cloudflare/DNS/Pages mutation.
2. **#787 — browser persistence/privacy reconciliation: OPEN.** Source evidence includes 58 browser-persistence keys across tool families, plaintext API Debugger credential/header/environment persistence, JSON Workspace/Formatter storage, cross-tool handoff, API relay network paths, and generic footer/legal wording mismatch. Complete the integrated source inventory, clear/reset UX, point-of-use disclosures, EN/ZH policy reconciliation and regression coverage only after release and formal S1–S12 / S1′ copy clearance. Do not make piecemeal legal/public-copy changes.
3. **#196 — AdSense/CMP: BLOCKED / UNKNOWN.** Requires owner-side Sites, Policy Center, Privacy & Messaging and certified-CMP evidence. ads.txt and an analytics-only GA4 gate do not prove approval or advertising consent.

## WSL execution boundary

- Main's documented local validation environment is owner-local WSL2 Ubuntu 24.04. Runbook: `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`; pinned Node 22.16.0, pnpm 9.11.0 and lockfile-matched Playwright.
- The connected GitHub inventory and Issue #64 do not identify a separate Main WSL repository. Do not reuse DigImg's repository-scoped runner.
- This GitHub connector can inspect/update GitHub but cannot execute the owner's local WSL shell. No local command, test, probe or deployment-transition sample is claimed by this session. Owner-supplied WSL results remain owner-supplied evidence, not a GitHub check or Production acceptance.
- WSL does not bypass GitHub REST/GraphQL API rate limits. Use the documented local environment for local validation only when a supported execution surface actually runs it; do not infer that it ran here.

## Competitive and product differentiation

- The merged [API-tool competitor research](2026-12-31-api-tool-competitor-evidence.md) compares Bruno and Hoppscotch and samples qualitative developer discussions. Repeated themes: fast first-request flow, no forced login/cloud, less bloat, portability/Git, import fidelity, large-response performance and actionable errors. These are qualitative signals, not representative surveys, demand or ranking evidence.
- DigDevBox's defensible role is a free browser-accessible focused workflow, not full Postman/Bruno ecosystem parity. Candidate API Debugger improvements remain gated by #730 and #787: first-request clarity, actionable safe errors, transparent relay/storage disclosure, clear/reset controls, import/export fidelity, large-response behavior and mobile/keyboard completion.
- Do not claim API Debugger is local-only/offline: sent requests use a first-party relay; some request/header/environment values persist in browser localStorage in plaintext.
- Do not create thin comparison routes, generic affiliate roundups, AI-only SEO copy, new route families or FAQ schema projects from these qualitative signals alone.

## Commercialization boundary

- Free tools remain the acquisition proposition. Organic Search is the intended acquisition channel; monetization may later use contextual affiliate referrals and, only with separate privacy/legal approval, qualified leads to a named provider.
- Current affiliate research keeps DigitalOcean and Zoho Catalyst as candidates for owner review only; no application, link, CTA, form, tracking or outreach is authorized/implemented by the research notes.
- Affiliate referrals and lead sales are separate. Any lead transfer must be voluntary, separate, user-initiated and revocable, with named recipient, purpose, exact fields and retention disclosed before submission. Never use tool inputs, credentials, uploaded files, API requests/responses, browser storage or saved workspaces.

## Google guidance checked

- Search Central changelog: https://developers.google.com/search/updates
- Sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Search Essentials / spam policies: https://developers.google.com/search/docs/essentials/spam-policies

Keep crawl, render and index as separate phases; use real crawlable links; keep source and rendered canonical declarations consistent; only set sitemap lastmod for meaningful changes, with timezone offsets for timestamp values; do not expect sitemap submission to guarantee indexing. No new route, mass resubmission or AI-only optimization layer is justified.

## Durable constraints

- Preserve 121 canonical routes / 26 clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ freeze and all-free/local-first.
- Main-only until the release/privacy gates close; sister-site SEO remains queued.
