# DigDevBox Main SEO execution checkpoint — 2026-12-29 07:22 +08

## Scope and evidence boundary
- Active implementation scope: DigDevBox Main only, `yqh-core/dev-tools` / https://digdevbox.com/.
- Sister-site SEO remains queued until Main release/acceptance closure. No parallel portfolio implementation.
- No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data accessed or used.
- All user-facing tools remain free and browser-local-first. Never sell, transmit or forward user-entered tool inputs.

## GitHub state
- PR #723 (P0-F Regex Tester sticky `y`) merged.
- PR #727 / Issue #726 (P1 Basic Auth contextual HTTPS guidance) merged/closed. Application merge SHA: `f0fbf14838160225c07bdf046c437f9d893b08c7`.
- Main HEAD at the documentation checkpoint: `495b15b7ecdbd742b62d28363ddf49da2f2c78fc`.
- Main push CI #52406762740 and Verify #52406762789: SUCCESS for documentation-only checkpoint.
- PR #728 documentation-only reconciliation: exact-head CI #52407403456 and Verify #52407403441: SUCCESS; Build and docs-only classification succeeded; Main application validation and API Studio validation were correctly skipped. Cloudflare Pages API Studio check was still in progress at latest inspection and is outside DigDevBox Main scope.

## Production deployment and crawl acceptance
- SEO Production Crawl run #52406662096 (run 2074) was triggered for the successful Main Verify on application merge SHA `f0fbf14838160225c07bdf046c437f9d893b08c7`.
- The wait-for-deploy job received `TARGET_SHA=f0fbf14838160225c07bdf046c437f9d893b08c7` and logged: “Exact Cloudflare deployment succeeded; all later Main commits are proven non-deployable.”
- Main crawl job #162109861708: SUCCESS. Quality gate job #162112258249: SUCCESS.
- Crawl: 260 visited URLs, all 260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors, 26 out-of-scope links skipped. Gate output: “PASS: Main site passed the production SEO crawl gate.”
- Five direct Cloudflare edge probes all returned HTTP 200 and `Content-Encoding: br`: homepage, /tools/, /api-debugger/, /json-workspace/, /guides/token-generator/.
- Hashed JS/CSS assets passed the one-year immutable cache check; stable files passed revalidation checks. Sampled legacy archive URLs passed HTTP 2xx + `noindex,follow`.
- SiteOne crawler still reported “251 page(s) do not support Brotli compression” even though the five direct edge probes all confirmed Brotli. Treat this as a tool/analyzer discrepancy, not grounds for a Cloudflare policy change. It also reported no WebP/AVIF images; inspect actual image payloads before treating that as a problem.

## Production Smoke discrepancy
- Post-deploy Production Smoke run #52406662093 failed in the strict crawler-facing page check.
- Exact accepted Production SHA was `f0fbf14838160225c07bdf046c437f9d893b08c7`.
- Initial concurrent homepage probes: Googlebot returned the accepted SHA, while a normal-browser probe briefly returned the previous SHA `6ad7b38414231f6862b4b7c2c4c912179e83c77a`.
- Four subsequent sequential probes (Googlebot, normal browser, Googlebot repeat, normal-browser repeat) all returned the accepted SHA `f0fbf14838160225c07bdf046c437f9d893b08c7`.
- Deployment-preview comparison: Googlebot received HTTP 404; normal browser received HTTP 200 with the accepted SHA. The smoke harness failed closed on the initial mixed pair and preview UA mismatch.
- Interpretation: the observed evidence is consistent with a transient mixed edge response and/or a preview-only user-agent restriction. It does not prove a persistent Production mismatch, but it also does not justify marking Production Smoke PASS.
- Preserve the strict failure evidence. Do not purge Cloudflare cache, change Pages settings, weaken the test, or rerun hosted Actions solely from this one observation. A read-only owner-controlled WSL probe may help establish whether the discrepancy is reproducible, once the separate WSL environment is identified.
- Homepage visual job was skipped by the change detector; no fresh visual acceptance is claimed.
- Production application marker is confirmed as `f0fbf14838160225c07bdf046c437f9d893b08c7`; this supersedes the earlier P0-H marker `97407954a1c931e4ce309a97db806a9943548a5e`. Production crawl acceptance is verified; Production Smoke and visual acceptance remain separate gates.

## Run 2079 reconciliation
- SEO Production Crawl run #52406887826 (run 2079) is COMPLETED.
- Detector job succeeded and found only `docs/seo/main-site-plan/BATCH-PLAN.md` changed.
- Wait-for-deploy, crawl and quality-gate jobs were correctly SKIPPED because the change was project-control documentation only. It is neither a pending crawl nor a production crawl failure.

## Google Search Central and six-video method
- The six-video methodology remains the operating framework: user task and SERP evidence first; keyword clusters mapped to appropriate existing URLs; content/tool pages must complete the user task; on-page and internal links support comprehension; technical SEO protects discovery, crawling, rendering and indexing; trust and useful references support differentiation; iteration follows verified evidence.
- Current Search Central updates reviewed: https://developers.google.com/search/updates (JavaScript canonical consistency, initial `noindex`, smaller core updates and sitemap guidance).
- JavaScript SEO guidance: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics.
- Canonical guidance: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls.
- Search Central Community discussion on “Discovered – currently not indexed”: https://support.google.com/webmasters/thread/481090923. Treat this as crawl-prioritization context, not proof of a specific page defect.
- Community competitor feedback is qualitative only: API developers mention unnecessary account/workspace complexity for simple requests; JSON-tool users value local processing, immediate formatting, clear errors and nested inspection. Reddit examples: https://www.reddit.com/r/DeveloperToolsHub/comments/1vleuo6/has_anyone_found_a_lightweight_postman/ and https://www.reddit.com/r/json/comments/1v4zyig. These are anecdotal, not representative demand or conversion data.
- Do not add pages/features based only on forum anecdotes; use them to test the existing free, privacy-aware, lightweight task-completion proposition.

## WSL and runner boundary
- Connected GitHub inventory: 18 repositories under `yqh-core`; repository-name/description search did not identify the separately mentioned open-source WSL environment.
- `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` describes an in-repository owner-run local validation path; it does not prove that the separate WSL environment was found or executed.
- DigImg's private `digimg-wsl2` runner and owner-authorized WSL2 workflow are separate. Do not reuse that runner or alter Main runner routing.
- Local WSL can run tests/builds/read-only probes, but it does not automatically create GitHub check runs or bypass GitHub API/site quotas.

## Commercialization and privacy
- All tools remain free; organic search is the intended acquisition channel.
- AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP, consent or account setting changed.
- Never sell or forward free-tool inputs.
- Future lead referrals must be a separate, optional, explicit and revocable workflow that discloses the recipient, purpose and exact fields before any user submission. Never reuse tool inputs as leads.

## Next bounded action
1. Keep the verified Production marker and successful 260/260 crawl as the current technical baseline.
2. Preserve the failed Production Smoke evidence; establish repeatability through an owner-controlled, read-only WSL probe after the WSL environment identity is supplied/located. Do not weaken the gate or change Cloudflare from one sample.
3. Once that gate is closed, select one source-backed improvement to an existing DigDevBox Main route. Do not expand routes or start sister-site SEO in parallel.
