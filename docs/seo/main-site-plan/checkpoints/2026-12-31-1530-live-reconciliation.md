# DigDevBox Main SEO continuation — 2026-12-31 15:30 +08

## Scope and source of truth

Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. This is a documentation reconciliation, not an application release.

- Live documentation Main at inspection: `ca716516f367c4e88a8f70ac8f973a4f3534b0ba` (PR #1000 merged).
- PR #1000's documentation changes correct the Search Central changelog year. The current Main push checks `52922711998` (CI) and `52922712012` (Verify) completed SUCCESS. Docs-only classification means Main application validation, Production smoke/deploy wait, homepage visual and SEO crawl were skipped; these checks do not establish fresh application or Production acceptance.
- Keep the application/Production source baseline separate: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Last recorded Production Crawl acceptance remains 260/260 in-scope HTTP 200. Homepage visual Issue #627 remains CLOSED, 8/8. Deployment-transition marker parity Issue #730 remains OPEN / fail-closed.

## WSL2 execution boundary

- The owner-local environment is WSL2 Ubuntu 24.04. Main's runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`, pinned to Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright and detached exact-SHA checkout.
- The DigImg `digimg-wsl2` self-hosted runner is repository-scoped; do not reuse it for Main.
- This GitHub connector can inspect and update GitHub but cannot execute the owner's local shell. No WSL command, local test or local acceptance is claimed in this checkpoint. Local WSL bypasses hosted compute for that execution, not GitHub API quotas or status-check requirements.

## Google Search Central review

Checked the live [Search Central documentation updates](https://developers.google.com/search/updates), [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), and [2026 year-end recap](https://developers.google.com/search/blog/2026/12/thank-you-2026).

- The latest item listed under **December 2026** on the documentation updates page is Dec 11, about UGC Fresh Data Program eligibility for forum/Q&A platforms; it does not apply to DigDevBox.
- The Dec 7, 2026 sitemap clarification is relevant: keep XML valid, avoid typographic curly quotes in hand-authored XML, and use a timezone-qualified W3C Datetime when a time is included in `lastmod`. Update `lastmod` only for substantive page changes.
- JavaScript canonicalization and `noindex` clarifications dated Dec 17 and Dec 15 are **2025** items, not 2026. Preserve original-HTML/rendered canonical consistency, crawlable anchor links, meaningful HTTP statuses and the existing pre-rendering architecture.
- Google's AI optimization guidance reinforces foundational SEO, indexability and useful, accurate, original content. It does not justify an AI-only schema layer, `llms.txt`, artificial chunking, a parallel AEO system, mass URL submission or route expansion.
- Community sitemap discussions remain anecdotal. Do not treat repeated sitemap submission or URL Inspection requests as a substitute for internal discovery and page usefulness.

## Product and trust direction

Qualitative developer-tool research already recorded in Issue #64 and the SEO plan points to low-friction task completion, privacy clarity, no forced account/cloud, portability, import/export fidelity, large-input reliability and actionable errors. These are qualitative signals, not measured demand, rankings or market share.

Keep the product free, browser-first and focused. Be exact about in-memory processing, browser persistence, first-party relays and external network destinations. Do not publish blanket "never stored" or "never leaves your device" claims while Issue #787's source-to-copy discrepancies remain unresolved. Do not pursue full Postman/Bruno parity or add pages merely to increase route count.

## Active gates and sequence

1. **Issue #730 — OPEN / fail-closed.** Capture paired before/during/after marker evidence only at the next natural Main application deployment. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
2. **Issue #787 — OPEN.** Complete one integrated source-to-data-flow, clear/reset UX, point-of-use disclosure, regression and EN/ZH Privacy/FAQ/About reconciliation only after release and formal S1–S12 / S1′ copy clearance. No piecemeal legal-copy edits.
3. **Issue #196 — BLOCKED / UNKNOWN.** Obtain owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence before any review, ad placement or consent action. ads.txt authorization is not site approval.
4. After these gates, select one bounded improvement on an existing route. Preserve 121 canonical routes / 26 clusters, 116 primary keyword records + 5 aliases, six-video method v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture and S1–S12 / S1′ freeze.
5. Keep affiliate / qualified-lead work at research and draft-preparation stage. DigitalOcean/CJ and Zoho Catalyst are candidates, not approved partners; no application, outreach, tracking link or lead form is live. Never sell or transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces. Any future referral must be separate, optional, user-initiated, minimal, disclosed and revocable.
6. Sister-site SEO remains queued until DigDevBox Main closeout.

## Explicit exclusions

No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data was accessed. No application source, public/legal copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, runner, billing, consent, AdSense, partner configuration or user data changed.
