# Main-site technical crawl evidence — 2026-12-29

**Scope:** DigDevBox Main only (https://www.digdevbox.com/, yqh-core/dev-tools). This is a technical crawl record, not a traffic, ranking, indexing or revenue report.

## Crawl record

- Provider: OpenSEO site audit, project DigDevBox SEO.
- Audit ID: c6eb2429-14ce-4c54-acd8-6e82b4f7be3d.
- Start URL: https://www.digdevbox.com/; scope: domain.
- Completed: 2026-12-29 01:56 JST.
- Crawl budget: 50 pages; fetched 50/50; stopped at the page limit with 174 discovered URLs not crawled.
- JavaScript rendering: off. Lighthouse: off.
- All 50 returned page rows were HTTP 200 and had exactly one H1.
- Provider issue summary: 17 title-too-long and 16 meta-description-too-long, plus 2 meta-description-too-short. All title/description findings were severity info; the only warning was the 50-page crawl limit. No critical issue was reported in this sample.

## Interpretation and decision

1. The provider's title and description character cutoffs are heuristics, not Google ranking requirements or proof of a search defect. Do not bulk-edit titles or descriptions from this report.
2. S1–S12 / S1′ title, metadata and public-copy freezes remain in force. Any future page-specific edit needs first-party task evidence, a specific user-intent mismatch and formal clearance where required.
3. The 50-page sample is incomplete. It does not replace the repository's separate 260-URL Main Production crawl/quality gate and does not establish Google indexing or ranking.
4. No GSC, GA4, Bing, traffic, impressions, clicks, rankings, search volume, ad performance or revenue data was accessed. No application, route, sitemap, canonical, robots, locale, analytics, consent, Production or Cloudflare settings were changed.

## Evidence boundary

- **VERIFIED:** provider audit completed; 50/50 pages fetched; HTTP 200 and one H1 for each returned page; issue counts above.
- **NOT ESTABLISHED:** remaining 174 URLs, JavaScript-rendered state, Lighthouse/Core Web Vitals, Google indexing, ranking or search demand.
- **Disposition:** record as a bounded technical sample; no code or copy changes justified by these heuristic warnings alone.
