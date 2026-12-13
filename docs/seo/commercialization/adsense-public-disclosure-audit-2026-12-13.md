# AdSense public-disclosure and consent-source audit — 2026-12-13

> Status: **PREPARED / PUBLIC-COPY RELEASE HELD**. This is a source-level disclosure audit, not an AdSense account approval, live ad-serving determination, legal opinion, CMP certification or Production authorization.

## Scope and method

Reviewed the current Main source at `3a052e4112a25a618e6054203cc86f748bdcb3f6` and the active documentation/code WIP branch. This audit reads repository source and tests only. It does not query traffic, GA4/GSC/Bing performance, ranking, ad-performance or revenue data; it does not access or mutate AdSense account settings, issue a review request, change consent or ad code, or publish page content.

Relevant source snapshots:

| Source | Main blob SHA | Finding |
|---|---|---|
| `src/content/legal/privacy.en.md` | `91b6a5cd4733dd8215d875340acd68f96a8a0eab` | Last updated 2026-09-19; says Google Analytics is not deployed, describes only one local-storage preference and says the site does not use cookies to track behavior. |
| `src/content/legal/privacy.zh.md` | `e3ecf30f8df65cb03d890b76a578738149ae726e` | Same material statements in Chinese; same last-updated date. |
| `public/analytics-consent.js` | `655c9aaff10a05287713982db4480736cc6f4b4a` | Main-only GA4 consent flow; stores `digdevbox.analytics-consent.v1`, loads GA4 after explicit analytics acceptance, sends path-only page views after the script loads, and supports rejection/revocation and cookie cleanup. |
| `src/analytics-consent.test.ts` | `ac40f58e9de08fab7217161c0732845fce70898e` | Tests source behavior for first-use consent, reject/no-load, accept/load/page-view, settings, revocation and cookie cleanup. These tests were inspected, not executed by this audit. |
| `src/seo/site-faqs.ts` | `288a2cc51e1037d3dd9b357bd68ed194c85734a5` | Site FAQ says three features make requests to the site's own service: WHOIS, HTTP status and On this day. |
| `src/tools/today-in-history/today-in-history.vue` | `ec7a3cbf78777ed1777027e6ff20fbf50cc9fc77` | On this day automatically calls the internal `/api/today` route when the page mounts. |
| `functions/api/today.js` | `7cf79637567310bada6986ab7e93fea133202ffe` | `/api/today` uses an in-function curated dataset and returns the date's events; it is a site-owned Pages Function, not a third-party API call. |
| `index.html` | `3d7d2585704ffc3e99608ef7734d9069e6dc98f1` | Contains the AdSense publisher meta and asynchronous `adsbygoogle.js` loader. This is distinct from the GA4 analytics script. |
| `public/ads.txt` | `aad594b354202953ea92ab45a79ed733c4be9e9e` | Contains the publisher seller declaration; this does not establish site approval or ad serving. |

## Findings requiring public-copy reconciliation

### 1. Privacy policy says Google Analytics is not deployed, while Main now contains an opt-in GA4 flow

Both language versions of the Privacy Policy still say Google Analytics is not deployed. The Main analytics script instead implements a conditional GA4 path:

- Before an analytics decision, the prompt is shown and the GA4 loader is not inserted.
- Rejecting analytics stores a rejection choice and does not load GA4 or emit page views.
- Accepting analytics stores an acceptance choice, inserts the GA4 loader and, after script load, sends path-only page views.
- The saved choice is stored under `digdevbox.analytics-consent.v1`; this is an additional local-storage item beyond the single interface preference described in the current Privacy Policy.
- The script also contains consent revocation and GA-cookie cleanup behavior.

This is a source-code behavior description. It does not establish how many visitors accepted analytics, whether a given browser currently has an analytics cookie, or any traffic/performance result. The existing absolute statements (“Google Analytics is not deployed”, “one local-storage preference”, and no behavior-tracking cookies) need a coordinated EN/ZH disclosure review against the deployed conditional behavior.

### 2. Privacy Policy describes two backend-query features; the FAQ and current source describe three request paths

The Privacy Policy names WHOIS and Website Status as features that submit a query to the site's backend. The current site FAQ names a third path, On this day. Its page automatically requests the site's own `/api/today` Pages Function, which reads a bundled dataset.

The useful distinction for a future copy reconciliation is between **user-entered query data** (WHOIS domain and Website Status URL) and the **page's automatic request for the date's curated events** (On this day). The current FAQ's broader count is supported by source; the privacy copy should not imply the backend has only two request paths. The audit does not claim that On this day calls an external third-party service.

### 3. Analytics consent must not be presented as advertising consent

The GA4 consent script is explicitly an analytics gate. The AdSense loader exists separately in `index.html`, and the repository's `public/ads.txt` line is seller authorization evidence only. These files do not reveal the live AdSense Sites approval state, account Policy Center state, Privacy & Messaging configuration, current CMP selection, or whether Auto ads/ad requests are active.

Google's publisher guidance requires a Google-certified CMP integrated with the IAB TCF when serving personalized ads to users in the EEA, UK and Switzerland. The applicable account configuration and published message must be verified in the owner account; no certification or region-level serving eligibility is inferred here.

Official references:
- Google AdSense: [CMP / TCF requirements for publishers](https://support.google.com/adsense/answer/13554116)
- Google AdSense: [Set up and manage your CMP](https://support.google.com/adsense/answer/7670013)
- Google AdSense: [Policy Center](https://support.google.com/adsense/answer/9485926)
- Google AdSense: [Check the status of your AdSense sites](https://support.google.com/adsense/answer/12170222)


### Current Policy Center navigation note — checked 2026-12-13

Google's 15 October 2026 AdSense announcement says the former standalone downloadable TCF error report was removed from **Brand Safety → Content → Blocking controls → European regulations**. TCF-string errors are now surfaced in **Policy Center** under **Regulatory issue**. The current Policy Center guide separately describes consent/CMP and TCF-string problems as regulatory issues, including “Consent requirement: No CMP” and “TCF: CMP status error” examples.

For owner-side evidence, capture the current Policy Center **Regulatory issue** details and affected site/ad-serving status; do not rely on the retired standalone TCF error report as the only evidence. Also capture any **Policy issue** and advertiser-preference entries separately. This changes where the owner should inspect current TCF evidence, not the need to verify the actual Sites approval, ads.txt, CMP identity/certification, Privacy & Messaging configuration and ad-serving status.

Official current references:
- [Google AdSense announcements — “TCF error report migration to Policy center” (15 October 2026)](https://support.google.com/adsense/announcements/9189068?hl=en)
- [Understand policy issues, regulatory issues, advertiser preferences, and ad serving statuses](https://support.google.com/adsense/answer/15689616)

## Required disposition

1. Keep Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) **BLOCKED / UNKNOWN** until the owner supplies current Sites (site URL, exact approval status, exact ads.txt status), site-detail issue panels, Policy Center including Policy and Regulatory / TCF issues, and Privacy & Messaging / CMP configuration evidence.
2. Treat the Privacy Policy and FAQ changes as **PREPARED / NOT AUTHORIZED FOR COPY EXECUTION** under the current S1′ editorial freeze. Do not directly edit `src/content/legal/privacy.en.md`, `src/content/legal/privacy.zh.md` or `src/seo/site-faqs.ts` in this batch.
3. Once formal copy clearance exists, make one coordinated English/Chinese disclosure update and add a regression guard that prevents the stale “Google Analytics is not deployed” statement and the two-vs-three request-path mismatch from returning. Validate the wording against current code, not assumptions about actual account-side ad serving.
4. Keep GA4 analytics choice, AdSense advertising consent/CMP, site approval and ads.txt as separate concepts. Do not weaken analytics choice or introduce an ad-consent script as an unreviewed substitute for the publisher account's CMP configuration.

## Unchanged boundaries

No public page copy, FAQ, title, H1, description, URL, keyword map, canonical, robots, Sitemap, locale/indexation policy, ad placement, AdSense loader, analytics-consent code, CMP, account setting, payment setting, Production configuration or DNS/Cloudflare setting was changed. No AdSense review was requested. No tests, lint, typecheck, build, CI or browser run was executed as part of this source audit.
