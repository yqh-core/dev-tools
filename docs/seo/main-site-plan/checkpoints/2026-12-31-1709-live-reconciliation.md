# DigDevBox Main SEO live reconciliation — 2026-12-31 17:09 +08

## Scope and operating contract

- Main only: `yqh-core/dev-tools` / `https://digdevbox.com/`. Sister-site SEO remains queued until Main release, privacy and publisher-readiness gates are closed.
- Preserve 121 canonical tool routes / 26 task clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, 116 primary keyword records + 5 intentional aliases, English-first single-URL architecture, S1–S12 / S1′ public-copy freeze and all-free/local-first product model.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed or used.

## Exact GitHub state

- Current documentation Main HEAD: `03d391c45fb95dca0711105c78779bb570bd782a` (index commit for the 16:58 checkpoint).
- PR #1008 merged as `8f57d221d337c691d5c73afcaf12628620b6bcf0`; exact PR-head CI #52935211931 and Verify #52935211866 passed.
- Post-merge push CI #52935573412 and Verify #52935573355 completed. On the subsequent current Main HEAD, docs-only classifier and Build passed; application CI, Main validation and API Studio validation were skipped by docs-only classification.
- Production smoke, homepage visual, wait-for-deploy and SEO crawl jobs were skipped. Cloudflare Pages checks for `coderkit` and `apistudio` are separate Preview deployments and do not constitute Main Production acceptance.
- Keep documentation HEAD separate from the recorded application/Production source baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`. No application deployment, fresh Production crawl, browser acceptance or Google indexing is implied.

## Google Search Central review — 2026-12-31

- The live Search Central changelog's latest 2026 documentation entry is Dec 11 (UGC Fresh Data Program eligibility for forum/Q&A platforms; not applicable to DigDevBox's developer-tool pages).
- Google's Dec 29 year-end recap does not create a new AI-only ranking or implementation requirement.
- Preserve ordinary Search fundamentals: useful, accurate task-solving content; crawlable internal links; unique titles/snippets; consistent canonical signals; accessible rendered content; truthful sitemap data; meaningful HTTP status codes.
- JavaScript discovery remains crawl → render → index. Original and rendered canonical signals must agree. Do not add an initial-HTML `noindex` to pages intended for indexing.
- Sitemap submission is a discovery hint, not an indexing guarantee. Only emit `lastmod` for significant, verifiable changes; the current Main sitemap does not emit it, so no synthetic timestamp or rewrite is justified.
- Community threads remain qualitative diagnostic context, not ranking rules. No mass page expansion, AI-only schema, `llms.txt`, repeated sitemap submission or bulk index request is justified.

## WSL2 and execution boundary

- Main runbook: `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`, owner-local WSL2 Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, frozen lockfile and lockfile-matched Playwright/Chromium.
- The connected `yqh-core` inventory exposes 18 repositories; no separate WSL-named environment repository was identified. This does not mean the owner's open-source WSL environment does not exist.
- DigImg's `digimg-wsl2` runner is repository-scoped and must not be reused for Main.
- This connector cannot execute the owner's local shell. No WSL command, local test, browser run or probe is claimed. Exact-SHA owner-run evidence must remain distinct from GitHub checks and Production acceptance.
- Main is a public repository; standard GitHub-hosted Actions compute is free. WSL remains useful for owner-controlled local validation, not as a means to bypass GitHub API/secondary limits or repository permissions. Do not reroute workflows or change runner security merely to avoid a non-applicable public-repo compute charge.

## Current hard gates

- **#730 OPEN / fail-closed:** Production Crawl last accepted 260/260 in-scope HTTP 200 and homepage visual #627 is CLOSED at 8/8. Neither proves deployment-transition Googlebot/browser build-marker parity. Only paired before/during/after probes at the next natural Main application deployment, Windows system-proxy and owner-local WSL2 direct paths, with Preview separate, qualify. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
- **#787 OPEN:** one integrated source-to-network/local-storage inventory, clear/reset UX, point-of-use disclosures, regression coverage and EN/ZH privacy-policy reconciliation after the release gate and formal S1–S12 / S1′ copy clearance. Browser-local persistence is not server upload; masked plaintext credentials are not encryption. Never transfer tool inputs, code, JSON, credentials, files, API requests/responses, browser storage or saved workspaces to partners.
- **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites approval, Policy Center including Regulatory/TCF issues, and Privacy & Messaging / certified-CMP evidence remain required. ads.txt authorization and analytics-only GA4 consent do not prove publisher approval or advertising consent. No ad, CMP, consent or review-request change.
- All tools remain free. Affiliate/CPL/lead-generation candidates and fact-safe email drafts remain research only. No partner is approved; no application/email/link/form/tracking/CTA is live. Any future lead must be a separate optional user-initiated submission to a named recipient with exact fields, purpose, retention/deletion and revocable consent. Never sell or forward tool inputs or saved workspaces.

## Next sequence

1. Keep #730 fail-closed until the next natural Main application deployment supplies qualifying transition evidence.
2. Complete #787 as one integrated privacy/product-truth batch after release and formal copy clearance.
3. Obtain owner-side #196 publisher/CMP evidence before any advertising action.
4. After those gates, select one bounded existing-route product-quality improvement from the competitor/user-pain-point matrix and validate task completion, reliability, mobile/accessibility and first-use clarity.
5. Keep sister-site SEO execution queued until Main closeout.

## Change log

Documentation-only checkpoint. No application source, public/legal copy, routes, canonical, robots, sitemap output, Production, Cloudflare, DNS, analytics, consent, ads, partner accounts, billing, runner configuration or user data changed. No traffic/Search Console data accessed, no local WSL execution claimed and no partner outreach performed.
