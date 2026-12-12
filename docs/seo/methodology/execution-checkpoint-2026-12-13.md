# DigDevBox SEO execution checkpoint — 2026-12-13

**Current Main:** `18d33b95a851f132f9f243170ff2de72704fa21c`  
**Repository:** `yqh-core/dev-tools`  
**Scope:** Existing DigDevBox main-site routes, technical SEO, product quality and commercialization readiness.

## Integrated work and verified evidence

- PR #527 integrated the consolidated existing-route browser-acceptance, mobile layout, homepage discovery and bounded post-deploy smoke changes as Main `f11f7fa1c98e738797ece80626696c16b51d154a`. Exact CI/Verify passed, including 490 Main Chromium tests and the required responsive/build/artifact gates.
- PR #529 integrated the repository positioning, JSON Workspace entry, canonical URL-backed tool links and source-derived README generator as current Main `18d33b95a851f132f9f243170ff2de72704fa21c`. Exact CI #48992159681 and Verify #48992159700 passed; `sync-readme.mjs --check` passed; the generated list had 121 unique canonical links.
- Post-merge Main CI #48993233987 and Verify #48993233965 passed. Post-deploy smoke #48993261772 passed. Production SEO crawl #48993261781 passed with 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors and zero accepted false positives. This is technical validation, not analytics or business-performance evidence.

## Current CSP compatibility candidate

PR #530 observes the actual API Debugger script Worker under a script-only Report-Only policy on the dedicated `csp-observe` Cloudflare Pages Preview. The synthetic `/api/apiproxy` response is mocked same-origin; no external upstream request is made.

- The first custom run (#48996039987) failed before browser tests. Its SHA extraction command emitted literal `\\1` rather than the 40-character HTML build marker; it timed out at the Preview identity gate. This was a test-orchestration failure, not evidence of a production CSP violation.
- Candidate commit `d2a5beb050ea09008ea76665a2d2269e7c49a37f` changed the marker extraction to `grep -oE ... | cut`. The subsequent custom run #48997598740 passed the Preview identity, Report-Only header and unchanged-production-header gates, then entered Chromium observation.
- Exact CI #48997598780 and Verify #48997598765 found one static contract failure: the workflow file itself was added to its own `pull_request.paths` list. The repository contract deliberately excludes workflow-only orchestration changes from the fixed Pages Preview job; CI validates those workflow changes instead. Remove only that self-trigger path, keep the parser fix, and trigger the next custom observation through the already-watched E2E spec path after the active Chromium cohort terminates.
- Do not merge this candidate until custom browser observation, exact-head CI/Verify, required Pages checks and mergeability are terminal and successful. Do not change enforcing CSP, `public/_headers`, Production CORS/CSP, Cloudflare settings, DNS, consent or AdSense as part of this test.

## Commercialization decision

- **JSON Workspace:** Keep all nine current operations free, local-first and no-account. Saved workspace continuity, cloud sync, durable sharing and collaboration remain unvalidated hypotheses; do not set a price, add a paywall, require accounts, create remote storage or implement checkout.
- **API Studio:** Defer team/B2B monetization until there is evidence of a repeated costly workflow and a real server-side security, privacy, retention, deletion, support and operating-cost design (Issue #303).
- **AdSense:** Remains BLOCKED/UNKNOWN. Current owner-side Sites status, ads.txt status, Policy Center findings and Privacy & Messaging / certified TCF CMP evidence are not recorded (Issue #196). The GA4 analytics opt-in is not an advertising CMP. No review request, placement or consent/account change.
- Affiliate, sponsorship, paid listings and a downloadable template pack remain deferred; no partner, evidence-backed paid deliverable or commercial terms have been established.

## Next work, in order

1. Finish the active PR #530 browser cohort, fix the exact workflow-contract finding without widening its two-file scope or changing production policy, then require a fresh exact-head validation set.
2. Continue source-backed acceptance and product-quality work on existing canonical routes; prioritize user-visible correctness, keyboard/mobile behavior, first-screen task clarity, real examples and accurate privacy/data-flow wording. Do not rewrite frozen S1′ copy.
3. Keep effective Production CSP/CORS header origin explicitly UNKNOWN until direct response evidence is available; do not infer it from static Pages behavior or Preview headers.
4. Keep Issue #64 and `docs/seo/README.md` synchronized to exact Main/PR SHAs and terminal validation evidence.

## Owner constraints

- Do not query or report traffic, GSC, GA4, Bing performance, rankings, search-performance reports or analytics.
- Preserve S1′ protected page copy, route inventory, keyword map, canonical, robots, Sitemap, locale and consent.
- No thin/doorway pages, unsupported search-volume claims or external paid SEO spend.
- Keep DigDevBox main-site changes in `yqh-core/dev-tools`; other subdomains/repositories are outside this scope.
- CI, Preview and crawler runs do not imply a production code deployment, ranking, indexing, customer demand or revenue. No Production deployment, payment/provider setup, ads/consent changes or Cloudflare/DNS setting mutations are authorized by this record.

