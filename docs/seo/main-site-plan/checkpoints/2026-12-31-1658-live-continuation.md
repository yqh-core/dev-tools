# DigDevBox Main SEO continuation — 2026-12-31 16:58 +08

## Scope and operating boundary

- Main only: `yqh-core/dev-tools` / `https://digdevbox.com/`. Sister-site SEO remains queued until Main closeout.
- Preserve 121 canonical tool routes / 26 task clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ public-copy freeze and all-free/local-first product model.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

## GitHub reconciliation and action taken

- PR [#1008](https://github.com/yqh-core/dev-tools/pull/1008) exact head `4e42a36edf87a1dbdf49f68af90358d19b386761` had PR-head CI run #52935211931 and Verify run #52935211866 both terminal SUCCESS.
- Merged PR #1008 using squash with expected-head protection. Merge SHA: `8f57d221d337c691d5c73afcaf12628620b6bcf0`.
- Post-merge push CI #52935573412 and Verify #52935573355 were IN_PROGRESS at this checkpoint. Do not claim post-merge validation until both are terminal SUCCESS.
- PR #1008 changed documentation only: SEO README and this continuation record. It did not change application code, public/legal copy, routes, canonical, robots, sitemap output, Production, Cloudflare, DNS, analytics, consent, ads, partner accounts, billing, runners or user data.
- Keep documentation HEAD separate from the recorded application/Production source baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`. A documentation merge does not imply a new application deployment, Production crawl, browser acceptance or Google indexing.

## Current Google Search Central guidance

- The Search Central documentation updates page currently lists Dec 11, 2026 as its latest December documentation update. The UGC Fresh Data Program changes concern forum/Q&A publishers and do not apply to DigDevBox's developer-tool pages.
- Google's Dec 29, 2026 year-end Search Central blog recap points back to the December AI-search guidance and updated documentation; it does not establish a new AI-only technical requirement for DigDevBox.
- Continue to apply ordinary Search fundamentals: useful, accurate, people-first task content; crawlable internal links; unique descriptive titles/snippets; consistent canonical signals; accessible rendered content; and valid sitemap data. Do not add mass-generated pages, AI-only schema, or `llms.txt` as a substitute for product value.
- Google's JavaScript guidance distinguishes crawling, rendering and indexing. Keep original-HTML and rendered canonical values aligned; do not put an original-HTML `noindex` on pages intended to be indexable.
- Sitemap submission remains a discovery hint, not an indexing guarantee. `lastmod` should only be emitted for significant, verifiable changes; do not add synthetic timestamps.
- Google Search Central Community discussions are diagnostic context, not ranking rules. Prefer source-backed reproduction and product-specific evidence over anecdotes.

## WSL2 execution and quota boundary

- The repository's exact-SHA Main runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`: Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, frozen lockfile and lockfile-matched Playwright/Chromium.
- The runbook's purpose is local validation when hosted compute is unavailable or a local reproduction is useful. It explicitly does not register a runner, change workflows, secrets, billing, Cloudflare or DNS.
- The runbook also records that this public repository's standard GitHub-hosted Actions compute is free and that WSL does not bypass GitHub REST/GraphQL API rate limits, secondary limits, repository restrictions or artifact/cache storage limits. Do not move Main workflows to WSL solely to save public-repository Actions compute.
- The connected repository inventory exposes 18 `yqh-core` repositories; it does not identify a separate WSL repository. The Main WSL2 environment is owner-local Ubuntu 24.04. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused for Main.
- The GitHub connector cannot execute the owner's local shell. No WSL command, local test or probe is claimed in this session. Owner-run evidence must record exact SHA, clean worktree, environment versions, complete command logs and final status; it remains distinct from GitHub checks and Production acceptance.

## Main release, privacy and monetization gates

- **#730 OPEN / fail-closed:** last recorded Production Crawl remains 260/260 in-scope URLs HTTP 200 and homepage visual #627 remains CLOSED 8/8, but neither closes deployment-transition Googlebot/browser build-marker parity. Only paired before/during/after probes at the next natural Main application deployment, using Windows system-proxy and WSL2-direct paths with Preview separate, qualify. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
- **#787 OPEN:** complete the source-to-network/local-storage inventory, clear/reset UX, point-of-use disclosures, regression checks and EN/ZH privacy-policy reconciliation as one integrated batch after the release gate and formal S1–S12 / S1′ copy clearance. Browser-local persistence is not server upload; plaintext/masked credentials are not encrypted. Never transfer tool inputs, code, JSON, credentials, files, API requests/responses, browser storage or saved workspaces to lead partners.
- **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites approval, Policy Center including Regulatory/TCF issues, and Privacy & Messaging / certified-CMP evidence remain necessary. ads.txt authorization and analytics-only GA4 consent do not prove publisher approval or advertising consent. No ad/CMP/consent/review-request changes.
- All tools remain free. Organic Search remains the acquisition strategy. Affiliate/CPL/lead-generation candidates and drafts remain research only; no partner is approved, no application/email/link/form/tracking/CTA is live, and no lead-data transfer is authorized. Any future lead flow must be a separate optional user-initiated submission to a named recipient, with exact fields, purpose, retention/deletion and revocable consent.

## Next sequence

1. Reconcile post-merge CI/Verify for `8f57d221d337c691d5c73afcaf12628620b6bcf0`; classify docs-only checks accurately.
2. Preserve #730 until the next natural Main application deployment yields the paired transition evidence.
3. Complete #787 only after release and formal copy clearance; keep user content out of any partner flow.
4. Obtain owner-side #196 publisher/CMP evidence before any advertising action.
5. After those gates, select one bounded existing-route product improvement from the competitor/user-pain-point matrix and validate task completion, reliability, mobile/accessibility and first-use clarity.
6. Keep sister-site SEO execution queued until Main closeout.

## Change log

Documentation-only continuation. No application source, public/legal copy, routes, canonical, robots, sitemap output, Production, Cloudflare, DNS, analytics, consent, ads, partner account, billing, runner configuration or user data changed. No traffic/Search Console data accessed, no local WSL execution claimed and no partner outreach performed.
