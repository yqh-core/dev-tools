# Google Search documentation changes relevant to DigDevBox SEO

Checked: 2026-12-08  
Purpose: update the six-video baseline and the 2026-11-29 integrated methodology with official changes published in December 2026.

## 2026-12-01 — Search Console generative AI reporting
Google's Search Central documentation update says Search Console reporting now includes:
- clicks and CTR in generative AI performance reports;
- AI query groups and impression share in the Insights report;
- generative-AI reporting for platform properties and property groups.

The official update says these features are available, but query-group features may roll out progressively. Verify whether the DigDevBox property actually exposes each view before recording a zero, interpreting absence as no exposure, or building automation around a field.

DigDevBox implementation:
1. Add an AI Search reporting row to monthly measurement where the view exists.
2. Record query/page/date scope and distinguish AI-feature clicks/CTR from general Web clicks/CTR.
3. Never treat AI impressions as site visits, tool activation or revenue.
4. Check whether AI Search traffic can be identified in analytics, preserving consent and privacy settings.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/blog/2026/12/search-generative-ai-insights

## 2026-12-02 — AI feature guidance consolidated
Google removed the separate “AI features and your website” documentation page and redirected it into the AI optimization guide. The updated guide adds material about controlling how content appears in generative AI features, links to attribution/factuality guidance, and information about identifying Search traffic in analytics.

Implication:
- Keep foundational SEO, crawlability, indexing eligibility, unique useful content and accurate attribution at the center.
- Avoid creating a separate artificial “AI SEO” production pipeline or buying AEO/GEO tactics without evidence.
- Check updated control/attribution guidance before promising that a page can be included, excluded or represented in a specific way.

Official sources:
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality
- https://developers.google.com/search/updates

## 2026-12-07 — sitemap and crawl troubleshooting details
Google Search Central ported still-relevant guidance from older posts, including:
- how redirects to robots.txt-blocked URLs are handled/reported in crawl-error troubleshooting;
- W3C Datetime timezone requirements for sitemap lastmod;
- avoiding curly quotes in manually authored XML sitemaps;
- accented-character matching in multilingual site guidance.

Implication for this repository:
- If sitemap generation emits lastmod, it must be a genuine modification timestamp in the documented W3C Datetime form with timezone. Do not fabricate dates or refresh every URL on every build.
- Continue generating XML from structured source data and validating the artifact; avoid hand-edited sitemap XML.
- When diagnosing redirects, check both source and target robots accessibility and the actual final response.
- Multilingual matching should use real locale content and correctly linked language variants, not mass-translated near-duplicates.

Official source:
- https://developers.google.com/search/updates

## Stable interpretation
Google's AI search documentation still grounds AI Search features in core Search ranking, quality and index systems. Pages must be indexed and eligible for Search snippets to be candidates for AI support links; Google does not guarantee crawling, indexing or serving. Prioritize unique, non-commodity, accurate, useful pages and clear technical structure instead of llms.txt, arbitrary chunking, keyword stuffing or fake mentions.

Official source:
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Evidence label: official documentation updates checked 2026-12-08. DigDevBox property-level availability and actual AI-query performance remain TO_VERIFY until read from the account.
