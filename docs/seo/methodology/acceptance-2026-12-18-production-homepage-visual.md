# Production acceptance — homepage visual lane closed (2026-12-18)

**Site:** https://www.digdevbox.com/  
**Repository:** yqh-core/dev-tools  
**Acceptance workflow:** [Post-deploy SEO smoke #50257338617](https://github.com/yqh-core/dev-tools/actions/runs/50257338617)  
**Production marker:** app build `9f46e24f8bb0743f5719798ac7989d18e27dfa5` (proven descendant of the PR #631 accepted app source)  
**Current docs-only Main at the time of the smoke:** `5073e8fb0e1d12bbff90fc5935627a2cc5a7d5f6`

## 1. Required Production jobs

| Job | Conclusion | Result |
|---|---|---|
| detect-site-changes | SUCCESS | Correctly classified the homepage E2E / classifier-only change as a Production browser-control input. |
| production-smoke | SUCCESS | Route-marker identity / ancestry, Production homepage H1, canonical host redirects, robots, Sitemap availability, legacy noindex, selected tool/guide routes, six unique route-specific 1200×630 social cards, representative tool contracts and enforcing CSP all passed. |
| production-homepage-visual | SUCCESS | Full current Production browser lane and homepage visual baseline completed; screenshots and geometry uploaded. |

This closes [Issue #627](https://github.com/yqh-core/dev-tools/issues/627). The earlier PR #630 follow-up runs that showed workflow-level SUCCESS with skipped Production jobs remain historical non-acceptance; #50257338617 is the first actual post-PR #631 Production visual execution.

## 2. Production browser regression results

| Surface / journey | Tests | Result |
|---|---:|---|
| HTTP Status Checker no-cache HTML / same-build marker | Direct route smoke | PASS |
| Unit Converter Production interactions, EN/ZH, 320–1440px | 4 | **4 passed** |
| HTTP Status Checker mocked journeys, EN/ZH, 320–1440px | 5 | **5 passed** |
| Random Port Generator assets / Generate / Refresh / Copy, desktop + 320px | 2 | **2 passed** |
| IPv4 Subnet Calculator assets / calculations / block navigation / 320px | 6 | **6 passed** |
| Phone Parser spreadsheet-safe + raw CSV export | 6 | **6 passed** |
| Homepage visual baseline (existing hero / locale / consent / first-fold / responsive assertions) | 8 | **8 passed** |

No Playwright assertion was removed or weakened. Third-party hosts were not blocked and consent defaults were not changed.

## 3. Homepage screenshot / geometry artifact

[Download evidence from workflow #50257338617](https://github.com/yqh-core/dev-tools/actions/runs/50257338617)  
Artifact: `production-homepage-visual-50257338617.zip`  
Artifact ID: `17209595145`  
Size: 2,670,105 bytes; retained and not expired at acceptance.

The artifact contains baseline screenshots and geometry JSON for:
- 320×740
- 360×800
- 390×844
- 1440×900

It also includes dark/light desktop and mobile screenshots and saved-locale / browser-language cross-cases for English and Chinese.

The geometry records confirm `documentWidth === viewport.width` for the 320 / 360 / 390 / 1440 baseline viewports. The hero, title and primary search controls remain within the viewport; consent remains in normal document flow and does not overlap the preview or first featured card. Manual visual spot-checks of 320px, 360px, 390px and 1440px screenshots found no first-fold clipping or horizontal page overflow.

## 4. SEO crawl disposition

The separate full-site Production crawl workflow correctly skipped deployment wait, crawl and quality-gate jobs for this classifier / E2E-only change: no deployable product HTML or runtime content changed. This acceptance does **not** claim a new full-site crawl. The last executed Main-only crawl and quality gate remain [#50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249), SUCCESS for the PR #623 app lineage.

## 5. Issue / plan disposition

- [Issue #627](https://github.com/yqh-core/dev-tools/issues/627): CLOSED / completed after the required real Production jobs passed.
- [Issue #622](https://github.com/yqh-core/dev-tools/issues/622): remains CLOSED / completed for its narrower route-marker / Phone Parser / crawl criteria; its historical mixed-marker serving-layer cause remains UNKNOWN.
- Batch 0 / Foundation Production acceptance is now complete.
- Next code batch: P0-A JSON Formatter on the existing route, with one active code WIP, regression tests and public-copy freeze retained; then P0-B JWT claim-value fidelity as a later bounded batch.

No product UI, route, public copy, SEO metadata, canonical, Sitemap content, ad / consent, DNS, Cloudflare / Pages / Worker or Production configuration was changed to achieve this acceptance. No traffic, GSC, GA4, ranking or revenue data was accessed.
