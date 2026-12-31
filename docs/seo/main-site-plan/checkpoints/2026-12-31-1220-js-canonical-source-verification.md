# DigDevBox Main — JavaScript canonical and Google Search Central reconciliation

**Checkpoint:** 2026-12-31 12:20 +08
**Scope:** DigDevBox Main only (yqh-core/dev-tools, https://www.digdevbox.com/).
**Baseline:** documentation Main d7db88052c5f27f91b4d33e2faccc462cc6a53f6; application source baseline remains separately identified in Issue #787.
**Method:** six-video methodology v1.0 + SEO Growth Engineering Skill v1.0.6; source-first verification against current Google Search Central guidance.

## Google guidance delta

- The current JavaScript SEO guide describes three distinct phases: crawling, rendering and indexing. Google parses crawlable href links from the initial response and rendered HTML; a successful HTTP 200 alone is not an indexing guarantee.
- Google recommends server-side or pre-rendering where practical, unique descriptive titles/snippets, canonical consistency between original and rendered HTML, and meaningful HTTP status codes.
- The current Search Central documentation changelog lists Dec 11, 2026 as its latest December update. The UGC Fresh Data Program clarification is for forum/Q&A platforms and does not create a DigDevBox implementation task. The Dec 7 sitemap clarification on timezone-qualified W3C Datetime lastmod values and valid XML quoting remains relevant to the existing sitemap contract. The Dec 9 explicit-video guidance is not applicable to the current developer-tool site.
- Search Essentials continues to prioritize people-first useful content, crawlable links and accurate use of structured data/JavaScript. Spam policies explicitly prohibit scaled low-value page generation and doorway-style near-duplicate pages. No page-count expansion or AI-only SEO layer is justified.

## Main source verification

Reviewed the current source paths recorded in Issue #64:

1. src/seo/use-page-seo.ts derives route canonicals through canonicalUrl(path) and emits them through useHead.
2. index.html contains the root canonical only inside the marked page-SEO template block.
3. scripts/build-seo.mjs replaces that block with route-specific server-rendered headTags when producing prerendered HTML.
4. The route build self-check requires exactly one canonical and verifies it against the expected self-canonical URL.
5. APP_ROUTES explicitly marks the application shell noindex,follow; the app-shell generator emits this in initial HTML and asserts that the shell has no canonical, hreflang or sitemap entry.
6. Static/tool/guide landing pages are prerendered; the intentionally non-indexable app shell is kept separate.

**Decision:** the inspected source/build contract already follows the relevant Google guidance. This guidance delta alone does not justify a code change. Preserve the existing route architecture and regression assertions; do not introduce JavaScript-only canonical/noindex behavior.

## SEO and product implications

- Keep 121 canonical routes and 26 keyword clusters; do not expand routes to chase page count.
- Continue the six-video workflow: user task → SERP/competitor evidence → intent/cluster mapping → tool/page usefulness → crawl/render/index correctness → trust and continuous improvement.
- Differentiate existing tools through correct outputs, real edge-case handling, recoverability, accessibility, transparent data flows and demonstrable first-party implementation—not commodity copy or feature claims unsupported by the live product.
- Preserve the 30% guide-novelty safeguard, English-first single-URL architecture, all-free/local-first model and S1–S12 / S1′ public-copy freeze.
- Keep future affiliate/lead monetization separate from tool execution. Never send tool inputs, credentials, request bodies, saved collections or browser-local data to advertisers or lead partners. Any future lead capture must be separate, optional, user-initiated, minimal, revocable and explicit about recipient and purpose.

## Current gates and next actions

| Gate | Status | Next qualifying action |
|---|---|---|
| #730 Production build-marker parity | OPEN / fail-closed | At the next naturally occurring Main application deployment, capture paired before/during/after probes from Windows system-proxy and owner-local WSL2-direct paths; keep Preview separate. No dummy deployment, cache purge, hosted rerun or weakened assertion. |
| #787 browser persistence / privacy | OPEN | After the Main release gate and formal copy clearance, implement one integrated source inventory + clear/reset UX + point-of-use disclosures + EN/ZH policy/FAQ alignment + regression batch. |
| #196 AdSense / CMP | BLOCKED / UNKNOWN | Requires owner-side Sites, Policy Center, Privacy & Messaging and certified-CMP evidence. ads.txt and analytics consent are not substitutes. |

The owner-local WSL2 Ubuntu 24.04 exact-SHA runbook remains docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md (Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright). This GitHub connector cannot execute the owner's local shell; no local command or test is claimed. WSL does not bypass GitHub REST/GraphQL API limits.

## Evidence boundaries

- Source inspection only; no new build, browser run, Production deployment, Googlebot fetch, indexation or ranking acceptance is claimed.
- No GSC, GA4, traffic, click, impression, ranking, search-volume, ad-performance or revenue data was accessed.
- No application source, public/legal copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, consent, ad, partner or user-data transfer setting changed.
- No sister-site SEO work was started; DigDevBox Main remains the active scope until its release gate closes.

## Sources

- Google JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google Search documentation updates: https://developers.google.com/search/updates
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Main execution / source evidence: https://github.com/yqh-core/dev-tools/issues/64
- Production marker-parity gate: https://github.com/yqh-core/dev-tools/issues/730
- Browser persistence / privacy gate: https://github.com/yqh-core/dev-tools/issues/787
- AdSense / CMP owner-evidence gate: https://github.com/yqh-core/dev-tools/issues/196
