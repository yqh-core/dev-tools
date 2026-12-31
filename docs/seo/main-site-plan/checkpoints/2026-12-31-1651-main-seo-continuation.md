# DigDevBox Main SEO continuation — 2026-12-31 16:51 +08

## Scope and decision

- DigDevBox Main only: `yqh-core/dev-tools` / `https://digdevbox.com/`. Sister-site SEO remains queued until Main closeout.
- Preserve 121 canonical tool routes / 26 task clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ public-copy freeze and the all-free/local-first product model.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

## Live GitHub reconciliation

- PR [#1007](https://github.com/yqh-core/dev-tools/pull/1007) is **MERGED** at 2026-12-31 16:45 +08 (GitHub timestamp 08:45:15 UTC), merge commit `415c03bdc0c1ca52fb0777441ec3117b9070df20`.
- Exact PR-head `ci` and `verify` workflows completed SUCCESS. The merge-SHA push workflows also completed SUCCESS: CI run [#52933780866](https://github.com/yqh-core/dev-tools/actions/runs/52933780866) and Verify run [#52933780858](https://github.com/yqh-core/dev-tools/actions/runs/52933780858).
- This is a documentation-only merge. Docs-only classification skips product CI / Main Validation and does not constitute a new application build acceptance, Production deployment, Production crawl, browser acceptance or Google indexing.
- Keep application/Production source baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13` separate from documentation HEAD `415c03bdc0c1ca52fb0777441ec3117b9070df20`.

## Current Google guidance recheck

- [Search Central documentation updates](https://developers.google.com/search/updates): the latest listed December 2026 documentation update is Dec 11 and concerns UGC Fresh Data Program eligibility for forum/Q&A platforms; it does not apply to DigDevBox's developer-tool pages.
- [Google's generative-AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): core SEO remains the foundation; the highest-value long-term content is useful, accurate, non-commodity material that satisfies the visitor's task. Pages must still meet Search technical requirements and be crawlable/indexable; meeting requirements does not guarantee crawling, indexing or serving. This supports existing product-quality work, not an AI-only SEO layer, mass page generation, special AI schema or `llms.txt`.
- [Sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): sitemap submission is a hint, not a crawl/index guarantee; `lastmod` should reflect significant, verifiable changes. Main's current sitemap generator does not emit `lastmod`, so no artificial timestamps or sitemap rewrite are justified.
- JavaScript SEO remains important: keep original-HTML and rendered canonical values consistent; do not introduce an original-HTML `noindex` on pages intended to be indexable.
- Public Search Central Community material is useful as diagnostic context, not as a ranking rule. The consistent transferable lesson is to prioritize meaningful crawlable internal links and useful page content over repeated sitemap submissions or manual index requests.

## Gates and product-value priorities

- **#730 OPEN / fail-closed:** Production crawl and homepage visual acceptance are separate from deployment-transition Googlebot/browser build-marker parity. Capture paired before/during/after probes only at the next natural Main application deployment, using Windows system-proxy and owner-local WSL2 direct paths; keep Preview separate. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
- **#787 OPEN:** keep the browser-persistence, network-flow, clear/reset, point-of-use disclosure, regression and EN/ZH policy remediation as one integrated batch after release and formal S1–S12 / S1′ copy clearance. Distinguish browser-local persistence from server transmission; masked plaintext credentials are not encrypted.
- **#196 BLOCKED / UNKNOWN:** owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence remains required. ads.txt authorization and analytics-only GA4 consent do not prove AdSense approval or advertising consent. No ad, CMP, consent or review-request change.
- Existing-route product priorities remain task correctness, actionable errors, fast first use, reliable copy/export, tree/path workflows, large-input handling, mobile/accessibility and accurate privacy explanations. Do not start a new application batch before the release and copy gates.

## WSL2 execution boundary

- Main's exact-SHA runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, frozen lockfile and repository-matched Playwright/Chromium).
- The connected GitHub inventory currently exposes 18 `yqh-core` repositories; none is separately named as a WSL environment repository. The Main runbook describes the owner-local WSL2 environment. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused for Main.
- This GitHub connector cannot execute the owner's local shell. No WSL command, local test, or Main runner result is claimed. Run the exact-SHA procedure owner-side when needed; preserve the clean-worktree and no-data-loss safeguards.

## Free-first commercialization

- All tools remain free; organic Search remains the acquisition strategy.
- Existing partner research and outreach drafts remain the source of truth. DigitalOcean/Awin and Zoho Catalyst are candidates, not accepted partners; network-level CPL support is not proof of an eligible advertiser offer or publisher approval.
- No partner application, email, affiliate link, CTA, tracking, lead form or data transfer is live.
- Never sell or forward pasted code, JSON, tokens, credentials, files, API requests/responses, browser storage or saved workspaces. Any future lead must be a separate optional user-initiated submission to a named recipient, with exact fields, purpose, retention/deletion and revocable consent.

## Next sequence

1. Preserve #730 until the next natural Main deployment provides qualifying transition evidence.
2. Complete #787 in one integrated implementation after release and formal copy clearance.
3. Obtain the exact owner-side evidence for #196 before any advertising action.
4. Only after those gates, implement and validate one bounded existing-route product improvement from the competitor/user-pain-point matrix.
5. Keep sister-site SEO execution queued until Main closeout.

## Change log

Documentation-only checkpoint. No application source, public/legal copy, route, canonical, robots, sitemap output, Production, Cloudflare, DNS, analytics, consent, advertising, partner account, billing, runner configuration or user data changed. No traffic/Search Console data accessed, no local WSL execution claimed and no partner outreach performed.
