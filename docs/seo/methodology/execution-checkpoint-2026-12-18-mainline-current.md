# DigDevBox Mainline execution checkpoint — 2026-12-18

**Repository:** yqh-core/dev-tools  
**Scope:** https://www.digdevbox.com/ only  
**Main source HEAD:** 9d795ded99db3063387c5b74c55e23bb1a752114 (PR #630)  
**Last user-visible application release / known Production marker:** f90d9182ceab103b1d87ef25d4678f3400219694 (PR #620)  
**Production diagnostic workflow revision:** 8dc48a414775af9d033cbe4f6205743c05ba465 (PR #623)

## 1. Current acceptance state

| Gate | Evidence | State |
|---|---|---|
| Route build-marker parity / mixed-version smoke | Production Smoke #50097825268, job production-smoke #154461361578 — SUCCESS; fail-closed parity gate completed without mismatch | **CLOSED under #622** |
| Phone Parser Production browser tasks | Same run, 6/6 passed: spreadsheet-safe/raw CSV, batch limits, overlong-line recovery, 320px/390px layout | **PASS** |
| Fresh Main-only Production crawl + quality gate | #50097825249: deployment wait, Crawl Main and downstream quality gate — SUCCESS | **PASS** |
| Homepage Production visual lane before PR #630 | Same run #50097825268: homepage root navigation waited for load and timed out; other route tasks and Phone Parser passed | **OPEN under #627** |
| PR #630 exact-head validation | CI #50249359561, Verify #50249359545 and Cloudflare Pages Preview checks — SUCCESS | **MERGED** |
| PR #630 Main validation | Main CI #50251718097 and Verify #50251718044 — SUCCESS | **PASS** |
| PR #630 post-merge Production validation | Post-deploy SEO smoke #50251801558: workflow SUCCESS but production-smoke and production-homepage-visual jobs SKIPPED. SEO crawl audit #50251801470: workflow SUCCESS but wait/crawl/quality-gate jobs SKIPPED. | **NOT RUN; NOT ACCEPTANCE** |
| Corrected trigger path | PR #631 classifies homepage E2E spec / release-classifier updates as browser-control changes. Exact head d8035dcf4318906b92bfbf33326a01c72b2e9846; CI / Verify were queued at checkpoint time. | **OPEN / VALIDATION PENDING** |

**Issue disposition:** #622 is CLOSED / completed for its scoped route-marker, Phone Parser and crawl criteria. #627 remains OPEN. The historical mixed-marker serving-layer cause remains UNKNOWN; do not claim a Cloudflare/cache cause.

## 2. Why PR #630 did not produce a Production visual result

PR #630 only changed src/pages/homepage-visual-baseline.e2e.spec.ts. The Main CI and Verify succeeded, but the post-deploy release classifier correctly recognized the spec as non-deployable and returned check_homepage_visual=false. Consequently the production-smoke / homepage visual jobs were skipped; the separate crawl workflow also skipped its deployment wait, crawl and quality gate because no deployable site files changed.

The workflow-level SUCCESS states mean the orchestration ended without a failed job; they do not mean the skipped Production browser or crawl jobs passed.

## 3. PR #631 trigger correction

The existing shared classifier now treats these changes as Production smoke control inputs:
- src/pages/homepage-visual-baseline.e2e.spec.ts
- scripts/detect-post-deploy-release.mjs (the classifier itself)

For a homepage E2E / classifier-only change, the expected classification is:
- shouldSmoke=true
- waitForDeploy=false
- checkHomepageVisual=true
- no deployable site files and no new Cloudflare deployment wait
- existing Production route smoke + browser journeys run against the current accepted deployment
- the separate full-site SEO crawl remains skipped

Unit tests cover both the direct classification decision and current-Main resolution for a test-only commit. PR #631 must pass exact-head CI and Verify before merge. Its Main push should then trigger the normal Post-deploy smoke and Production browser jobs because the classifier itself is explicitly a browser-control file. Keep #627 open until that actual Production homepage visual run completes and every current UI / screenshot assertion passes.

The browser lane retains the existing hero, locale, consent, first-fold and 320 / 360 / 390 / 1440px screenshot checks, as well as the existing route tasks. No third-party host is blocked; no assertion or consent behavior is weakened.

## 4. SEO execution order after Batch 0

- Finish Batch 0 only after #627's real Production browser lane passes.
- Then start Batch 1 / P0-A on the existing /json-prettify/ route. Apply the documented research-to-product method: validate the real user task and SERP intent; test current implementation and direct competitors; compare supported formats, limits, error recovery, mobile behavior, accessibility and data handling; then record KEEP / FIX / DIFFERENTIATE / NOT_APPLICABLE / DO_NOT_BUILD.
- Continue using src/seo/keyword-map.ts, src/seo/routes.ts, src/seo/clusters.ts, existing title locks, guides, prerender and crawl gates as the single sources of truth. No parallel keyword registry or route expansion.
- Do not modify S1–S12 / S1′ protected public copy, title/H1/meta locks, locale architecture, canonical ownership, Sitemap policy or the 30% guide novelty floor without documented evidence and release clearance.
- A successful technical crawl is a release-quality gate; it is not evidence of Google indexing, rankings or revenue.

## 5. Commercialization decision

The controlling decision remains all-free / local-first. Organic Search is the acquisition path; AdSense is the intended publisher-revenue path only after each property independently satisfies owner-side readiness and Google's applicable policy/consent requirements.

Issue #196 remains BLOCKED / UNKNOWN. Required owner-side evidence includes AdSense Sites approval and ads.txt status, Site Details and Policy Center (including Regulatory / TCF), and Privacy & Messaging / Google-certified CMP evidence. The existing GA4 consent prompt is analytics-only, not an advertising CMP. A public ads.txt seller declaration or the source AdSense loader does not prove site approval or ad serving.

No AdSense review request, ad placement, Auto ads, CMP, consent, payment, account, DNS, Cloudflare, Worker, Pages or Production setting was changed. No paid tier, subscription, paywall, paid API quota, checkout, affiliate or sponsorship was introduced. The all-free decision supersedes older paid-product hypotheses.

## 6. Measurement and operating boundary

No traffic, Search Console, GA4, Bing performance, ranking, ad-performance, earnings or revenue data was accessed for this checkpoint. Decisions are based on repository source, product/test contracts and already-authorized Production acceptance evidence.

Do not manually re-run workflows simply to obtain green statuses. Do not retry blocked CI/billing paths. Observe only the normal Main CI / Verify and Production workflows triggered by merge, and investigate a real terminal failure using its retained evidence.

## 7. Current next action

**Single next action:** complete PR #631's exact-head CI / Verify, then merge only if all checks pass. The expected Main Production run will then exercise the currently accepted deployment with the existing homepage visual browser lane and no unnecessary full-site crawl. Close #627 only if that real Production lane completes successfully; otherwise fix the first evidenced UI/resource failure without reducing coverage.

## Source records

- [Issue #622 — scoped route-marker acceptance, now closed](https://github.com/yqh-core/dev-tools/issues/622)
- [Issue #627 — homepage Production visual lane](https://github.com/yqh-core/dev-tools/issues/627)
- [PR #630 — DOM readiness wait adjustment](https://github.com/yqh-core/dev-tools/pull/630)
- [PR #631 — ensure E2E acceptance changes trigger Production browser lane](https://github.com/yqh-core/dev-tools/pull/631)
- [Production Smoke #50097825268](https://github.com/yqh-core/dev-tools/actions/runs/50097825268)
- [Main-only crawl #50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249)
- [Post-deploy smoke after #630 #50251801558](https://github.com/yqh-core/dev-tools/actions/runs/50251801558)
- [SEO crawl workflow after #630 #50251801470](https://github.com/yqh-core/dev-tools/actions/runs/50251801470)
- [All-free / Search / AdSense policy](../commercialization/free-first-google-search-adsense-model-2026-12-13.md)
