# DigDevBox Main SEO — Google January 2027 update reconciliation

**Checked:** 2027-01-01 (Asia/Taipei)  
**Scope:** DigDevBox Main only. This is a documentation and prioritization update, not an application change, deployment, ranking assessment, or traffic report.

## Official Google update status

The Google Search Status Dashboard currently lists a January 2027 core update announcement. Google's notice says the update is scheduled for January 2027 and focuses on how its systems evaluate content, including freshness, especially for longer and more complex questions. The notice is a preannouncement; the dashboard entry's incident state must not be misread as proof that the ranking rollout has begun. No rollout start/completion time is asserted in this checkpoint.

Official source:
- https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp
- https://status.search.google.com/

Google's Search Central documentation updates also clarify:
- JavaScript canonicalization: keep the canonical URL consistent between original and rendered HTML; avoid conflicting canonical declarations.
- JavaScript noindex: do not rely on JavaScript to remove a noindex that was present in the original HTML, because Google may skip rendering after seeing it.
- Sitemap lastmod: include only accurate, verifiable significant-modification dates; do not manufacture timestamps or refresh dates cosmetically.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## Main-site implications

1. Do not create freshness theatre. Do not update dates, lastmod, or publish superficial revisions merely because a January core update was announced. Update an existing page only when a meaningful task, factual, compatibility, security, or workflow change has been verified.
2. Keep canonical and rendered output aligned. Preserve the current single-URL English-first architecture. Any future change to page metadata must be checked in original HTML and rendered output, not just in the Vue source.
3. Keep task completion ahead of content volume. Improve existing tools' correctness, explanations, accessibility, privacy clarity, and useful output. Do not create mass long-tail pages, AI-only content, or new routes to chase the announcement.
4. Treat community observations as hypotheses. Forum/community reports can suggest failure modes to investigate, but are not Google policy or proof of ranking causes. No traffic, GSC, GA4, ranking, search-volume, advertising, or revenue data was accessed for this update.

## Existing architecture and frozen constraints

- 121 canonical routes; 26 keyword clusters; 116 primary keyword records plus 5 intentional aliases.
- Six-video integrated methodology v1.0; SEO Growth Engineering Skill v1.0.6; 30% guide-novelty safeguard.
- English-first single-URL architecture; S1–S12 / S1′ public-copy freeze.
- All tools remain free and local-first. Sister-site SEO remains queued.
- No mass route expansion, duplicate keyword system, artificial freshness, llms.txt workstream, or premature lead/advertiser data transfer.

## Current closure gates — unchanged

### #730 — Production build-marker parity: OPEN / fail-closed
Production crawl (260/260) and homepage visual acceptance (8/8) remain separate passed/closed gates. The outstanding check is paired Googlebot/browser build-marker parity during the next natural Main application deployment. Do not create a dummy deployment, rerun blocked hosted workflows, purge cache, change Cloudflare/DNS, or weaken assertions.

### #787 — privacy and product-truth: OPEN / integrated batch only
The source inventory records 58 persistence keys across 31 tool modules. The required batch remains: complete persistence/network inventory; browser-local vs first-party relay vs consent-gated analytics distinction; clear/reset UX; adjacent point-of-use notices; EN/ZH policy alignment; and regression tests. Protected public/legal copy remains held until formal S1–S12 / S1′ clearance and release gates. Never forward tool inputs, credentials, files, API payloads, localStorage, or request history to partners.

### #196 — AdSense/CMP: BLOCKED / UNKNOWN
Requires current owner-side AdSense Sites, site-detail, Policy Center and Privacy & Messaging / certified-CMP evidence. ads.txt authorization and analytics consent do not prove site approval or advertising consent. No review request or account/CMP mutation.

## WSL execution boundary

The Main WSL2 runbook is docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md. It supports detached exact-SHA local validation with Node.js 22.16.0 and pnpm 9.11.0. WSL can avoid a hosted runner for that local execution; it does not bypass GitHub REST/GraphQL API quotas, permissions, or artifact/cache limits. The connected repository inventory contains 18 repositories and no separately named WSL repository. Existing owner-side records confirm Ubuntu 24.04.5 / WSL2 was already operational by 2026-12-20, and the DigImg-scoped digimg-wsl2-01 runner completed a real CI job on 2026-12-21; current runner availability was not rechecked here. Do not repeat first-time WSL/Chromium setup. Keep that DigImg runner repo-scoped and distinct from Main's local WSL2 runbook. This GitHub session cannot execute the owner's local WSL shell, so no new local run is claimed.

## Next execution order

1. Keep #730 fail-closed until the next natural Main app deployment provides the required transition evidence.
2. Prepare and implement #787 as one integrated, source-backed batch after formal copy/release clearance; do not split the protected public/legal copy changes.
3. Keep #196 blocked until the owner-side account evidence exists.
4. Once the release/privacy gates allow it, choose one existing high-value route for a bounded user-task improvement. Verify the task against competitor workflows and real user pain points, inspect the actual source behavior, preserve its canonical URL, and add a precise acceptance test.
5. Keep sister-site SEO and monetization implementation queued until Main closure. Affiliate referrals, if later justified, must be contextual, disclosed, and qualified. Lead referrals require separate optional, user-initiated consent with a named recipient and exact purpose/fields. Tool inputs are never leads.

## Explicitly unchanged

No application source, public copy, route, canonical, robots, sitemap, Production, DNS, Cloudflare, billing, analytics, consent, AdSense account, partner outreach, tracking, lead form, or user-data transfer changed.
