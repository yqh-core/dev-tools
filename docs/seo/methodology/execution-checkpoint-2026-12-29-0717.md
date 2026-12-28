# DigDevBox Main SEO execution checkpoint — 2026-12-29 07:17 +08

## Scope and evidence boundary
- Active implementation scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Sister-site SEO is queued until Main's current release and production acceptance are reconciled. Do not start parallel portfolio work.
- No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data was accessed or used in this checkpoint.
- All tools remain free and browser-local-first. Never sell, transmit or forward user-entered tool inputs.

## GitHub state reconciliation
- Connected GitHub inventory: 18 repositories under `yqh-core`.
- The previously recorded active Basic Auth candidate, Issue #726 / PR #727, is now reported by GitHub as **closed / merged** (PR #727 merged at 2026-12-28 23:15:48Z; Issue #726 closed as completed). This supersedes the stale 2026-12-29 07:08 handoff text in Issue #64 that still described PR #727 as Draft/open.
- PR #727's documented change is limited to the existing `/basic-auth-generator/` route: contextual display of the already-approved HTTPS warning for valid non-loopback HTTP targets; loopback HTTP remains supported; invalid or credential-embedded URLs do not trigger the warning; no URL fetch, rewrite, blocking or credential transmission.
- P0-F Regex Tester sticky `y` support, PR #723, is also recorded as merged. P0-G Python UTF-8 Authorization-header correction, PR #704, was already merged and must not be repeated.
- **Not yet re-verified in this checkpoint:** current Main HEAD after PR #727, post-merge Main CI/Verify, exact production deployment marker, and post-deploy Production smoke/crawl. Do not infer these from the PR merge state or predecessor checks. The next release gate is to reconcile these exact states before opening another product-code batch.
- Historical Issue #64 note for PR #727 is stale on merge state and should be corrected in the next issue handoff; retain its no-traffic and scope boundaries.

## WSL environment
- The connected inventory returned 18 `yqh-core` repositories; a repository-name/description search did not identify the separately mentioned open-source WSL environment.
- No local WSL execution, acceptance result, runner change or hosted-runner bypass is claimed.
- Do not reuse DigImg's private repository runner for public `dev-tools`. Inspect and integrate the WSL project only after its exact repository URL is identified.

## Current Google Search Central guidance checked
Official sources reviewed on 2026-12-29:
- Search Central documentation updates: https://developers.google.com/search/updates
  - December 15: JavaScript canonicalization guidance. Keep the canonical in original HTML identical to the rendered canonical; if parity cannot be guaranteed, omit it from the original HTML rather than emitting a conflicting value.
  - December 15: JavaScript `noindex` guidance. Do not put an initial-HTML `noindex` on a page that may need to be indexed and then rely on JavaScript to reverse it.
  - December 9: documentation clarifies that smaller, ongoing core updates can reflect content improvements; do not wait for a named broad update to improve genuinely useful pages.
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
  - Preserve the crawl → render → index model, useful initial HTML, crawlable `<a href>` links, accessible resources and stable canonical signals. Pre-rendering remains useful for users and crawlers.
- Canonical consolidation: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
  - Redirects and canonical annotations are stronger signals than sitemap inclusion; internal links should consistently point to canonical URLs. Do not use `noindex` as a canonicalization substitute.
- Search Essentials: https://developers.google.com/search/docs/essentials
  - Prioritize helpful, reliable, people-first content, descriptive language and crawlable links. Technical eligibility does not guarantee crawling, indexing or serving.

## Six-video method and execution rules
Continue the integrated workflow already stored in the SEO knowledge base:
1. Define the user job and site/page scope.
2. Validate search intent and SERP competitors when research is authorized and useful; do not substitute volume/rank reports for user value.
3. Cluster intent and map it to the existing URL architecture.
4. Write a page/product brief around a real task and a clear differentiation.
5. Improve the tool's correctness, usability, examples and original explanatory value.
6. Complete on-page, internal-link, accessibility, mobile and technical QA.
7. Pass exact-head CI / Verify / Preview gates; separately verify Production after an authorized release.
8. Record evidence and iterate without expanding thin or duplicate pages.
No fixed keyword density, word-count, heading-count or internal-link-count targets. Community/forum posts are diagnostic anecdotes only and never override Google documentation or repository/production evidence.

## Commercialization and privacy
- All tools remain free; organic search is the acquisition strategy.
- AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP, consent or account setting was changed.
- Affiliate and lead-generation partnerships are future, separate commercial work. Any lead referral must be optional, explicit and revocable, disclosing the recipient, purpose and exact fields before submission. Never collect or sell credentials, private files, or free-tool inputs.
- Do not invent traffic, conversion or revenue claims in partner applications. Use only verified, permitted business facts.

## Next bounded work
1. Reconcile current Main HEAD and the merge commit for PR #727.
2. Read exact-head post-merge CI and Verify results; do not transfer predecessor checks.
3. Confirm the exact Production marker and production smoke/crawl result. Treat technical crawl acceptance as distinct from Google indexation or ranking.
4. Review the Main-only SEO batch plan against the reconciled tree and choose one evidence-backed existing-route improvement. Keep Issue #197's historical GSC/CTR work out of scope while traffic/GSC data remains disallowed.
5. Only after Main is closed and stable should sister-site SEO execution be scheduled.

