# DigDevBox first-party SEO and measurement baseline — 2026-12-08

**Scope:** Main DigDevBox site in `yqh-core/dev-tools`. Search Console property: `sc-domain:digdevbox.com`. GA4 property: `properties/565046753` (display name: `digdevbox`). This document records a live connector snapshot; it does not authorize changes to production, analytics consent, DNS, Ads, or excluded sub-sites.

## 1. Date windows and source limits

- GSC latest complete window queried: **2026-09-05 to 2026-12-05** (last three months); comparison snapshot: **2026-11-08 to 2026-12-05** (last 28 days).
- GA4 exact overlapping date labels queried: **2026-11-08 to 2026-12-05**. Property timezone: **Asia/Shanghai**.
- GSC Search Analytics reports in this connector use **America/Los_Angeles**. Matching inclusive date strings do not guarantee identical time boundaries. Do not use cross-source day-level differences as proof of causation.
- GSC is a domain property and includes subdomains. GA4 contains nine web data streams across the main site and subdomains. Keep main-site and portfolio-level reports separate.
- GSC query/page/country/device dimensions are independently aggregated and query privacy filtering applies. Do not sum dimension tables into a property ledger.

## 2. Search Console findings

### 28-day snapshot

- Page dimension returned **44 rows**.
- The returned homepage row was `https://digdevbox.com/`: **3 clicks / 8 impressions / 37.5% CTR / average position 18.625**. This is the non-www URL row; URL Inspection below shows the non-www homepage redirects to the www canonical. Preserve the returned URL as the observed row, not as the canonical landing-page identity.
- Query dimension returned **5 rows**, each with 1 impression and 0 clicks. This is a very small visible query sample, not the full set of searches.

### 90-day page opportunities

| Page family / returned URL | Clicks | Impressions | Average position | Interpretation |
|---|---:|---:|---:|---|
| Percentage Calculator, slashless non-www | 0 | 74 | 8.3 | Strongest main-site impression opportunity in this snapshot |
| Percentage Calculator, slash non-www | 0 | 150 | 9.2 | Same page family; do not treat as a second landing page |
| ETA Calculator, non-www | 0 | 21 | 39.6 | Ranking is too far back to justify snippet-only changes |
| Numeronym Generator, non-www | 0 | 9 | 6.8 | Small sample; exact query family includes `numeronym` |
| Numeronym Generator, www | 0 | 2 | 8.5 | Same page family; normalize to canonical before analysis |
| Regex Tester, slash www/non-www rows | 0 | 11 | 78.3 (slash row) | Low visibility; do not prioritize snippet edits alone |
| Text Statistics | 0 | 4 | 5.0 | Tiny sample and canonical status needs a fresh check |
| IP Locator subdomain | 1 | 29 | 15.8 | Outside this main-repository implementation scope |

The two Percentage Calculator rows total **224 page impressions and 0 clicks** for the 90-day page report. This is a page-family subtotal across URL variants, not a property total. Query-level detail filtered to that page family returned only three visible query/page rows (four impressions total), including arithmetic expressions such as `0.05*250` and `26000*0.02`; most of the page-level impressions are not attributable to visible query text.

For the latest 28-day period, no query/page rows were returned for Percentage Calculator. This is not evidence of zero demand; it is evidence that the visible query sample is too small for query-based copy decisions.

## 3. URL Inspection sample

### Confirmed indexable canonical targets

The following www URLs returned **Submitted and indexed**, with Google-selected canonical equal to user-declared canonical and successful mobile fetch:

| URL | Last Google crawl |
|---|---|
| `https://www.digdevbox.com/percentage-calculator/` | 2026-12-06 |
| `https://www.digdevbox.com/numeronym-generator/` | 2026-12-07 |
| `https://www.digdevbox.com/markdown-to-html/` | 2026-12-07 |
| `https://www.digdevbox.com/px-rem-converter/` | 2026-12-08 |
| `https://www.digdevbox.com/eta-calculator/` | 2026-12-05 |
| `https://www.digdevbox.com/regex-tester/` | 2026-12-08 |
| `https://www.digdevbox.com/` | 2026-11-27 |

These results confirm indexing for the inspected URLs only, not every route in the sitemap.

### Items requiring careful follow-up

- Non-www homepage and inspected non-www variants of Percentage Calculator, Numeronym Generator, Markdown to HTML, PX/REM Converter, ETA Calculator and Regex Tester were reported as **Page with redirect**, with Google/user canonical pointing to the www target. Their inspected www targets are indexed.
- `https://www.digdevbox.com/text-statistics/` was reported as **Alternate page with proper canonical tag**, with Google and user canonical both pointing to `https://digdevbox.com/text-statistics/`; its last crawl was **2026-09-28**. This is stale evidence. Re-fetch the current page/canonical and inspect again before changing redirects, internal links or canonical output.
- `https://www.digdevbox.com/json-workspace/` was reported as **URL is unknown to Google**. The route was added recently and is recorded in the repository's current sitemap/build work. Verify current sitemap inclusion, rendered canonical and crawlable internal links, then monitor/re-inspect. Do not bulk-submit URLs.
- `https://www.digdevbox.com/api-studio/` was reported unknown to Google, but the app route is intentionally `noindex,follow` and is excluded from indexable routes. This is not an SEO defect and should remain outside landing-page acquisition targets.
- A previously tested `/ip-address-lookup/` candidate was unknown to Google and is not a verified route in this repository. It is excluded from the action list; do not invent a page for it.

## 4. GA4 and consent findings

For 2026-11-08 to 2026-12-05, the connected GA4 property returned:

- Organic Search: **4 sessions, 2 active users, 4 engaged sessions, 100% engagement rate, 0 key events, 0 transactions and CNY 0 purchase revenue**.
- Organic landing-page report: three rows, all under `www.digdevbox.com`: `/` (2 sessions), `/api-studio` (1), and `/regex-memo` (1).
- The property has **nine web streams** spanning the main site and multiple subdomains. A separate all-channel page report also included a Pages Preview hostname with two page views; exclude preview/test hosts from production acquisition reporting unless their traffic is deliberately intended.
- Measurement health reports one active key event (`purchase`) and two diagnostics: `enhanced_measurement_disabled` and `site_search_measurement_disabled`. There were no key-event rows in this date window.

Code-level verification on current main:

- `public/analytics-consent.js` explicitly says it sends **page views only**, and loads GA4 only after an explicit opt-in. It removes query strings from page_location/referrer and avoids tool inputs, files and form values.
- `src/analytics-consent.test.ts` and `src/analytics-consent.e2e.spec.ts` verify accept/reject behavior and that private values are not sent in page-view locations.
- `src/config.ts` defaults Plausible tracking off unless `VITE_TRACKER_ENABLED` is set. Repository source does not establish the current production environment value.
- The current main-site consent script does not emit a `tool_start` → `tool_success` funnel. No product-completion or failure-class event is proven by this GA4 snapshot.

**Do not enable enhanced measurement, site-search reporting, or new conversion events as a shortcut.** First define a consent-respecting, content-free event contract and verify production delivery. Keep user inputs, file contents, filenames and query strings out of analytics.

## 5. Search opportunity join is currently unusable

The OpenSEO Search Opportunity join for the exact overlapping date labels considered **44 GSC page rows** and **3 GA4 organic landing rows**, but matched **0**. All 25 returned candidates were GSC-only; all three GA4 landings were unmatched. It also reported the GSC/GA4 timezone difference.

This does not prove the site has no page-level organic sessions. The sources differ in host coverage (domain-wide GSC vs a multi-stream GA4 property), normalized URL forms, date-boundary timezone and very low sample size. Do not use the generated scores to rank pages until main-host filtering and URL normalization are verified.

Recommended reporting boundary for the main site:
1. GSC: retain the domain property but filter page URLs to `www.digdevbox.com` when producing main-site page reports.
2. GA4: filter `hostName = www.digdevbox.com` for main-site reports and exclude known preview hosts.
3. Normalize protocol, host and trailing slash using the existing source of truth in `src/seo/site.ts`; do not build a second canonical registry.
4. Join only the canonical URL after normalization and disclose that source timezones differ.

## 6. Percentage Calculator: keep the existing page, do not rush a title rewrite

The current English locale source declares:

- Title: `Percentage Calculator — 7 Modes`
- Description: `Calculate percentages, discounts, percentage change, reverse percentages and percentage points. Seven modes plus batch CSV/TSV export and worked formulas.`

The actual product now implements seven supported calculation modes, batch rows, substituted formulas/results, single-row and CSV/TSV copy, and browser-local history. The current snippet copy is specific to those actual capabilities.

A US English desktop SERP sample on 2026-12-08 showed the generic `percentage calculator` query dominated by broad calculator tools (including Calculator.net, PercentageCalculator.net and CalculatorSoup). The `percentage change calculator` SERP included an AI Overview and more specialized change-calculator results; `percentage increase calculator` showed People Also Ask questions alongside dedicated calculators.

The broad intent and the current page capability are aligned. Keep the existing canonical URL and current title/description while collecting a cleaner post-canonical GSC sample. Do not create separate increase/change/discount pages from keyword suggestions alone; the seven-mode page already serves those related tasks.

The keyword research provider returned 149 ideas but included unrelated calculator types and repeated grouped-volume estimates. These results are **not used as a demand baseline**, are not saved to the project keyword bank and must not be quoted as validated search volume for the variants.

## 7. Updated execution order

1. **P0 — Main-host reporting:** apply GSC www-page filters and GA4 hostname filters; remove preview-host traffic from main-site views; normalize canonical URLs before any page-opportunity join.
2. **P0 — Verify canonical outlier:** re-fetch current `/text-statistics/` and its www variant, compare live response/HTML canonical with `src/seo/site.ts`, internal links and sitemap; then re-run URL Inspection after Google has a current crawl. No change from the September 28 result alone.
3. **P1 — JSON Workspace discovery:** verify sitemap inclusion, server-rendered page title/H1/canonical, and crawlable internal links on the current production route. Track indexing separately from the intentional noindex API Studio app route.
4. **P1 — Percentage Calculator measurement:** hold current copy; after a fresh period with canonical URL attribution, compare query/page rows and snippet against the observed SERP. Only edit when a concrete mismatch is found.
5. **P1 — Product event design:** propose content-free, consent-respecting tool start/success/failure events; define no-input/no-file/no-query payload rules, test after opt-in, and never weaken current consent.
6. Continue Bing/AI Search data availability and the remaining URL-level GSC exports through existing Issues #58/#59; do not create new bulk page or indexation work.

## 8. Official guidance used

- Google title links: https://developers.google.com/search/docs/appearance/title-link
- Google snippets and meta descriptions: https://developers.google.com/search/docs/appearance/snippet
- Google Search Essentials: https://developers.google.com/search/docs/essentials

Google says title links are generated automatically using page titles, headings, visible content and link text; snippets are generated primarily from page content and may use meta descriptions when more appropriate. Google does not impose a fixed meta-description character limit. The prior crawler's 60/160-character notices are provider heuristics, not Google hard limits.

## 9. Change boundary

This evidence refresh changes no website code, metadata, routes, sitemap output, consent behavior, tracking configuration, DNS, Cloudflare settings, AdSense status or production deployment. Implementation remains scoped to `yqh-core/dev-tools`; subdomain products and separate repositories are not modified.
