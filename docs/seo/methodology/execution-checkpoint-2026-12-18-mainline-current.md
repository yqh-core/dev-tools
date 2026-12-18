# DigDevBox Mainline execution checkpoint — 2026-12-18

**Repository:** yqh-core/dev-tools  
**Scope:** https://www.digdevbox.com/ only  
**Current Main documentation HEAD:** 6fe9d9b412f67319797e3e1863993af42dee8ffc (PR #633 merged; docs-only)  
**Latest Main app / browser-test source:** 9f46e24f8bb0743f5719798ac7989d18e27dfa5 (PR #631 merged; classifier/tests only)  
**Last user-visible Production app release / known marker:** f90d9182ceab103b1d87ef25d4678f3400219694 (PR #620)

## 1. Production acceptance

| Gate | Evidence | State |
|---|---|---|
| Route-marker / mixed-version smoke | Production Smoke #50097825268, fail-closed route-marker gate SUCCESS | **CLOSED under #622** |
| Phone Parser Production browser | Same run: CSV safety, batch limits, overlong-line recovery and responsive tests 6/6 | **PASS** |
| Fresh Main-only crawl + quality gate | #50097825249, deploy wait + Crawl Main + downstream gate SUCCESS | **PASS** |
| PR #630 post-merge Production browser | Post-deploy smoke #50251801558 reported workflow SUCCESS but production-smoke / homepage-visual jobs SKIPPED | **NOT ACCEPTANCE** |
| PR #631 exact-head checks | CI #50252493475, Verify #50252493447 including Main Chromium E2E, Build and both Pages Preview checks SUCCESS | **MERGED** |
| PR #631 Main CI | #50254998789 | **SUCCESS** |
| PR #631 Main Verify | #50254998768 remains IN_PROGRESS in `main-validation`, step “E2E — JSON Workspace privacy, P0 tools, image/network tools, SVG and key workflows”; earlier setup, dependencies, quality gates, build and Chromium install passed; no failure recorded at last inspection | **PENDING** |
| PR #631 downstream Production smoke | After successful Main Verify, must run `production-smoke` and `production-homepage-visual` against current Production with `waitForDeploy=false` | **PENDING — not yet observed** |
| Full-site crawl for PR #631 | No deployable product / HTML content changed | **NOT REQUIRED** |
| PR #633 documentation batch | Merged as `6fe9d9b`; exact PR CI docs-only classification success; Verify Build success; Main docs-tip Verify #50256008904 pending at last lookup | **MERGED / Main Verify pending** |

**Issue #622:** CLOSED / completed for its original acceptance criteria. Historical mixed-marker serving-layer cause remains UNKNOWN.  
**Issue #627:** OPEN. Close only after a real Production homepage visual lane has executed and the existing UI / screenshot assertions pass. An outer workflow SUCCESS with skipped jobs is not acceptance.

## 2. PR #631 Production trigger correction

PR #631 changes only the release classifier and regression tests. Homepage E2E spec / classifier-only changes now count as Production browser-control inputs:
- shouldSmoke=true
- waitForDeploy=false
- checkHomepageVisual=true
- current accepted Production deployment, no new deployment wait
- no full-site crawl

After Main Verify #50254998768 reaches terminal SUCCESS, inspect the automatically triggered Post-deploy Smoke. Confirm `production-smoke` and `production-homepage-visual` both actually execute and pass. If either job is skipped or fails, keep #627 open and investigate the exact classifier / job result. Do not dispatch or re-run jobs manually.

## 3. P0-A — JSON Formatter discovery complete

Audit: [P0-A JSON Formatter product-truth and competitor review](p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md), merged in PR #633.

Source facts: JSON5 parser; default recursive key sort; default indent 3; raw input and preferences persisted in browser localStorage; safe-number guard; service/browser tests do not yet explicitly cover all JSON5 dialect cases. EN/ZH guides still describe strict JSON and insertion-order preservation; English title includes Diff but this formatter component has no diff action; keyword map includes JSONL formatter although JSONL/NDJSON is a distinct line-oriented task.

Direct product-page comparisons: JSONLint Formatter / Editor / JSONL Validator, JSONFormatter.org, JSONFormatters.org, JSON-Formatter.org, JSON Crack and Online JSON Formatter. These are product feature comparisons, not Google ranking claims.

Decision: KEEP existing single-document formatter; keep JSON Workspace and JSON Diff distinct; test JSON5 and error diagnostics; do not claim JSONL support; do not change public copy until S1–S12 / S1′ clearance. Browser localStorage is local persistence, not cloud sync or proof of server upload; it is still storage and is not encrypted by the app.

## 4. P0-B — JWT Parser pre-screen complete

Audit: [P0-B JWT Parser inspection / claim fidelity review](p0-b-jwt-parser-inspection-and-claim-fidelity-audit-2026-12-18.md).

Source facts: decode-only three-part compact JWS; validates segment count / whitespace / Base64URL syntax; decodes Header and Payload, preserves signature text unchanged; does not verify signatures, validate issuer / audience / expiry for trust, sign, fetch JWKS or decrypt JWE. Unit / browser tests cover malformed input, not-verified messaging, localization, responsive UI and that pasted token does not appear in request URL/body.

Candidate product defect: service uses Lodash `toString(value)` for primitive claims; Lodash documents `toString(null) === ''`, so JSON `null` claims can display blank and collapse with empty string. Add service + E2E regression to distinguish `null`, empty string, `false` and `0` before a narrow fix. This behavior is source-derived and must be confirmed by the regression before implementation.

Decision: KEEP existing route and decode-only safety boundary. Do not add signature verification, key entry, JWKS fetching or JWE as part of this task. Any future verification requires a separate threat model and explicit algorithm / issuer / audience policy.

## 5. Google Search technical guidance

- Dec 17: original HTML and rendered canonical should match.
- Dec 15: initial source-level noindex may cause Google to skip rendering; intended indexable pages must not rely on hydration to remove it.
- Dec 7: `<lastmod>` must use W3C Datetime; when time is given, include a timezone offset; update only for significant page changes.
- Current `scripts/build-seo.mjs` `buildSitemap()` emits `<loc>` and `<changefreq>`, not `<lastmod>`. This is a safe omission because no trustworthy per-URL significant modification timestamp is available. Do not insert the build date as a proxy. Google ignores `<changefreq>` and `<priority>`; existing weekly/monthly values are not crawl schedules or ranking signals.

## 6. Commercialization decision

All products remain free / local-first. Organic Search is the acquisition path. AdSense is intended publisher revenue only after owner-side Sites approval, ads.txt crawler state, Policy Center (including Regulatory / TCF) and certified CMP / Privacy & Messaging evidence.

Issue #196 remains BLOCKED / UNKNOWN. GA4 analytics consent is not ad consent. No AdSense account, review, ad placement, Auto ads, CMP, consent, payment, DNS, Cloudflare, Pages, Worker or Production setting was changed. No paid tier, subscription, paywall, paid API quota, checkout, affiliate or sponsorship introduced.

## 7. Measurement and operating boundaries

No GSC, GA4, Bing, traffic, ranking, search-volume, ad-performance, earnings or revenue data accessed. Main site only. No sibling-site work. No new URLs / parallel SEO registries / thin or near-duplicate pages. S1–S12 / S1′ public-copy freeze preserved.

## 8. Next actions

1. Let Main Verify #50254998768 finish; inspect normal Post-deploy Smoke and require actual `production-smoke` + `production-homepage-visual` SUCCESS before closing #627.
2. After Batch 0 closes, start P0-A JSON Formatter implementation as one code + tests batch, preserving public-copy freeze.
3. Then P0-B JWT claim-fidelity regression: build a valid sample token with a null claim; prove current blank rendering; add service + browser tests and narrowly preserve null distinctly without adding verification / key features.
4. One code WIP at a time; exact-head CI / Verify and separate Production verification.

## Source records

- [Issue #622](https://github.com/yqh-core/dev-tools/issues/622)
- [Issue #627](https://github.com/yqh-core/dev-tools/issues/627)
- [Issue #64 SEO continuity](https://github.com/yqh-core/dev-tools/issues/64)
- [PR #631 classifier fix](https://github.com/yqh-core/dev-tools/pull/631)
- [PR #633 P0-A research](https://github.com/yqh-core/dev-tools/pull/633)
- [P0-B JWT Parser audit](p0-b-jwt-parser-inspection-and-claim-fidelity-audit-2026-12-18.md)
- [Production Smoke #50097825268](https://github.com/yqh-core/dev-tools/actions/runs/50097825268)
- [Main-only crawl #50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249)