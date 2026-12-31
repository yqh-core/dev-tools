# Live Main SEO reconciliation — 2027-01-01 03:35 +08

## Scope and evidence boundary

DigDevBox Main only. This checkpoint reconciles the live GitHub state and current Google Search Central guidance. No GSC, GA4, traffic, click, impression, ranking, search-volume, ad-performance or revenue data was accessed. No application source, public/legal copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, consent, ads, partner outreach, tracking or user-input transfer was changed.

## GitHub state

- Repository: `yqh-core/dev-tools`.
- Exact documentation `refs/heads/main` observed: `630d48a71b0ea19c6fcd3e9d471193bb2b409299`.
- PR [#1036](https://github.com/yqh-core/dev-tools/pull/1036) is merged as `630d48a`; its exact PR-head CI and Verify succeeded. The post-merge check set was inspected separately.
- Post-merge docs-only classification succeeded. Production homepage visual, Production crawl and other app-specific jobs were skipped by the docs-only path; the independent Cloudflare Pages API Studio deployment check was still in progress at inspection. These are not new application/Production acceptance results.
- Keep the last recorded application/Production source baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13` separate from documentation HEAD.
- Preserve 121 canonical routes, 26 clusters, 116 primary keyword records + 5 aliases, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ freeze and all-free/local-first positioning.

## Google Search Central guidance recheck

Official pages reviewed:
- Search Essentials: https://developers.google.com/search/docs/essentials
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Page indexing report guidance: https://support.google.com/webmasters/answer/7440203

Decision for DigDevBox:
- Keep crawl → render → index as distinct stages; server-rendered/pre-rendered initial HTML remains useful, and initial/rendered canonical values must stay consistent.
- Preserve crawlable internal `<a href>` links, accurate HTTP status, canonical/sitemap alignment and meaningful task-specific page content.
- Google emphasizes helpful, unique, reliable, people-first content; no new route expansion, thin templated pages, mass `lastmod` refresh, repeated sitemap submission, `llms.txt` or AI-only schema layer is justified.
- Sitemap submission is a discovery hint, not an indexing guarantee. Not every known URL should be indexed; the objective is that every intended canonical page is technically eligible, discoverable and genuinely useful.
- Spam policies explicitly cover doorway abuse, scaled low-value content and site-reputation abuse. Affiliate links themselves can be used appropriately, but must not turn the site into a third-party content doorway.

## Product and privacy closeout gates

- **#730 — OPEN / fail-closed.** Production crawl 260/260 and homepage visual #627 8/8 are separate accepted evidence. Wait for the next natural Main application deployment to collect paired before/during/after Production build-marker evidence. No dummy deployment, cache purge, weakened assertion or manual hosted rerun.
- **#787 — OPEN / integrated batch required.** Reconcile actual product data flows, browser persistence, clear/reset UX, point-of-use disclosures, shared footer and EN/ZH privacy wording with regression coverage. Preserve S1–S12 / S1′ freeze until formal copy/release clearance; do not make piecemeal public/legal edits.
- **#196 — BLOCKED / UNKNOWN.** Require owner-side AdSense Sites approval, Policy Center (including regulatory/TCF issues), and Privacy & Messaging / certified-CMP evidence. ads.txt authorization, publisher script presence and analytics consent do not prove site approval or advertising consent. No review request, Auto ads or CMP mutation.

## WSL and repository inventory

- The connected owner inventory currently returns 18 repositories; repository search for a WSL-named project did not identify the newly mentioned open-source environment. This does not prove it is absent elsewhere; its exact repository URL is still required for source/security review.
- Main's existing runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, exact-SHA validation).
- This connector cannot execute the owner's local WSL shell. No local execution or WSL test is claimed. Local WSL can reduce Hosted Runner dependence but cannot bypass GitHub REST/GraphQL API or secondary rate limits. Do not reuse DigImg's repo-scoped runner for Main.

## Commercialization boundary

- Keep all tools free and Main-first. Affiliate candidates remain research-only; no partner application, email, tracking link or referral form is live.
- Prefer disclosed, context-relevant affiliate recommendations inside genuinely useful original tutorials, not generic affiliate pages.
- Any future lead referral must be separate, optional, user-initiated, explicit about the named recipient/purpose/exact fields, minimal, revocable and covered by retention/deletion and legal review. Never transfer code, JSON, credentials, request data, uploaded files or browser storage.
- Keep sister-site SEO queued until Main closeout.

## Next execution order

1. Maintain #730's fail-closed deployment-transition gate and capture evidence only at the next natural Main app deployment.
2. Complete the #787 integrated source-to-UX inventory and implementation plan; do not publish frozen legal copy before formal clearance.
3. Obtain the exact owner-side evidence required by #196.
4. Then ship one bounded, evidence-backed improvement to an existing Main route, with product acceptance, crawlable initial HTML, responsive/accessibility coverage and exact-SHA validation.
5. Update this plan only with verifiable outcomes; keep docs-only checks separate from app and Production acceptance.
