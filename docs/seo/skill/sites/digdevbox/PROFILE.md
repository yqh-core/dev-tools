# DigDevBox site profile

Verified: 2026-12-08  
Repository: yqh-core/dev-tools  
Reviewed main source commit: f0996aafa36bf0d3097eaf86653b112cfb2ca3be

## Scope and positioning

- Primary SEO scope: the DigDevBox main site built from yqh-core/dev-tools at https://www.digdevbox.com.
- Domain entry point: https://digdevbox.com; canonical production origin is https://www.digdevbox.com (see src/seo/site.ts). Normalize main-site page reporting across apex and www, then to the www canonical path.
- Market/language: US and EU, English-first. Do not assume other locales or sites are part of this SEO scope.
- Positioning: “Fast, privacy-friendly developer tools for everyday workflows”.
- Primary user outcome: complete a developer task accurately and quickly. Do not describe a tool as fully local/private unless its full data flow proves that claim.
- Repository isolation: do not mix yqh-core/dev-tools with yqh-core/digimg or other DigDevBox sub-sites. The img.digdevbox.com project is separate from this main-site codebase.

## Free portfolio and acquisition model — owner decision 2026-12-13

All DigDevBox-branded products and user-facing features are free. No paid tier, subscription, Pro/Team/B2B plan, paywall, paid download, paid API quota or paid feature unlock is part of the strategy.

For the main site, Google organic Search is the primary acquisition channel. Organic Search itself does not pay publishers; AdSense is the intended advertising revenue mechanism only for properties that independently qualify and are approved. AdSense is currently BLOCKED / UNKNOWN pending Sites, ads.txt, Policy Center and Privacy & messaging / CMP evidence. Never treat a successful crawl or search visit as revenue.

The main-site SEO profile remains repository-scoped to yqh-core/dev-tools. DigImg, API Studio and Blueprint Atlas have separate code, rights and release gates. Prior paid-feature hypotheses across those products are superseded; required ownership, licensing, privacy and security reviews remain mandatory. [All-free Google Search / AdSense model](../../../commercialization/free-first-google-search-adsense-model-2026-12-13.md)

## Current source/build inventory

Verified from the main source registries and the exact-head build/Verify evidence recorded in Issue #64 comment #7516067324 on 2026-12-08:

- 121 registered tool routes.
- 121 generated guide-page routes.
- 7 static routes.
- 249 generated HTML pages in total: 7 static + 121 tools + 121 guides.
- 206 sitemap URLs: 7 static + 121 tools + 78 guides that passed both the shape and measured-novelty gates.
- The remaining 43 generated guide pages remain accessible with self-canonicals but are not included in the sitemap under the current inclusion rules.
- /api-studio is one client-rendered app shell with noindex,follow and is excluded from the sitemap.

These are source/build counts, not Google-indexed URL counts, organic traffic, rankings or user counts. Re-derive them from the current build if registries or inclusion rules change; do not hardcode old totals into source comments.

## SEO architecture

Reuse the existing single-source implementation; do not add a competing SEO system:

- src/seo/routes.ts: static and app-only routes.
- src/seo/tool-page.ts: tool-page SEO data, descriptions, related/workflow links and source audits.
- src/seo/keyword-map.ts: task/keyword mapping and landed-title locks; priority is qualitative, not search volume.
- src/seo/clusters.ts and src/seo/guide-links.ts: task clusters, crawlable internal links and guide relationships.
- src/seo/guide-articles.ts: guide page assembly and shape eligibility.
- src/seo/site.ts: canonical origin and normalized URL paths.
- scripts/build-seo.mjs: prerender, sitemap generation, metadata/schema validation, guide novelty and discovery checks.
- Existing build, production crawl and post-deploy gates are the release-quality controls.

## Connected measurement sources and caveats

- Google Search Console domain property: sc-domain:digdevbox.com. For main-site reporting include apex and www URLs, exclude subdomains, and normalize page paths to the www canonical host.
- GA4 property: 565046753. Analytics is consent-limited; page_view is loaded only after explicit opt-in. Main-site GA4 reporting must filter hostName = www.digdevbox.com. Property-wide sessions are not main-site sessions.
- Current query/traffic sample is small. Treat GSC, GA4, Bing and AI-search outputs as occasional supporting evidence and regression checks, not as prerequisites for SEO construction.
- Do not request Bing Search Performance or Bing AI Performance exports as a prerequisite. Owner-side exports are optional future diagnostics, not a current action item.
- Search Console aggregation/anonymization and the differing GSC/GA4 reporting timezones must remain explicit when data are used.

## Construction-stage owner direction

Effective 2026-12-08: prioritize comprehensive, implementation-led SEO construction over repeated low-volume traffic analysis. Continue work from the existing source, product capabilities, archived research and SEO Growth Engineering Skill. Do not repeatedly ask the owner to reconfirm this priority or prepare low-volume data exports before proceeding.

Prefer no-cost work using the existing repository, GitHub and Cloudflare Pages workflow. No paid SEO tools, AI visibility tracking, ads, paid links, promotion or other spend without separate explicit cost approval.

