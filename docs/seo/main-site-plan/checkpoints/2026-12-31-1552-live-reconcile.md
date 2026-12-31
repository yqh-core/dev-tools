# DigDevBox Main SEO continuation — 2026-12-31 15:52 +08

## Exact repository state

- Repository: `yqh-core/dev-tools`, default branch `main`.
- Current documentation Main HEAD: `aa9de038e48a9e01423db4e654cc61d54a60b4fe`, PR [#1001](https://github.com/yqh-core/dev-tools/pull/1001) merged at 15:49 +08.
- PR #1001 changed only `docs/seo/README.md` and `docs/seo/main-site-plan/BATCH-PLAN.md`, adding the 15:30 checkpoint index. Its merge-SHA checks classify the change as docs-only; the Build job passed, while Main application validation, Production smoke, homepage visual and SEO crawl jobs were skipped. The API Studio Pages check was still in progress at inspection and is outside Main SEO scope.
- Application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Do not treat the documentation merge as an application release or new Production acceptance.
- Latest recorded Main Production Crawl acceptance remains 260/260 in-scope HTTP 200; homepage visual Issue #627 is CLOSED (8/8); Issue #730 remains OPEN / fail-closed.

## WSL2 execution and quota boundary

- The Main exact-SHA runbook is [WSL2_MAIN_SITE_LOCAL_VALIDATION.md](../../../operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md): Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright and a detached exact-SHA checkout.
- The related DigImg owner-local WSL2 environment record is [Issue #114](https://github.com/yqh-core/digimg/issues/114). Its environment setup was owner-reported ready for the DigImg candidate; that is not proof that the Main repository has been run through its full local acceptance suite.
- The connected GitHub interface can inspect and update repositories but cannot execute the owner's local WSL shell. This checkpoint claims no Main WSL command or local test.
- Local WSL can bypass hosted compute for a local run, but does not bypass GitHub API/GraphQL quotas, GitHub check requirements, artifact limits or Production deployment acceptance. Do not change workflow routing or reuse the DigImg-scoped runner for Main without a separate approved design and exact evidence.

## Google Search Central / method reconciliation

- The live Search Central documentation updates page currently lists Dec 11, 2026 as the latest item under December: UGC Fresh Data Program eligibility for forum/Q&A platforms. It does not apply to this developer-tool site.
- Dec 7, 2026 sitemap guidance applies: keep sitemap XML valid and use timezone-qualified W3C Datetime values when a time is included in `lastmod`; update `lastmod` only for substantive changes.
- JavaScript canonical / noindex clarifications dated Dec 15 and Dec 17 are 2025 entries, not 2026. Preserve route-specific canonical in initial rendered HTML, intentional app-shell noindex, crawlable anchor links, meaningful HTTP status codes and the existing pre-render architecture.
- Google's AI optimization guidance reiterates that core SEO remains applicable; prioritize original, accurate, people-first task value and clear technical structure. It does not justify a parallel AEO system, artificial content expansion, new schema solely for AI, mass URL submission or `llms.txt`.
- Continue six-video method v1.0 and SEO Growth Engineering Skill v1.0.6. Preserve 121 canonical routes / 26 clusters, 30% guide-novelty safeguard, English-first single-URL architecture and S1–S12 / S1′ copy freeze.

## Product-value and commercial direction

- Existing qualitative competitor research points to low-friction task completion, no forced account/cloud, portability, import/export fidelity, large-input reliability, actionable errors, privacy clarity and accessible mobile/keyboard workflows. These are qualitative observations, not measured demand or market share.
- Keep tools free and browser-first. Do not promise that all inputs are never stored or never leave the device while browser-persistence and relay paths remain under source-to-copy reconciliation.
- Issue #787 remains OPEN for one integrated source-to-data-flow, clear/reset UX, point-of-use disclosure, regression and EN/ZH policy batch after the release and formal copy gates.
- Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence. ads.txt authorization and an analytics-only GA4 consent gate do not establish AdSense approval or advertising consent.
- Affiliate / qualified-lead work remains research and draft preparation only. DigitalOcean/CJ and Zoho Catalyst are candidates, not approved partners. No application, email, tracking link or lead form is live. Any future referral must be separate, optional, user-initiated, minimal, disclosed and revocable. Never sell or transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces.

## Next action and release gates

1. At the next naturally occurring Main application deployment, capture the paired before/during/after Googlebot and browser build-marker probes required by Issue #730. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
2. After the release gate and formal S1–S12 / S1′ copy clearance, implement #787 as one integrated source + UX + EN/ZH + regression batch. Do not make piecemeal legal-copy edits.
3. Obtain owner-side #196 account evidence before any AdSense review, placement or consent change.
4. Then choose one bounded existing-route improvement from source-backed competitor pain points; do not expand routes or create thin content.
5. Keep sister-site SEO queued until Main closeout.

## Explicit exclusions

No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data was accessed. No application source, public/legal copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, runner, billing, consent, AdSense, partner configuration or user data changed.
