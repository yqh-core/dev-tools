# DigDevBox Main — Google Search and monetization guardrails

**Checkpoint:** 2026-12-31 12:39 +08  
**Scope:** DigDevBox Main only (`yqh-core/dev-tools`, https://www.digdevbox.com/).  
**Base Main:** `5d61aea70a6b8649b75e67ef27ed3c437f949714`  
**Method:** six-video methodology v1.0 + SEO Growth Engineering Skill v1.0.6; official Search Central / Google Ads policy source check; no traffic or performance data.

## Google Search Central source verification

The official Search Central documentation-updates RSS was checked directly on 2026-12-31. Its newest December 2026 entry is dated **Dec 11** (UGC Fresh Data Program eligibility for forum/Q&A platforms). The Dec 9 explicit-video-file update is not applicable to this developer-tool site. The Dec 7 sitemap update remains relevant: W3C Datetime `<lastmod>` values require a timezone, manual XML must use valid XML escaping and straight quotes, and the value must reflect a significant actual modification. No sitemap timestamp churn or invented dates.

The current JavaScript SEO guide confirms:
- Crawling, rendering and indexing are separate stages; HTTP 200 alone is not an indexing guarantee.
- Crawlable links need real `<a href>` URLs; initial HTML and rendered HTML are both relevant.
- Pre-rendering remains useful for users and crawlers.
- If a canonical is present in initial HTML, JavaScript must not change it to a different URL; if it cannot be set in initial HTML, omit it there and set it consistently through JavaScript.
- Use meaningful HTTP status codes; do not mask missing pages as successful pages.

Canonicalization guidance also confirms self-referential canonicals, consistent internal links to canonical URLs, and avoiding conflicting canonical signals across HTML and sitemaps.

**Main decision:** the 12:20 source checkpoint's inspected build contract remains valid: indexable prerendered routes receive one route-specific canonical in initial HTML; the intentionally non-indexable app shell has a direct initial-HTML `noindex` and is excluded from canonical/hreflang/sitemap output. No code change, route expansion, extra schema project or sitemap resubmission is justified by this review.

## Monetization: permitted paths and boundaries

The goal remains all-free tools with organic acquisition first; monetization must not compromise user trust, Search policy or the product's local-first promise.

1. **Affiliate / paid placements:** Google's outbound-link guidance prefers `rel="sponsored"` for advertising and paid placements. `rel="nofollow"` remains acceptable. Clearly disclose affiliate or commercial relationships to users; do not buy/sell ranking credit or create low-value partner pages.
2. **Lead referrals:** Google's Ads Lead Form policy says affiliate networks and lead-generation businesses are not eligible to use Google Ads lead-form assets; it allows first-party advertisers or third-party agencies with an established direct relationship, at Google's discretion. This is specifically a Google Ads lead-form restriction, not a blanket prohibition on all publisher affiliate referrals.
3. **Personal information:** Google Ads data-collection policy prohibits reselling users' contact information or using personal information without consent. Any future referral must be a separate, optional, user-initiated flow with clear recipient, purpose, fields, retention, and revocation; collect only what is needed and follow applicable law.
4. **Hard product boundary:** never transmit, sell, prefill, infer or export tool inputs, credentials, request bodies, saved collections, environment values, history or browser-local data to advertisers or lead partners. A referral CTA must not read from tool state. No partner outreach or user-data transfer in this checkpoint.
5. **AdSense:** keep #196 BLOCKED/UNKNOWN until owner-side Sites, Policy Center, Privacy & Messaging and certified-CMP evidence is available. ads.txt and analytics-only consent are not approval or advertising consent.

## Current Main gates

| Gate | State | Next valid action |
|---|---|---|
| #730 Production marker parity | OPEN / fail-closed | Paired before/during/after evidence at the next natural Main application deployment; no dummy deployment, cache purge, hosted rerun or weakened assertion. |
| #787 persistence / privacy | OPEN | After release gate and formal S1–S12 / S1′ copy clearance, one integrated source + clear/reset UX + point-of-use disclosure + EN/ZH policy + regression batch. |
| #196 AdSense / CMP | BLOCKED / UNKNOWN | Owner-side account evidence only. |

Preserve 121 canonical routes / 26 clusters, 30% guide-novelty safeguard, English-first single-URL architecture, six-video methodology v1.0, SEO Skill v1.0.6, S1–S12 / S1′ freeze and all-free/local-first. Main remains the only active site scope; sister-site SEO stays queued until Main gates close.

## Evidence boundaries

- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed.
- No application source, public/legal copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, consent, ad or CMP settings changed.
- No local WSL command or test is claimed. Main's owner-local WSL2 Ubuntu 24.04 runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright).
- No affiliate/lead partner contacted and no tool input transferred.

## Sources

- Google Search documentation update feed: https://developers.google.com/search/updates/search_docs_updates.rss
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Canonicalization best practices: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Sitemap building: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Spam policies / paid links: https://developers.google.com/search/docs/essentials/spam-policies
- Qualify outbound links: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- Google Ads lead-form requirements: https://support.google.com/adspolicy/answer/9472930/lead-form-requirements
- Google Ads data collection and use: https://support.google.com/adspolicy/answer/6020956
- Current Main source-of-truth issue: https://github.com/yqh-core/dev-tools/issues/64
- Release / privacy / AdSense gates: https://github.com/yqh-core/dev-tools/issues/730, https://github.com/yqh-core/dev-tools/issues/787, https://github.com/yqh-core/dev-tools/issues/196
