# DigDevBox Main SEO continuation — 2026-12-31 19:23 +08

## Scope and source-of-truth

- Continue DigDevBox Main only: `yqh-core/dev-tools` / `https://digdevbox.com`. Sister-site SEO remains queued until Main's release, privacy and publisher-readiness gates close.
- Preserve the six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 121 canonical routes / 26 task clusters, 116 primary keyword records + 5 aliases, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ copy freeze and all-free/local-first.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data was accessed or used.
- No app source, public/legal copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, CMP, AdSense or partner configuration changed in this checkpoint.

## Exact GitHub state

- Current documentation Main HEAD: `e17c390dfed33f4c5c1aedcb38671ec6e3273ffd` (PR #1016 merged).
- Current recorded application / Production source baseline: `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Keep these identities separate; recent SEO commits are documentation-only and do not establish a new app release, Production acceptance or Google indexing.
- Existing SEO source of truth: Issue #64 and `docs/seo/main-site-plan/{README.md,MASTER-PLAN.md,BATCH-PLAN.md}`. No parallel SEO plan.
- Current key gates:
  - **#730 OPEN / fail-closed:** Production crawl last accepted 260/260 in-scope HTTP 200; homepage visual #627 closed at 8/8. Deployment-transition Googlebot/browser build-marker parity remains unproven. Wait for the next natural Main application deployment and capture paired before/during/after evidence from Windows proxy and owner-local WSL2 direct paths; Preview remains separate. No dummy deploy, forced rerun, cache purge or weakened assertion.
  - **#787 OPEN:** integrate source-to-data-flow inventory, browser persistence, clear/reset, point-of-use disclosure, EN/ZH policy and regression coverage only after release and formal copy clearance. JSON Formatter accepts JSON5 while public copy says comments are rejected; recursive key sorting defaults ON while copy implies original order; raw input and preferences persist in localStorage. These are product-truth/privacy discrepancies, not evidence of server upload. No piecemeal public/legal copy edits.
  - **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites approval, Policy Center and Privacy & Messaging / certified-CMP evidence remain unavailable. ads.txt and GA4 analytics consent are not proof of publisher approval or advertising consent. No review request, new ad placement or CMP mutation.
- The 19:22 affiliate recheck is newer than the prior 19:18 checkpoint and is recorded below; keep applications and outreach unsent.

## Google Search Central — live official guidance checked 2026-12-31

Official changelog: https://developers.google.com/search/updates

- Latest 2026 changelog entry is **Dec 11** (UGC Fresh Data Program eligibility for forums/Q&A); not applicable to DigDevBox utility pages.
- **Dec 9** explicit-video-file crawling guidance is not applicable to this site.
- **Dec 7** documentation port confirms: when sitemap `<lastmod>` includes a time, include a W3C Datetime timezone offset; use only a truthful significant-change date; avoid curly quotes in hand-authored XML; and understand how redirects to robots.txt-blocked URLs are reported.
- **Dec 2** consolidates AI feature documentation into the AI optimization guide and adds attribution/factuality and generative-AI controls. This does not create a requirement for `llms.txt`, AI-only schema, artificial chunking or a parallel SEO system.
- **Dec 1** Search Console generative-AI reporting documentation is not a reason to inspect traffic; the user's no-analytics boundary remains binding.
- JavaScript canonical and noindex clarifications are dated **Dec 17 and Dec 15, 2025**, not 2026. Preserve initial-HTML/rendered canonical consistency; do not rely on JavaScript to remove an initial-HTML `noindex` directive for a page intended to be indexed.
- Google sitemap guidance: list fully-qualified canonical URLs intended for Search; `lastmod` must be accurate and reflect significant changes; sitemap submission is a hint, not a crawl/index guarantee. HTML sitemaps can aid navigation but cannot be submitted as a sitemap in Search Console. Avoid repeated unchanged submissions and synthetic date churn.
- Nov 27 sitemap clarification: nested sitemap index files are unsupported; HTML sitemaps are not a Search Console submission format. Nov 24 404 guidance should be applied to removed URLs: don't redirect all 404s to the homepage or block 404s in robots.txt; remove obsolete URLs from sitemaps and use appropriate status/redirect behavior.
- Community threads are troubleshooting anecdotes, not Google policy. Use them only when they add a reproducible diagnostic hypothesis, never as proof of a site-specific cause.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/help/crawling-index-faq
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors

## All-free commercialization — corrected partner facts

- **DigitalOcean:** the live official affiliate page's actual application link currently resolves to Awin, although nearby page text still says CJ. The page advertises 10% monthly commission for 12 months on referred new paying customers. Treat the Awin destination as the current observed route, but verify final eligibility, attribution window, payment and tax terms inside the publisher application before applying or publishing links. Official page: https://www.digitalocean.com/affiliates
- **Zoho Catalyst:** separate direct program; current official terms describe 15% of eligible Catalyst invoice value for two years, a 90-day cookie and a $100 payout threshold. Referral must deploy to production and pay; same data-center requirement applies. This is conversion-based affiliate revenue, not raw lead resale. https://catalyst.zoho.com/affiliate-program.html
- **ManageEngine:** official affiliate information describes $100 or 15% of sale value (whichever is higher); a new customer must sign up within 15 days of the affiliate click and payout follows customer payment. This is qualified customer-conversion referral, not verified pure CPL. https://www.manageengine.com/affiliate/
- No pure pay-per-lead offer has been verified in this research. Do not describe CPS/customer-conversion commission as pay-per-lead. Prefer disclosed contextual affiliate referrals when a useful tutorial genuinely fits the product.
- Keep tools and features free. Never sell or forward tool inputs, code, credentials, files, request bodies, headers, tokens, browser storage or saved workspaces. Any future lead transfer must be a separate optional, user-initiated action with a named recipient, precise purpose, minimal disclosed fields, retention/deletion terms, affirmative consent and a revocation path.
- No partner application, email, link, CTA, tracking, lead form or data transfer is live. Existing outreach remains NOT SENT.

## WSL and execution boundary

- Main's owner-local WSL2 Ubuntu 24.04 exact-SHA runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright).
- Connected GitHub inventory exposes 18 repositories; no separate open-source WSL environment repository was positively identified. `netparse-ops-lab` is a separate network-operations product, not evidence of the WSL environment repo.
- This GitHub connector cannot execute the owner's local WSL shell. No WSL command or test is claimed. Local WSL can run exact-SHA validation without a hosted runner; it does not bypass GitHub REST/GraphQL API limits or create a GitHub check. Do not re-route the DigImg-scoped `digimg-wsl2` runner to Main.

## Next execution sequence

1. Preserve #730 fail-closed and capture the deployment-transition evidence only at the next natural Main app deployment.
2. Keep #787 as one integrated implementation + source inventory + clear/reset + point-of-use disclosure + EN/ZH policy + regression batch after release and formal copy clearance.
3. Obtain owner-side #196 publisher / Policy Center / certified-CMP evidence before any AdSense review or ad-serving action.
4. Once those gates clear, ship one bounded existing-route improvement with exact-SHA validation; JSON Formatter remains the leading product-truth candidate, with JSON Workspace retaining the advanced tree/query/schema workflow.
5. Reassess partner eligibility when there is a defensible audience/intent fit and privacy readiness; keep partner outreach unsent until then.
6. Resume sister-site SEO only after Main closeout.

This checkpoint is documentation-only. It does not claim application validation, Production acceptance, Google indexing, partner approval, lead revenue or local WSL execution.
