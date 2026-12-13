## Latest exact-head checkpoint — 2026-12-13 (12:20 Asia/Taipei)

**Current Main:** `44fba1895b0e6733d677ddafac74fdbf82b0c171` (PR #533 documentation-only). **Application/runtime baseline:** `18d33b95a851f132f9f243170ff2de72704fa21c`.

### PR #530 — exact CSP Worker validation
- Candidate `9de0172fbb3f01f72529b5cc61f68c1dab871a7f): CI #49064583227 **SUCCESS**; Verify #49064583229 **SUCCESS** including full Main Chromium cohort, typecheck/build, API Studio product validation and aggregate build.
- Dedicated Preview #49064583249 **FAILED BEFORE BROWSER TESTS**. Its 36-attempt readiness step saw stale CoderKit build marker `14582b4f1467d85c99f9bba82a2ade064623ac2d` on every attempt; exact-head check-runs had no `Cloudflare Pages: coderkit` check. The prior response headers were returned, and the production-header assertion, Chromium setup and Worker-policy/network tests were skipped.
- Conclusion: the code's Main/CI acceptance is green, but the new Worker-only CSP behavior remains **UNVERIFIED**. Failure is a CoderKit Preview deployment/readiness blocker, not a demonstrated Worker policy regression. Keep PR #530 open and do not merge.
- Candidate trigger correction: add `src/tools/api-debugger/script-*.ts` to the CSP Preview workflow's PR path filters and document the Worker response-CSP contract beside the isolated Worker runtime. This makes relevant Worker source changes trigger both CoderKit's app build and the dedicated Preview acceptance. It is staged for a new single exact-head validation; success has not yet been observed.

### SEO/product work queue
- P2 WIP branch `test/p2-hash-json-converter-acceptance-20261213`: 22 proposed browser cases for Hash Text, JSON Minify and JSON to XML across existing routes only. Includes optional XML root/item naming behavior to match frozen route description. Static source review only; not yet validated or merged.
- Existing SEO architecture remains authoritative. No new URLs, keyword-map changes, S1′ copy changes, canonical/robots/Sitemap/locale changes.
- Commercial gates: JSON Workspace free/local-first/no-account; API Studio B2B deferred; AdSense BLOCKED/UNKNOWN pending owner-side evidence. Google TCF report moved to Policy Center → Regulatory issue on 2026-10-15; see Issue #196. Disclosure audits remain prepared/source-only, no public copy clearance.

No traffic, GSC, GA4, Bing performance, rankings, analytics, ad-performance or revenue data was accessed. No Production, DNS, Cloudflare Pages configuration, consent, ad, account or payment changes were made. The previous Actions billing snapshot remains historical; no manual re-runs/dispatches were made.

---

# DigDevBox SEO execution checkpoint — 2026-12-13

**Current Main:** `f426e0796ec62eec104bea11f0bebc962ec5248d` (documentation-only child of application-code baseline `18d33b95a851f132f9f243170ff2de72704fa21c`)  
**Repository:** `yqh-core/dev-tools`  
**Scope:** Existing DigDevBox main-site routes, technical SEO, product quality and commercialization readiness.

## Integrated work and verified evidence

- PR #527 integrated the consolidated existing-route browser acceptance, mobile layout, homepage discovery and bounded post-deploy smoke changes.
- PR #529 integrated repository positioning, the existing JSON Workspace entry, canonical URL-backed tool links and source-derived README generation. The exact-head README guard passed and the generated list contained 121 unique canonical links.
- Post-merge Main CI #48993233987 and Verify #48993233965 passed. Post-deploy smoke #48993261772 passed. Production SEO crawl #48993261781 passed with 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors and zero accepted false positives. This proves technical crawl integrity for that run only; it does not prove search visibility, indexing, traffic, demand or revenue.

## Existing-route E2E coverage reconciliation — 2026-12-13

- The current source tree has 121 tool `index.ts` directories and 92 local Playwright E2E spec files. All 92 are included in the Main Verify Chromium invocation and the workflow ownership contract; no existing local spec is missing from either list.
- The exact PR #527 candidate `55a4e0abb12cf08f0c501557b83ce6dd2916f118` contains the same 92 specs. Exact Verify [#48989992975](https://github.com/yqh-core/dev-tools/actions/runs/48989992975) completed SUCCESS; the Main validation and targeted Chromium E2E steps completed SUCCESS.
- The old six-route “next” cohort—Color Converter, JSON to CSV, JSON to YAML, List Converter, Text to Binary and Text to Unicode—is already integrated and included in that successful exact-head run. Do not duplicate it.
- Twenty-nine tool folders have no same-folder E2E spec; three PDF siblings are covered by the shared `src/tools/pdf-merge/pdf-tools.e2e.spec.ts`. The other 26 are only candidates for source/route review, not confirmed functional test gaps. Details and next proposed targets: [coverage reconciliation](acceptance-coverage-reconciliation-2026-12-13.md).
- No browser or unit test was run during this source audit.

## PR #530 — Preview-only CSP Worker investigation (exact-head artifact diagnosis)

- Earlier Preview evidence confirmed the API Debugger Worker asset and same-origin mocked relay returned HTTP 200, while user-script execution failed under the Worker response CSP. The relay was not shown to be down.
- Current branch: `csp-observe`; exact head `14582b4f1467d85c99f9bba82a2ade064623ac2d`. This head only changed two browser expectations from `Tests 2/2` to `pm.test 2/2`; this was not sufficient to fix Worker execution.
- Dedicated Preview [#49063467794](https://github.com/yqh-core/dev-tools/actions/runs/49063467794): the general page-level Report-Only observation passed, but API Debugger Worker acceptance failed. Actual summary: `1/1 sent · 1 failed · Tests 0/0 · Iterations 1`. User-script test callbacks did not execute; the direct-network assertion was not reached.
- Read-only review of Playwright trace in artifact [#16655330329](https://github.com/yqh-core/dev-tools/actions/runs/49063467794/artifacts/16655330329) shows `/assets/script-worker-b2b75ebb.js` returned HTTP 200 with the generic site-wide enforcing CSP (`script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' ...`), not a path-specific Worker policy and without `'unsafe-eval'`. This is consistent with the existing Worker execution/CSP incompatibility, but the run does not prove the intended isolated Worker policy has been applied.
- CI #49063468098 and Verify #49063467813 were still `in_progress` at the last status read. Do not treat earlier-head success as evidence for this exact head. No manual dispatch or rerun was performed.
- PR #530 remains open/release-held. A verifiable **Preview-only** Worker response-policy mechanism and Worker-side error/policy instrumentation are required before acceptance. Preserve the committed/source Production header unchanged; do not add global `'unsafe-eval'` or modify Production CSP, CORS, DNS or Cloudflare settings.

## Commercialization decision

- **JSON Workspace:** Keep all nine current operations free, local-first and no-account. Saved workspace continuity, cloud sync, durable sharing and collaboration remain unvalidated hypotheses; do not set a price, add a paywall, require accounts, create remote storage or implement checkout.
- **API Studio:** Defer team/B2B monetization until there is evidence of a repeated costly workflow and a real server-side security, privacy, retention, deletion, support and operating-cost design (Issue #303).
- **AdSense:** Remains BLOCKED/UNKNOWN. Current owner-side Sites status, ads.txt status, Policy Center findings and Privacy & Messaging / certified TCF CMP evidence are not recorded (Issue #196). GA4 analytics consent is not an advertising CMP. No review request, placement or consent/account change.
- Affiliate, sponsorship, paid listings and paid template/download packs remain deferred; no partner, evidence-backed paid deliverable or commercial terms have been established.

## Next work, in order

1. Reconcile the active PR #530 diagnostic candidate as a test/Preview-only change: fix the runner-summary label and six lint quotes; do not repeat its workflows until billing is confirmed unblocked.
2. Prepare one source-backed browser-acceptance batch for existing routes Hash Text, JSON Minify and JSON to XML. Reuse Verify's current Chromium lane and workflow ownership guard; no new workflow/job/runner/Playwright project.
3. Inspect additional same-folder E2E candidates only where source behavior, risk or task correctness justifies a browser test. The 29-folder inventory is not itself proof of missing acceptance.
4. Keep effective Production CSP/CORS header origin explicitly UNKNOWN until direct response evidence exists; Preview tests cannot establish Production headers.
5. Keep Issue #64, this checkpoint, the coverage reconciliation and `docs/seo/README.md` synchronized to exact Main/PR SHAs and terminal validation evidence.

## Owner constraints

- Do not query or report traffic, GSC, GA4, Bing performance, rankings, search-performance reports or analytics.
- Preserve S1′ protected page copy, route inventory, keyword map, canonical, robots, Sitemap, locale and consent.
- No thin/doorway pages, unsupported search-volume claims or external paid SEO spend.
- Keep DigDevBox main-site changes in `yqh-core/dev-tools`; other subdomains/repositories are outside this scope.
- **Actions billing (owner-reported last snapshot; not refreshed):** included compute was $12.00/$12.00; five budgets (Actions AI Credit SKUs, Codespaces, Packages, Actions and Git LFS) were $0 with “Usage blocked”; an earlier job-start message cited failed recent payment or a spending-limit increase. The included-usage reset was estimated near 2027-01-01 at the time of that snapshot. Do not dispatch/re-run blocked jobs; inspect existing results read-only and resume one consolidated exact-head validation only after the owner confirms billing is unblocked.
- CI, Preview and crawler runs do not imply a Production deployment, ranking, indexation, customer demand or revenue. No Production deployment, payment/provider setup, ad/consent changes or Cloudflare/DNS/Pages setting mutations are authorized by this record.

