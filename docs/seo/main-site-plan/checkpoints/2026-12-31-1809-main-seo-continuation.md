# DigDevBox Main SEO continuation — 2026-12-31 18:09 +08

## Scope and evidence boundary

- Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Read-only reconciliation of the latest Main SEO plan, 18:01 JSON Formatter review, active Issues #64/#730/#787/#196, WSL runbook and the connected `yqh-core` repository inventory.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.
- No application source, public/legal copy, route, keyword map, canonical, robots, sitemap, Production, Cloudflare, DNS, consent, ads, tracking, partner application/outreach or user-data transfer changed.
- Documentation branch base: current `main` at branch creation. Application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; do not conflate documentation commits with application deployment or Production acceptance.

## Current architecture and frozen decisions

- 121 existing canonical tool routes / 26 task clusters.
- 116 primary keyword records + 5 intentional aliases.
- Six-video integrated methodology v1.0; SEO Growth Engineering Skill v1.0.6.
- 30% guide-novelty safeguard; English-first, single-URL indexation architecture.
- S1–S12 / S1′ public-copy freeze remains binding.
- All tools remain free and local-first. Main site first; sister-site SEO remains queued.

## New finding carried forward: JSON Formatter product truth

The 18:01 source review compared the live `/json-prettify/` page with current Main source and found three material statements to reconcile in one approved batch:

1. The page says key order is preserved / sorting is off by default, while source defaults `sortKeys = true`.
2. The page says JSON comments are rejected / describes JSON-only input, while source parses through JSON5.
3. Raw input, indent size and sort preference persist in browser localStorage. This is browser-local persistence, not evidence of server upload; it must be described separately from network transmission.

Do not hot-edit the page or legal copy while S1–S12 / S1′ and the release/copy gates remain closed. Carry these facts into Issue #787's integrated product-truth, data-flow, clear/reset, point-of-use disclosure, EN/ZH policy and regression batch. Preserve the safe-integer precision guard.

Competitor task patterns from the 18:01 review (JSONwiz, jsoneditor.io and json0) point to actionable parse diagnostics, large/deep payload navigation, path/query extraction, diff, key sorting, size comparison and privacy/persistence clarity. These are competitor positioning and product affordances, not verified customer reviews, demand or independent satisfaction evidence. Keep the focused Formatter distinct from advanced JSON Workspace; do not copy a broad feature list or add thin routes.

## Release, privacy and publisher gates

- Issue #730 remains OPEN / fail-closed. Production Crawl's last recorded acceptance is 260/260 in-scope HTTP 200; homepage visual #627 is CLOSED 8/8. The only remaining marker-parity diagnostic is paired before/during/after probes at the next natural Main application deployment, with Windows system-proxy and owner-local WSL2 direct paths and Preview separate. No dummy deployment, cache purge, hosted rerun, infrastructure change or weakened assertion.
- Issue #787 remains OPEN. Source inventory is not closure. Complete persistence/network-flow inventory, clear/reset UX, point-of-use disclosures, EN/ZH policy and regression coverage as one integrated batch after release and formal copy clearance. Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to advertisers or lead partners.
- Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence. ads.txt authorization and the analytics-only GA4 consent gate are not publisher approval or CMP evidence.
- Issue #64 remains the existing growth/SEO backlog entry; do not create a parallel SEO backlog or turn keyword-map metadata into measured demand.

## WSL2 identity and execution boundary

- Main's exact-SHA runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Ubuntu 24.04, Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright).
- The connected `yqh-core` repository inventory exposes 18 repositories and no separately named WSL environment repository. This is a bounded search result, not proof that no such public project exists outside the connected account.
- DigImg Issue #114 documents a DigImg-scoped WSL2 execution path / `digimg-wsl2` runner. It is not a shared Main runner and must not be reused for `dev-tools`.
- This GitHub connector can inspect and update GitHub but cannot execute the owner's local WSL shell. No local WSL commands, tests or probes are claimed in this checkpoint. WSL can replace hosted compute for owner-run validation, but it does not bypass GitHub API/REST/GraphQL quotas.

## Google Search Central applicability

Checked current official documentation:
- [Search Central documentation updates](https://developers.google.com/search/updates): latest 2026 entry listed is Dec 11 and concerns UGC forum/Q&A eligibility, not DigDevBox utility pages.
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): crawling, rendering and indexing remain distinct; initial HTML and rendered canonical must agree; prerendering remains useful for users and crawlers.
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): useful, understandable content and crawlable discovery remain foundational.
- [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq): sitemap submission helps discovery but does not guarantee crawling, indexing or ranking.

No new route family, AI-only schema layer, `llms.txt` requirement, artificial `lastmod`, repeated sitemap submission or bulk indexing request is justified. Preserve initial-HTML canonical/noindex, crawlable `<a href>` links, truthful sitemap metadata and useful task completion.

## Commercialization decision

- Keep all tools free. Do not introduce paywalls, accounts, cloud persistence or paid feature gates.
- Affiliate candidates and fact-safe outreach preparation already exist in `docs/seo/commercialization/`; no partner is selected and no application/email has been sent.
- Lead generation is a future, separate opt-in path only: user-initiated, minimal fields, named recipient and purpose, clear consent, revocable, and never populated from tool inputs or stored workspaces. No lead form, tracking or third-party transfer is live.
- Affiliate/lead activity remains behind release, privacy and copy gates. Do not send applications or emails until program eligibility and the exact offer/recipient are verified.

## Next execution order

1. Keep #730 fail-closed until the next naturally occurring Main application deployment provides the required paired marker evidence.
2. Complete #787's remaining source-to-UX mapping and regression design without publishing frozen legal/public copy.
3. After release and formal copy clearance, implement the coordinated JSON Formatter truth/privacy/clear-reset batch with EN/ZH parity and exact-SHA tests.
4. Reconcile #64 and the existing commercialisation preparation; do not create parallel plans.
5. Only after Main-site gates are closed should sister-site SEO execution begin.

## Status

This is a documentation-only continuation. It does not claim new application validation, Production acceptance, Google crawling/indexing, local WSL execution, partner approval or commercial revenue.
