# DigDevBox Main SEO continuation — 2026-12-31 17:50 +08

## Scope and verified repository state

- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://digdevbox.com. Sister-site SEO remains queued until Main closeout; do not spread the current release gates across other sites.
- Current documentation Main HEAD: `3dd62cce602429b1a0b38fe7168e928ad23eb11a` (PR #1010 merged). This is documentation-only.
- Latest recorded application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. No new application deployment or Production acceptance is implied by docs commits.
- PR #1010 is merged. The latest docs checkpoint is 17:27; this 17:50 reconciliation adds current Google source verification and corrects the WSL runner scope.
- Preserve six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 121 canonical routes / 26 keyword clusters, 116 primary keyword records + 5 aliases, 30% guide-novelty safeguard, English-first single-URL architecture and S1–S12 / S1′ public-copy freeze.

## WSL2 / self-hosted runner boundary (important correction)

- The accessible owner repository inventory contains 18 repositories. The WSL-related implementation evidence is in `yqh-core/digimg`, Issue #114: owner-local Windows 11 + WSL2 Ubuntu 24.04, with a repository-scoped `digimg-wsl2` self-hosted runner.
- That runner is registered to DigImg, not `yqh-core/dev-tools`; it cannot be treated as a shared Main runner. The Main runbook `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` remains the exact-SHA local validation route (Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright).
- A local WSL run bypasses hosted compute only for commands run locally. A self-hosted runner can avoid hosted-runner compute for jobs routed to that registered runner, but it does not bypass GitHub REST/GraphQL API quotas, secondary rate limits, artifacts/cache limits, or repository permissions.
- This GitHub connector cannot execute the owner's WSL shell or register a new Main runner. No WSL command, Main local test, runner registration, workflow change or Production test is claimed. Do not route Main jobs to the DigImg runner or weaken repository isolation. A Main-specific runner would require a separate Main-scoped registration and deliberate workflow/security review.

## Acceptance gates and current disposition

### #730 — Production build-marker parity
- OPEN / fail-closed. Production Crawl remains separately recorded PASS (260/260 in-scope HTTP 200); homepage visual remains separately CLOSED (8/8 across 320, 360, 390 and 1440 widths).
- Owner-supplied WSL steady-state sample (64/64) does not test a deployment transition. No new Main application deployment is established by the documentation-only PR #1010.
- Next qualifying evidence remains paired before/during/after probes at the next natural Main application deployment from Windows proxy and WSL2 direct paths, with timestamp, UA, status, final URL, build SHA, body hash/length, CF-Ray, cache headers and response time. Preview must remain separate.
- No dummy deployment, forced hosted rerun, cache purge, Cloudflare/DNS/Pages mutation, user-agent blocking or weakened assertion.

### #787 — Privacy and browser-persistence truth
- OPEN. Source-level progress is not closure. The 58-key / 31-module persistence matrix and network-path map are evidence inputs, not browser-runtime, provider-retention, Production or policy acceptance.
- Complete the integrated inventory, clear/reset UX, point-of-use disclosures, coordinated EN/ZH privacy/FAQ/footer/About copy, source-driven regression tests, exact-SHA validation and Production verification only behind release and formal copy gates.
- Keep S1–S12 / S1′ frozen; no piecemeal legal/public-copy edits.

### #196 — AdSense / publisher / consent
- BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center, Privacy & Messaging and Google-certified CMP evidence. No account-side evidence is available in the repository record that would justify review, ad-placement or consent changes.
- No ad code, Auto ads, CMP, review request or publisher configuration change.

## Google Search Central and Community review — 2026-12-31

- Official changelog: latest December 2026 documentation update is Dec 11 (UGC Fresh Data Program eligibility for forum/Q&A platforms); not applicable to DigDevBox developer-tool pages. Dec 7 sitemap guidance on timezone-qualified `lastmod` and valid XML remains relevant. Source: https://developers.google.com/search/updates
- Google's AI optimization guide reiterates that foundational SEO remains applicable to AI Overviews / AI Mode; prioritize useful, distinctive, accurate, people-first content and a crawlable technical structure. Technical eligibility does not guarantee crawling, indexing or serving. No special `llms.txt`, AI-only schema or artificial chunking is required. Source: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google's JavaScript SEO guide confirms crawl → render → index stages; initial HTML and rendered content both matter, and prerendering remains useful for speed and crawler compatibility. Keep canonical values consistent between original and rendered HTML. Source: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Recent Search Central Community discussions (Dec 12–29) reinforce that “Discovered – currently not indexed” can mean Google has not crawled a URL yet and crawl prioritization may be involved; successful HTTP 200, sitemap processing and a live test do not guarantee indexing. Product Expert answers are useful diagnostic context, not official ranking policy. Do not respond with mass manual indexing requests or artificial lastmod changes. Sources: https://support.google.com/webmasters/thread/481090923 and https://support.google.com/webmasters/thread/482827204
- No change to the existing route/keyword architecture is justified by this documentation/community review. Improve meaningful internal discovery and distinct task value only when a specific route-level gap is evidenced.

## Product / differentiation and commercial guardrails

- Continue differentiating through free, browser-based, focused developer workflows: low-friction first use, no forced account/cloud, privacy clarity, portability/import fidelity, large-input reliability, mobile accessibility and actionable errors. These are qualitative competitor/user-pain themes, not measured demand or proof of ranking opportunity.
- Keep the next product batch bounded to an existing route after the release/privacy gates; current plan prioritizes `/json-prettify/` with real task completion, edge cases, format compatibility, error recovery, mobile and accessibility acceptance. No route expansion for page count.
- All tools remain free and local-first. Future affiliate/qualified-lead partnerships must be separate, optional, user-initiated and transparent. Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces. No partner email, affiliate application, tracking CTA or lead form has been activated.
- Ad monetization remains subject to independent publisher/CMP approval. Affiliate programs are not selected merely because they appear in a shortlist; verify program availability, geography, terms and fit before outreach.

## Next sequence

1. Keep #730 fail-closed until a natural Main application deployment provides the paired transition evidence; do not manufacture a deployment.
2. Keep #787 open and finish the integrated source-to-UX-to-EN/ZH-to-regression batch behind the release/formal-copy gates.
3. Keep #196 blocked until the owner-side publisher/CMP evidence is supplied.
4. Then implement one bounded existing-route product-quality batch on `/json-prettify/`, measuring task completion and regressions locally rather than consulting traffic.
5. Only after Main closeout resume SEO commercialization work on sister sites.

## Explicit exclusions for this checkpoint

No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed. No application source, public/legal copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, consent, ads, partner setting or user data changed. No WSL execution or runner registration claimed.
