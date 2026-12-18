# DigDevBox Mainline execution checkpoint — 2026-12-18

**Repository:** yqh-core/dev-tools  
**Scope:** https://www.digdevbox.com/ only  
**Current Main docs HEAD:** `b806d53a47f0f607709edae13992ca6c9854fce0` (PR #638 merged)  
**Latest Main application / browser-test source:** `2f4420b7c65a84c46e75adb1442facf451f11a61` (PR #638 merged)  
**Last user-visible Production application / exact accepted marker:** `2f4420b7c65a84c46e75adb1442facf451f11a61` (PR #637; post-deploy smoke and Main crawl passed; PR #638 Production acceptance pending)


## Latest continuation — 2026-12-18 (P0-A/B merged; P0-C/D research)

**Main docs HEAD:** `b806d53a47f0f607709edae13992ca6c9854fce0` (PR #640 merge); **application marker:** `2f4420b7c65a84c46e75adb1442facf451f11a61` (PR #638). Scope remains DigDevBox Main only.

### Merged and active work
- PR #636: P0-A JSON Formatter behavior-regression tests merged; test-only, not a runtime / Production change.
- PR #637: P0-B JWT null-claim display correction merged. Exact-head CI / Verify / Build / Chromium acceptance and JWT responsive artifact passed; Cloudflare Pages Preview passed. Post-deploy Smoke #50270819322 `production-smoke` and `production-homepage-visual` both passed; its scope included crawler-facing checks, Unit Converter / Crontab / CSP, HTTP Status Checker, Unit Converter, Random Port, IPv4, Phone Parser and homepage visuals. It did **not** include a JWT-specific Production browser assertion. SEO crawl #50270819368 deployment wait, Main crawl and downstream quality gate all passed.
- PR #638: P0-A JSON5 parser line/column diagnostics merged as Main `2f4420b7c65a84c46e75adb1442facf451f11a61`. Exact PR head `55358d2b5634eedad232d997377fc5c3fc6428ff`: CI #50271229795 SUCCESS; Verify #50271230122 SUCCESS (Main Chromium 53/53 + Build SUCCESS); CoderKit Preview SUCCESS; responsive artifacts present. Merge-SHA Main CI #50274180771 and full Verify #50274180775 both SUCCESS. Production Smoke #50276139928 confirms the exact deployed marker 2f4420b7; production-smoke and production-homepage-visual passed. Main-only crawl #50276140185 completed deployment wait, Crawl Main and quality gate: 260/260 HTTP 200, 0 404s, 0 redirect hops, 0 crawler transport errors, 0 accepted false positives (26 out-of-scope links skipped). No dedicated JSON Formatter Production interaction browser assertion was executed; the functional browser suite passed in Main Verify.
- P0-C research is complete in the merged audit document; implementation is now active in [PR #641](https://github.com/yqh-core/dev-tools/pull/641): Password deduplicated alphabet + independent Web Crypto sampling; UUID v1 uuid@9 default CSPRNG / random-node bit; deterministic unit + browser assertions. ULID remains KEEP. Final PR head checks pending.
- P0-D pre-screen is complete in `docs/seo/methodology/p0-d-date-and-epoch-converters-audit-2026-12-18.md`: add negative epoch recognition without guessing short ambiguous values; retain manual units; correct the date tools' JWT-primary workflow ordering while preserving JWT cross-links. Implementation is queued after P0-C.

### Current technical SEO boundaries
- Preserve 121 routes, keyword/cluster/guide registries, prerender, canonical, robots, Sitemap and contextual internal-link sources of truth. No new route family or parallel registry.
- Keep initial-HTML indexability, original/rendered canonical parity and truthful structured data. `SoftwareApplication` has `offers.price=0` but no real review / aggregate rating; it is not eligible for Google's Software App rich result. Do not invent ratings. FAQ rich results have retired; keep visible FAQs for real user help, not rich-result chasing.
- Sitemap `lastmod` remains omitted until per-URL significant-content modification timestamps can be generated and verified; never substitute build/deploy time.
- No traffic, GSC, GA4, Bing, ranking, search-volume, ad-performance or revenue data accessed. No protected copy, route, DNS, Cloudflare configuration, Worker, billing, AdSense or CMP setting changed.

### Next sequence
1. Complete PR #641 exact-head CI, full applicable Main Verify, responsive artifact review and Pages Preview; keep Draft / do not merge before terminal SUCCESS.
2. After merge, inspect merge-SHA Main CI / Verify and separately prove exact Production marker, browser acceptance and Main-only crawl / quality gate.
3. Then implement researched P0-D negative-epoch and Date-primary workflow corrections as one coherent batch, preserving ambiguous-unit control and JWT secondary links.
4. Continue the approved P1 task-cluster order. Keep one product-code WIP.

## 1. Production acceptance — Batch 0 COMPLETE

| Gate | Evidence | State |
|---|---|---|
| Route-marker / mixed-version smoke | Production Smoke #50097825268, fail-closed route-marker gate SUCCESS | **CLOSED under #622** |
| Phone Parser Production regression | Same run: spreadsheet-safe/raw CSV, batch bounds, overlong-line recovery, 320/390px — 6/6 passed | **PASS** |
| Fresh Main-only crawl + quality gate | #50097825249, deployment wait + Crawl Main + downstream gate SUCCESS | **PASS** |
| PR #630 post-merge Production browser | #50251801558 orchestration SUCCESS but production jobs SKIPPED | **NOT ACCEPTANCE; historical only** |
| PR #631 exact-head + Main validation | Exact CI #50252493475, Verify #50252493447 incl Chromium E2E, Build, two Pages Previews; Main CI #50254998789 and Verify #50254998768 all SUCCESS | **PASS / MERGED** |
| Post-deploy route smoke | [#50257338617](https://github.com/yqh-core/dev-tools/actions/runs/50257338617), production-smoke SUCCESS; Production marker ancestry to app SHA 9f46e24 proved | **PASS** |
| Homepage Production visual | Same run, production-homepage-visual SUCCESS; 8/8 baseline tests; screenshots / geometry uploaded | **PASS** |
| Supporting Production tool regressions | HTTP Status Checker 5/5, Unit Converter 4/4, Random Port Generator 2/2, IPv4 Subnet Calculator 6/6, Phone Parser 6/6 | **PASS** |
| Full-site crawl for classifier / docs-only changes | No deployable site content changed; wait/crawl/quality-gate jobs skipped by design | **NOT REQUIRED** |

**Issue #622:** CLOSED / completed for route-marker, Phone Parser and fresh crawl acceptance. The historical mixed-marker serving-layer cause remains UNKNOWN.  
**Issue #627:** CLOSED / completed after a real Production homepage visual lane executed and passed; see [the full acceptance record](acceptance-2026-12-18-production-homepage-visual.md).

### Retained homepage evidence

Artifact: `production-homepage-visual-50257338617.zip`  
Artifact ID: `17209595145`; size 2,670,105 bytes; screenshots and geometry JSON for 320×740, 360×800, 390×844 and 1440×900, plus dark/light and saved-locale / browser-language cross-cases.

The geometry records show document width equals the viewport width at all four baseline viewport sizes. Hero/title/search fit within the viewport; consent stays in document flow and does not overlap preview or first featured card. Manual screenshot inspection found no first-fold clipping or page-level horizontal overflow.

## 2. PR #631 Production trigger correction

PR #631 changed only the release classifier and regression tests. Homepage E2E spec / classifier-only changes now trigger Production browser acceptance:
- shouldSmoke=true
- waitForDeploy=false
- checkHomepageVisual=true
- current accepted Production deployment; no new site deployment wait
- no full-site crawl

The real run #50257338617 confirms that the corrected path works. The initial PR #630 post-merge skipped jobs remain historical evidence explaining why this classifier correction was needed; they are not the final acceptance result.

## 3. P0-A — JSON Formatter discovery complete; implementation is next code batch

Audit: [P0-A JSON Formatter product-truth and competitor review](p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md), merged in PR #633.

Source facts: JSON5 parser; default recursive key sort; indent 3 default; raw input and preferences persist in browser localStorage; safe-number guard. EN/ZH guides still describe strict JSON and insertion-order preservation; English locked title includes Diff although the formatter component has no diff action; keyword map includes JSONL formatter although JSONL/NDJSON is a distinct line-oriented task.

Direct product-page comparisons include JSONLint Formatter / Editor / JSONL Validator, JSONFormatter.org, JSONFormatters.org, JSON-Formatter.org, JSON Crack and Online JSON Formatter. These are product-feature comparisons, not ranking claims.

Decision: KEEP existing one-document formatter; keep JSON Workspace and JSON Diff distinct; add JSON5 / sorting / error-diagnostic regressions before any product behavior changes; do not claim JSONL support. Public guide/title/H1/meta/About/FAQ/Privacy remains frozen under S1–S12 / S1′ until formal clearance. Browser localStorage is local persistence, not cloud sync or proof of server upload; it is still storage and is not encrypted by the app.

## 4. P0-B — JWT Parser pre-screen complete

Audit: [P0-B JWT Parser inspection / claim-fidelity review](p0-b-jwt-parser-inspection-and-claim-fidelity-audit-2026-12-18.md), merged in PR #634.

Current tool is a three-segment compact JWS decoder only: it decodes Header and Payload, preserves the opaque signature segment and explicitly says signatures are not verified. Tests check the token is not present in request URLs/bodies. It does not verify signatures, validate issuer / audience / expiry for trust, sign, fetch JWKS or decrypt JWE.

Candidate narrow claim-fidelity issue: primitive claim values use Lodash `toString(value)`; Lodash `toString(null)` returns an empty string, so a JSON null claim may display blank. Confirm with service + E2E regression for null, empty string, false and zero before a narrow correction. Do not add verification / key / JWKS / JWE features.

## 5. Google Search technical guidance

- Dec 17: original HTML and rendered canonical should match.
- Dec 15: initial source-level noindex may cause Google to skip rendering; intended indexable pages must not rely on hydration to remove it.
- Dec 7: `<lastmod>` must use W3C Datetime; if time is included, add timezone offset; update only for significant page changes.
- Current `scripts/build-seo.mjs` `buildSitemap()` emits `<loc>` and `<changefreq>`, not `<lastmod>`. This is a safe omission because no trustworthy per-URL significant modification timestamp exists. Do not use build/deploy time as a proxy. Google ignores `<changefreq>` and `<priority>`; existing weekly/monthly values are not crawl schedules or ranking signals.

## 6. Commercialization decision

All products remain free / local-first. Organic Search is the acquisition path. AdSense is intended publisher revenue only after owner-side Sites approval, ads.txt crawler status, Policy Center (including Regulatory / TCF) and certified CMP / Privacy & Messaging evidence.

Issue #196 remains BLOCKED / UNKNOWN. Google docs distinguish Site Ready from ads.txt Authorized, require a Google-certified IAB TCF CMP for personalized ads in EEA / UK / Switzerland, and require privacy disclosures to match data collection / use caused by publisher products. CMP certification is not a complete legal compliance review. GA4 analytics consent is not ad consent.

No AdSense account, review, placement, Auto ads, CMP, consent, payment, DNS, Cloudflare, Pages, Worker or Production setting was changed. No paid tier, subscription, paywall, paid API quota, checkout, affiliate or sponsorship was introduced.

## 7. Measurement and operating boundaries

No GSC, GA4, Bing, traffic, ranking, search-volume, ad-performance, earnings or revenue data accessed. Main site only. No sibling-site work. No new URLs / parallel SEO registries / thin or near-duplicate pages. S1–S12 / S1′ public-copy freeze preserved.

## 8. Next actions

1. Start the P0-A JSON Formatter product-code batch as one coherent code + tests WIP, with JSON5 parsing / sorting semantics and diagnostics regression. No public copy changes without clearance.
2. After P0-A, address the narrow P0-B JWT null-claim fidelity case with service + browser regression; retain decode-only safety boundary.
3. Continue existing P1 tool audits by task cluster, then P2 / P3 and six non-cluster routes. Every route requires dated direct competitor inspection, source-backed product facts and a KEEP / FIX / DIFFERENTIATE / NOT_APPLICABLE / DO_NOT_BUILD decision.
4. One code WIP at a time; exact-head CI / Verify, Preview and separate Production acceptance. Full-site crawl only for deployable HTML / runtime changes.

## Source records

- [Issue #622](https://github.com/yqh-core/dev-tools/issues/622)
- [Issue #627 — closed](https://github.com/yqh-core/dev-tools/issues/627)
- [Issue #64 SEO continuity](https://github.com/yqh-core/dev-tools/issues/64)
- [Issue #196 AdSense owner-side readiness](https://github.com/yqh-core/dev-tools/issues/196)
- [PR #631 Production browser classifier](https://github.com/yqh-core/dev-tools/pull/631)
- [PR #633 P0-A JSON Formatter audit](https://github.com/yqh-core/dev-tools/pull/633)
- [PR #634 P0-B JWT Parser audit](https://github.com/yqh-core/dev-tools/pull/634)
- [Production homepage acceptance #50257338617](https://github.com/yqh-core/dev-tools/actions/runs/50257338617)
- [Previous full-site crawl + gate #50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249)
