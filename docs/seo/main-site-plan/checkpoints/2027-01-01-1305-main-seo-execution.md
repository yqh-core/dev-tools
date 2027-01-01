# DigDevBox Main SEO execution checkpoint — 2027-01-01 13:05 +08

> Scope: `digdevbox.com` Main only. No traffic, GSC, GA4, ranking, click, impression, search-volume, ad-performance or revenue data accessed.

## GitHub work completed in this session

- Reconciled PR #1044 and its three changed paths:
  - `docs/seo/checkpoints/2027-01-01-0423-google-community-reconcile.md`
  - `docs/seo/main-site-plan/BATCH-PLAN.md`
  - `docs/seo/main-site-plan/MASTER-PLAN.md`
- PR #1044 exact head: `675449f671a2b23c3817a39980707618403570c5`.
- Exact-head CI run #53033158647: SUCCESS.
- Exact-head Verify run #53033158642: SUCCESS.
- No review submissions or review threads; PR was mergeable and documentation-only.
- Squash-merged PR #1044 as `0e7cd46abc931b765bd5dae1e541d45b718ab3c0`.
- A push-triggered workflow lookup for the merge SHA returned no runs at the time of this checkpoint. Post-merge CI/Verify therefore remain NOT YET OBSERVED; do not infer success from PR-head checks.
- Cloudflare bot reported a successful documentation Preview for commit `675449f`; this is not a production deployment or application acceptance.

## Current Main gates — preserve exact boundaries

- **#730 OPEN / fail-closed.** Production crawl last recorded 260/260 in-scope HTTP 200; homepage visual gate closed at 8/8. Remaining deployment-transition build-marker parity needs paired before/during/after Windows-proxy and WSL2-direct probes at the next natural Main application deployment. No dummy deployment, hosted rerun, cache purge, Cloudflare/DNS mutation or weakened assertion.
- **#787 OPEN.** Integrated source-to-UX persistence/data-flow inventory, clear/reset UX, point-of-use disclosure, EN/ZH policy alignment and regression coverage remain required. Known source evidence includes 58 persistence keys across 31 modules; includes JSON Formatter, JSON Workspace, API Debugger and the one-time cross-tool handoff. Protected legal/public copy remains frozen pending formal S1–S12 / S1′ clearance. Do not make piecemeal edits.
- **#196 BLOCKED / UNKNOWN.** Need owner-side AdSense Sites approval, Policy Center issue details, Privacy & Messaging / regulatory settings and certified-CMP evidence. ads.txt authorization is not site approval; GA4 analytics consent is not advertising consent. No review request, account/CMP mutation or partner outreach.

## Google Search Central / Community applicability — checked 2027-01-01

- Google's current SEO Starter Guide reiterates user-first discoverability, crawlable links, descriptive URLs, duplicate/canonical consolidation and that sitemap submission is optional discovery assistance rather than an indexing guarantee.
- JavaScript SEO documentation describes crawl → render → index; server-side/pre-rendering remains useful for performance and crawlers that do not execute JavaScript. Initial HTML and rendered canonical signals must agree; avoid client-side canonical changes that contradict source HTML.
- The Dec 2026 Search Central changelog clarifies canonicalization around JavaScript and noindex handling. If a page may be indexed, do not rely on a JavaScript-injected noindex state; keep canonical intent stable before and after rendering.
- Current sitemap builder inspection from PR #1044: `scripts/build-seo.mjs` derives URLs from the shared route registry and emits `<loc>` plus `<changefreq>`, without `<lastmod>`. This is not a defect: omit lastmod rather than fabricate build timestamps; Google ignores changefreq/priority. Keep the single-source route/sitemap architecture.
- Recent Search Central Community advice is consistent: do not repeatedly resubmit unchanged sitemaps; maintain accurate sitemap contents, crawlable internal links, canonical consistency and distinct page utility. Community responses are practitioner guidance, not policy or proof of this site's indexing.

Sources:
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/updates
- https://support.google.com/webmasters/thread/465917983/should-i-constantly-submit-my-sitemap-to-google-search-console-for-every-change

## WSL and repository inventory

- The connected owner inventory currently returns 18 repositories. No separate WSL-named repository was identified in that inventory.
- The authoritative Main validation path remains owner-local WSL2 Ubuntu 24.04, documented at `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. This session's GitHub connector cannot execute the owner's local shell.
- WSL can avoid GitHub-hosted compute for commands actually run locally; it does not bypass GitHub REST/GraphQL API rate limits. No local execution or quota bypass is claimed.
- DigImg PR #393 is repo-scoped, draft/diverged and not a Main runner. Do not reuse or merge it for Main.

## Next execution order

1. Refresh push-triggered CI and Verify for merge SHA `0e7cd46abc931b765bd5dae1e541d45b718ab3c0`; record actual terminal states.
2. Keep #730 waiting for the next natural Main application deployment; do not manufacture one.
3. Prepare #787's complete source inventory and testable acceptance matrix without changing protected public/legal copy before clearance.
4. Keep #196 blocked until exact owner-side account/CMP evidence is supplied.
5. After release and copy gates, select one existing route based on dated SERP/competitor task-gap evidence and improve its actual workflow, not page count. No new route without a distinct user task and explicit URL decision.

## Commercialization and privacy

- All tools remain free and local-first.
- Affiliate recommendations must be relevant, clearly disclosed and optional.
- Lead referrals must be separate, user-initiated, minimal, revocable and explicit about recipient, purpose and fields.
- Never sell or transfer tool inputs, credentials, files, API payloads, request history or browser storage.
- Awin/DigitalOcean outreach remains prepared but unsent; no partner approval, application, lead form, tracking link or public CTA is claimed.

## Explicitly unchanged

No application source, public copy, SEO metadata, route, canonical, robots, sitemap, Production, DNS, Cloudflare, Worker, billing, analytics, consent, AdSense account, partner outreach, tracking or user-data transfer changed. No Google indexing, traffic growth or revenue outcome is claimed.
