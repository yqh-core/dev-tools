# DigDevBox Main SEO continuation — 2026-12-31 18:22 +08

## Scope and source-of-truth

- Scope: DigDevBox Main only, `yqh-core/dev-tools` / https://digdevbox.com. Sister-site SEO remains queued until Main's existing gates are closed.
- Documentation base: Main commit `8a550b79526c0b524f605155f91f6f6919a010e1` (PR #1012 merge, 2026-12-31 18:11 +08).
- Application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. A documentation commit does not imply an application change, deployment, Production acceptance or Google indexation.
- Current architecture remains 121 canonical routes / 26 task clusters / 116 primary keyword records + 5 intentional aliases; six-video integrated methodology v1.0; SEO Growth Engineering Skill v1.0.6; 30% guide-novelty safeguard; English-first single-URL architecture; S1–S12 / S1′ public-copy freeze.
- All tools remain free and local-first. No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.

## Current GitHub reconciliation

- Main latest commit at this checkpoint: `8a550b79526c0b524f605155f91f6f6919a010e1`, PR #1012 merged.
- Current open PR inventory was checked. Open items returned are predominantly older API Studio / UX QA documentation PRs (#849, #655, #653, #651, #646, #628, #591, #575, #566, #523, #427, #417); they are not DigDevBox SEO implementation changes. Do not merge, close or rebase unrelated work as part of this Main SEO pass.
- Existing SEO source-of-truth remains Issue #64 and `docs/seo/main-site-plan/BATCH-PLAN.md`; do not create a competing backlog.

## Active gates and what closes them

### Issue #730 — Production build-marker parity

- OPEN / fail-closed. Last accepted Production crawl: 260/260 in-scope URLs HTTP 200; homepage visual #627 is CLOSED at 8/8 across the recorded mobile/desktop viewports.
- The remaining question is build-marker parity across a naturally occurring Main application deployment, not general crawl health or homepage visual quality.
- Next evidence: paired before/during/after requests from Windows system-proxy and owner-local WSL2-direct paths, recording timestamp, user agent, status, final URL, build SHA, body hash/length, CF-Ray, cache headers and response time. Keep Preview separate.
- No dummy deployment, cache purge, forced hosted rerun, Cloudflare/DNS/Pages mutation, user-agent blocking or weakened assertion.

### Issue #787 — Browser persistence, privacy and product truth

- OPEN. Source-level inventory is progress, not closure. Current inventory includes 58 keys across 31 modules plus mapped network paths. The issue also records the live policy discrepancy and persistence in JSON Formatter, JSON Workspace, API Debugger/API Studio and other Main modules.
- Closure requires one integrated source-to-data-flow inventory, clear/reset UX, point-of-use disclosures, coordinated EN/ZH policy/FAQ copy, source-driven regression tests, exact-SHA validation and Production verification.
- Keep S1–S12 / S1′ freeze and release/formal-copy gates intact. No piecemeal legal/public-copy edits. Browser-local persistence is not equivalent to server upload; document each accurately.
- Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to advertisers or lead partners.

### Issue #196 — AdSense and consent

- OPEN / BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center, Privacy & Messaging and certified-CMP evidence.
- ads.txt authorization and the analytics-only GA4 consent gate are not AdSense site approval or Google-certified advertising CMP evidence.
- No AdSense review request, Auto ads, ad placement, CMP or consent configuration change.

## WSL environment and GitHub execution boundary

- The connected `yqh-core` inventory currently returns 18 repositories and no separately named WSL environment repository; code/repository search for a WSL environment did not identify a distinct repo in that connected inventory. This is a bounded account-connection result, not proof that no public WSL project exists under another owner or connection.
- Main's runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` for Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0 and lockfile-matched Playwright, using a detached exact SHA and a clean worktree.
- DigImg Issue #114 documents a DigImg-scoped `digimg-wsl2` runner. It is not a shared Main runner and must not be reused for `dev-tools`.
- This GitHub connector can inspect and update GitHub but cannot execute the owner's local WSL shell. No local WSL command, test or probe is claimed. Owner-run local WSL can move local compute off hosted Actions, but does not bypass GitHub REST/GraphQL API quotas, secondary rate limits, permissions or artifact limits.
- Do not register a Main self-hosted runner, change `runs-on`, expose tokens or route Main jobs through the DigImg runner as a shortcut.

## Google Search Central recheck — 2026-12-31

Official sources checked in this continuation:

- Search Central documentation changelog: the latest 2026 documentation entry surfaced is Dec 11, about UGC Fresh Data Program eligibility for forums/Q&A. It is not applicable to DigDevBox's utility/tool pages. Dec 7 sitemap guidance on W3C Datetime time zones and XML syntax remains general hygiene; do not invent `lastmod` values.
- JavaScript SEO basics: Google processes JS pages through crawling, rendering and indexing; unique descriptive titles/snippets, consistent canonical URLs and prerendering where useful remain applicable.
- Search Essentials: helpful, reliable, people-first content, descriptive wording, crawlable links and correct technical controls remain the fundamentals.
- AI optimization guide: use the same foundational SEO; make the page genuinely useful, technically accessible and factually clear. No AI-only schema, `llms.txt`, artificial chunking or separate parallel AEO architecture is warranted.
- Search Central 2026 year-end recap (Dec 29) consolidates the year's AI optimization, crawling and ranking documentation changes. It does not justify a new DigDevBox SEO subsystem.
- Community discussions are diagnostic anecdotes, not policy or evidence about DigDevBox. Do not use indexing anecdotes to justify repeated submissions, artificial freshness or bulk indexing requests.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/blog/2026/12/thank-you-2026

## Product competitiveness and user trust

- Recent JSON Formatter review remains the concrete existing-route product-truth opportunity: source accepts JSON5; key sorting defaults on; raw input and preferences persist in browser localStorage. The current page copy conflicts with parts of that behavior. Do not edit frozen copy before #787 and formal clearance.
- Competitor task patterns identified in the existing review include actionable parse diagnostics, large/deep payload navigation, path/query extraction, diff, sorting, size comparison and privacy/persistence clarity. These are product affordances observed on public competitor pages, not verified customer reviews or DigDevBox demand.
- Keep the focused JSON Formatter distinct from advanced JSON Workspace. Do not copy a competitor's entire feature set or create thin SEO routes. A future bounded improvement should be selected from an existing route with a source-backed task gap and a testable acceptance contract.

## Commercialization boundary

- Every tool remains free. Affiliate referrals are optional monetization, not paid feature gating.
- Existing candidate research and fact-safe outreach templates are in `docs/seo/commercialization/`. DigitalOcean's live application click-through was verified to Awin; Zoho Catalyst remains a separate candidate. Awin / impact.com marketplace capability does not prove a specific qualified-lead advertiser offer or publisher acceptance.
- No partner application, email, affiliate link, tracking, CTA, lead form or user-data transfer is live.
- Future leads must be separate, optional, user-initiated submissions to a named recipient, with minimal exact fields, stated purpose, clear revocable consent and retention rules. Never derive leads from tool inputs, credentials, files, API payloads, browser storage or saved workspaces.
- Affiliate/lead activation remains behind the release, privacy and formal-copy gates.

## Next execution order

1. Keep #730 fail-closed until the next natural Main application deployment provides paired transition evidence; do not manufacture a deployment.
2. Continue #787's remaining source-to-UX mapping and test design; stage the single integrated remediation without publishing frozen legal copy.
3. When release and formal-copy gates clear, implement the coordinated JSON Formatter truth/privacy/clear-reset batch with EN/ZH parity and exact-SHA acceptance.
4. Obtain the owner-side evidence required by #196 before any AdSense/CMP action.
5. After Main's gates are closed, proceed to sister-site SEO in a separately scoped sequence.

## Status and exclusions

This is a documentation-only checkpoint. No application source, public/legal copy, route, keyword map, canonical, robots, sitemap, Production, Cloudflare, DNS, consent, ads, tracking or partner configuration changed. No partner outreach, local WSL execution, Production acceptance, Google crawling/indexing or commercial revenue is claimed.
