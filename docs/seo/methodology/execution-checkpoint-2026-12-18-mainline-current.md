# DigDevBox Mainline execution checkpoint — 2026-12-18

**Repository:** yqh-core/dev-tools  
**Scope:** https://www.digdevbox.com/ only  
**Current Main HEAD:** 9f46e24f8bb0743f5719798ac7989d18e27dfa5d (PR #631 merged)  
**Last user-visible application release / known Production marker:** f90d9182ceab103b1d87ef25d4678f3400219694 (PR #620)  
**Production diagnostic workflow revision:** 8dc48a414775af9d033cbe4f6205743c05ba465

## 1. Production / release acceptance

| Gate | Evidence | State |
|---|---|---|
| Route build-marker parity / mixed-version smoke | Production Smoke #50097825268 — fail-closed route-marker parity gate SUCCESS | **CLOSED under #622** |
| Phone Parser Production browser tasks | Same run, 6/6 passed: spreadsheet-safe/raw CSV, batch limits, overlong-line recovery, 320px/390px layout | **PASS** |
| Fresh Main-only Production crawl + quality gate | #50097825249 — deployment wait, Crawl Main and downstream quality gate SUCCESS | **PASS** |
| Homepage visual lane before PR #630 | Production Smoke #50097825268 — homepage root navigation timed out on default load wait; other route tasks and Phone Parser passed | **OPEN under #627** |
| PR #630 | Merged; only changed homepage E2E navigation wait from load to domcontentloaded. Its post-merge Production jobs were SKIPPED. | **MERGED; NOT PRODUCTION ACCEPTANCE** |
| PR #631 | Merged as Main 9f46e24f8bb0743f5719798ac7989d18e27dfa5d. Exact-head CI #50252493475, Verify #50252493447 (including Main Chromium E2E cohort), Build and CoderKit / API Studio Preview checks SUCCESS. | **MERGED** |
| PR #631 Main push checks | CI #50254998789 and Verify #50254998768 are still IN_PROGRESS at checkpoint time. | **PENDING** |
| PR #631 downstream Production smoke | The normal post-deploy workflow is expected after successful Main Verify. It must execute the production-smoke and production-homepage-visual jobs against the current accepted deployment with waitForDeploy=false. | **PENDING — must inspect actual jobs** |
| Full-site SEO crawl for #631 | No deployable product/HTML content changed; the full-site crawl should remain skipped. | **NOT REQUIRED** |

**Issue disposition:** #622 is CLOSED / completed for its scoped route-marker, Phone Parser and crawl criteria. #627 remains OPEN until a real Production homepage visual lane executes and passes. The historical mixed-marker serving-layer cause remains UNKNOWN; do not claim a Cloudflare/cache root cause.

## 2. Why PR #631 was necessary

PR #630 only changed the Playwright homepage visual spec. The existing deployability classifier correctly recognized it as a non-deployable test file but did not also trigger the production-browser acceptance lane; workflow-level SUCCESS concealed that the smoke/visual/crawl jobs were SKIPPED.

PR #631 changes only the release-classification contract and regression tests. Homepage visual spec or classifier-only changes now count as Production browser-control inputs:
- shouldSmoke=true
- waitForDeploy=false
- checkHomepageVisual=true
- no new site deployment wait
- no full-site crawl

No production UI, public copy, routes, SEO metadata, canonical, Sitemap, AdSense loader, consent behavior, DNS, Cloudflare or Pages configuration changed in PR #631.

**Current next verification:** after Main CI #50254998789 and Verify #50254998768 complete, inspect the automatically triggered Post-deploy Smoke. Confirm the route smoke succeeds and the homepage visual browser job actually runs. Keep #627 open if it is skipped, fails or has not reached terminal success.

## 3. P0-A — JSON Formatter product-truth and competitor audit

The detailed internal review is in [p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md](p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md).

Verified source behavior:
- /json-prettify uses JSON5 parsing, a default recursive object-key sort, a sort toggle, indent size 3 by default and browser localStorage for raw JSON + settings.
- Unsafe integer precision is rejected before parse/serialization.
- EN/ZH guides still describe strict JSON input and insertion-order preservation; the locked English title still contains “Diff” although this formatter component has no diff action.
- The keyword map includes “JSONL formatter”, but JSONL/NDJSON is a distinct line-oriented task, not single-document JSON formatting.
- Browser localStorage is local persistence, not cloud sync or proof of server upload; it is still storage and is not encrypted by the app. The existing Privacy page's “one interface preference” statement is incomplete relative to the tool inventory.

Direct product pages inspected (2026-12-18): JSONLint Formatter / Editor / JSONL Validator, JSONFormatter.org, JSONFormatters.org, JSON-Formatter.org, JSON Crack and Online JSON Formatter. These are product feature comparisons, not Google ranking positions.

Decision:
- KEEP the existing single-document formatter route and main intent.
- KEEP JSON Workspace and JSON Diff as distinct neighboring workflows.
- KEEP JSON5 and key sorting, but add explicit regression tests before changing product behavior.
- Treat precise line/column error feedback as a differentiation candidate.
- Do not claim JSONL support or duplicate tree/graph workbench features.
- Public copy, title/H1/meta, About, FAQ and Privacy remain protected by S1–S12 / S1′; no edits without formal clearance.

The documentation PR based on the older Main e51ce2b is being reconciled onto the current Main 9f46e24 before it is re-opened; do not merge the stale branch as-is.

## 4. Google Search guidance

The Dec 18 guidance note records:
- Dec 17: original-HTML and rendered canonical URLs should agree.
- Dec 15: pages intended for indexing should not ship an initial-HTML noindex expecting hydration to remove it.
- Dec 7: sitemap lastmod uses W3C Datetime; when a time is included it needs a timezone offset; it should only change for significant page updates, not unrelated cosmetic or E2E-only changes.

No parallel keyword registry, thin page, new locale URL family or bulk copy rewrite is authorized. Keep existing route/keyword/cluster/canonical/robots/Sitemap/prerender sources of truth.

## 5. Commercialization decision

The controlling model remains all-free / local-first. Organic Search is the acquisition path; AdSense is the intended publisher revenue path only after each property independently satisfies owner-side approval, policy and consent requirements.

Issue #196 remains **BLOCKED / UNKNOWN** pending owner-side AdSense Sites approval and ads.txt crawler state, site details and Policy Center (including Regulatory / TCF), and Privacy & Messaging / Google-certified CMP evidence. GA4 analytics consent is not advertising consent. No AdSense review request, ad placement, Auto ads, CMP, consent, payment, publisher account, DNS, Cloudflare, Worker, Pages or Production setting changed. No paid tier, subscription, paywall, paid API quota, checkout, affiliate or sponsorship introduced.

## 6. Measurement boundary

No traffic, Search Console, GA4, Bing performance, rankings, ad-performance, earnings or revenue data was accessed for this checkpoint. Technical smoke/crawl outputs are release gates, not evidence of Google indexing, rankings or revenue.

## 7. Current next actions

1. Wait for normal Main CI #50254998789 and Verify #50254998768 terminal results; do not dispatch duplicate workflows.
2. Inspect the normal post-merge Post-deploy Smoke and confirm production-smoke + production-homepage-visual jobs are actually executed and successful; close #627 only after that exact result.
3. Finish the P0-A documentation PR on top of current Main 9f46e24 and rerun its docs-only Verify / Build / Preview checks; do not merge the stale e51ce2b base.
4. Only after Batch 0 production acceptance is complete, begin the next P0 product-code batch with one active code WIP, exact-head CI/Verify and separate Production verification.

## Source records

- [Issue #622 — scoped route-marker acceptance, closed](https://github.com/yqh-core/dev-tools/issues/622)
- [Issue #627 — homepage Production visual lane](https://github.com/yqh-core/dev-tools/issues/627)
- [Issue #196 — AdSense owner-side readiness](https://github.com/yqh-core/dev-tools/issues/196)
- [PR #630 — homepage DOM readiness wait](https://github.com/yqh-core/dev-tools/pull/630)
- [PR #631 — Production browser acceptance trigger, merged](https://github.com/yqh-core/dev-tools/pull/631)
- [PR #632 — P0-A documentation on its prior base, being reconciled](https://github.com/yqh-core/dev-tools/pull/632)
- [Production Smoke #50097825268](https://github.com/yqh-core/dev-tools/actions/runs/50097825268)
- [Main-only crawl #50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249)