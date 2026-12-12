# DigDevBox SEO execution checkpoint — 2026-12-13

**Current Main:** `18d33b95a851f132f9f243170ff2de72704fa21c`  
**Repository:** `yqh-core/dev-tools`  
**Scope:** Existing DigDevBox main-site routes, technical SEO, product quality and commercialization readiness.

## Integrated work and verified evidence

- PR #527 integrated the consolidated existing-route browser acceptance, mobile layout, homepage discovery and bounded post-deploy smoke changes.
- PR #529 integrated repository positioning, the existing JSON Workspace entry, canonical URL-backed tool links and source-derived README generation. The exact-head README guard passed and the generated list contained 121 unique canonical links.
- Post-merge Main CI #48993233987 and Verify #48993233965 passed. Post-deploy smoke #48993261772 passed. Production SEO crawl #48993261781 passed with 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors and zero accepted false positives. This proves technical crawl integrity for that run only; it does not prove search visibility, indexing, traffic, demand or revenue.

## PR #530 — Preview-only CSP Worker investigation

### What passed

- Candidate commit `d2a5beb050ea09008ea76665a2d2269e7c49a37f` replaces the faulty shell back-reference parser with `grep -oE ... | cut`.
- Run #48997598740 passed the exact Preview marker/identity check, Report-Only header presence check and assertion that committed production header source remained unchanged.
- The script Worker loaded from same-origin with HTTP 200; the synthetic same-origin `/api/apiproxy` response was also HTTP 200.

### What failed / what it means

- The browser suite did not pass. The homepage test attempted to click `home-demo-run` at 1440px when the control was not visible at that viewport. Fix the test expectation; do not infer a homepage regression.
- The API Debugger collection runner reported `1/1 sent · 1 failed · Tests 0/0`; the submitted `pm.test` was not executed. Both Preview enforcing and Report-Only `script-src` directives omit `'unsafe-eval'`. Main source `src/tools/api-debugger/script-worker.ts` captures `RawFunction = Function` and invokes it to compile user-submitted text. This is the leading explanation for the script failure, but the trace did not capture the Worker-side exception or `securitypolicyviolation` event directly. Keep the exact cause as TO_VERIFY until Worker-side instrumentation confirms it.
- CI #48997598780 and Verify #48997598765 failed one static contract because the workflow file was added to its own `pull_request.paths` filter. The contract intentionally excludes workflow-only orchestration changes from the fixed Pages Preview trigger; downstream product-validation jobs were cancelled. Remove only that self-trigger path before further work.
- Do not merge PR #530 as a passing compatibility change. Do not modify `public/_headers`, enforcing CSP, Production CORS/CSP, Cloudflare settings, DNS, consent or AdSense. Never add `'unsafe-eval'` as a shortcut. The compatibility issue requires a defensible script-execution architecture or a fully validated, isolated design; current evidence does not authorize a policy change.

## Commercialization decision

- **JSON Workspace:** Keep all nine current operations free, local-first and no-account. Saved workspace continuity, cloud sync, durable sharing and collaboration remain unvalidated hypotheses; do not set a price, add a paywall, require accounts, create remote storage or implement checkout.
- **API Studio:** Defer team/B2B monetization until there is evidence of a repeated costly workflow and a real server-side security, privacy, retention, deletion, support and operating-cost design (Issue #303).
- **AdSense:** Remains BLOCKED/UNKNOWN. Current owner-side Sites status, ads.txt status, Policy Center findings and Privacy & Messaging / certified TCF CMP evidence are not recorded (Issue #196). GA4 analytics consent is not an advertising CMP. No review request, placement or consent/account change.
- Affiliate, sponsorship, paid listings and paid template/download packs remain deferred; no partner, evidence-backed paid deliverable or commercial terms have been established.

## Next work, in order

1. Resolve the PR #530 test/workflow defects without weakening production policy; capture Worker-side CSP/exception evidence before making any compatibility claim.
2. Decide an execution architecture that preserves the sandbox's isolation boundaries while respecting the enforcing CSP; do not select a shortcut that requires unapproved unsafe-eval.
3. Continue source-backed acceptance and product-quality work on existing canonical routes; prioritize task correctness, keyboard/mobile behavior, first-screen task clarity, real examples and accurate privacy/data-flow wording. Do not rewrite frozen S1′ copy.
4. Keep effective Production CSP/CORS header origin explicitly UNKNOWN until direct response evidence is available; do not infer it from static Pages behavior or Preview headers.
5. Keep Issue #64, this checkpoint and `docs/seo/README.md` synchronized to exact Main/PR SHAs and terminal validation evidence.

## Owner constraints

- Do not query or report traffic, GSC, GA4, Bing performance, rankings, search-performance reports or analytics.
- Preserve S1′ protected page copy, route inventory, keyword map, canonical, robots, Sitemap, locale and consent.
- No thin/doorway pages, unsupported search-volume claims or external paid SEO spend.
- Keep DigDevBox main-site changes in `yqh-core/dev-tools`; other subdomains/repositories are outside this scope.
- CI, Preview and crawler runs do not imply a Production deployment, ranking, indexation, customer demand or revenue. No Production deployment, payment/provider setup, ad/consent changes or Cloudflare/DNS/Pages setting mutations are authorized by this record.

