# Main SEO continuation — persistence source audit and Google guidance recheck — 2026-12-31 01:47 +08

## Scope and exact repository state

- DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains deferred.
- Main documentation base: `0f7b099ef516ecc3cadcb086ea8008a2589b5369` (PR #947 merged). Its push CI #52805866780 and Verify #52805866695 both completed successfully. Verify jobs: docs-only classifier/build SUCCESS; Main and API Studio validation SKIPPED. CI: docs-only classifier SUCCESS; application CI SKIPPED. Documentation validation only; no application build or Production acceptance is implied.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Preserve 121 canonical routes / 26 clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture and S1–S12 / S1′ public-copy freeze.

## Fresh Main source verification — Issue #787

Current Main source was read directly; blob SHAs and exact paths are recorded below. This is source inspection, not an executed browser test.

1. JSON Formatter — `src/tools/json-viewer/json-viewer.vue`, blob `67ce4ea21daf69e0b786e4131aa28aebd8a63a74`: `json-prettify:raw-json`, `json-prettify:indent-size`, and `json-prettify:sort-keys` are persisted with VueUse `useStorage`. No visible clear/reset control was found in this component. Its E2E suite covers local persistence and absence of the sentinel from network requests, but no clear/reset journey was found in that suite.
2. JSON Workspace — `src/tools/json-workspace/json-workspace.vue`, blob `d264cc2859ea849328da1ffab2e728b9be96015a`: `json-workspace:pipeline-v1` persists the pipeline. The visible Reset action assigns `defaultPipeline()`; it does not remove the storage key. The one-time `digdevbox:ws-handoff` key is explicitly removed when consumed. The UI already discloses localStorage, no cloud sync and no encryption. Add a regression assertion that previous user input is no longer recoverable after Reset and reload.
3. API Debugger — `src/tools/api-debugger/api-debugger.vue`, blob `d142eb132f99d44fe1e70cd57069a2e0d86ce0ad`: nine persisted keys are present: `api-debugger:method`, `:url`, `:headers`, `:body`, `:env`, `:history`, `:saved`, `:assertions`, and `:collection-scripts`. UI exposes clear-history and clear-assertions, plus individual environment / variable / saved-request deletion. No single clear-all/reset action for the full persisted API Debugger state was found in the inspected component.
4. API Debugger store — `src/tools/api-debugger/store.ts`, blob `747e85b982c0dc7f3aee5e14d29e6828c91a3613`: source explicitly documents plaintext localStorage retention of raw credential headers and lack of protection against XSS or browser-profile disclosure. Secret masking is not encryption.

A detailed source finding and bounded proposal were added to [Issue #787 comment 8229576231](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8229576231).

### Recommended acceptance slice (proposal; implementation not started)

- JSON Formatter: deliberate visible clear action for persisted raw input and preferences; verify localStorage and reload behavior.
- JSON Workspace: Reset must clear the previous workflow/input in a verifiable way; verify after reload. It may remove the key or write a canonical empty/default state, but must not leave prior content recoverable.
- API Debugger: one deliberate clear/reset flow covering all nine owned keys, with confirmation and precise scope. Do not clear analytics consent or unrelated site preferences.
- Browser tests: seed unique input, credential, environment, history and script sentinels; reset; inspect each owned key; reload and verify absence; assert no unexpected relay/network request.
- Keep the handoff key's one-time consume/remove behavior as a separate regression.
- Keep EN/ZH legal copy frozen until formal S1–S12 / S1′ clearance. Do not conflate browser-local persistence with server transmission.

## Google Search Central recheck — 2026-12-31

Sources checked live:
- Search documentation updates: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide

Applicability:
- The Dec 11 UGC Fresh Data Program update concerns forum/Q&A eligibility and creator attribution; DigDevBox is not a forum/Q&A platform, so no implementation follows.
- Google's AI optimization guide reiterates that foundational SEO remains applicable and that non-commodity, original, experience-based content is more useful than generic summaries. This supports the existing 30% guide-novelty safeguard and route-specific task evidence; it does not justify an AI-only SEO system.
- JavaScript processing still has crawl, render and index stages. A 200 response does not guarantee indexation; prerendering remains useful for speed/robustness and non-JavaScript consumers. Keep initial and rendered canonical signals consistent.
- The Starter Guide reinforces useful, original, current content, descriptive titles/snippets, relevant links and avoiding ads that obstruct the task.
- No new route family, bulk page generation, speculative schema, sitemap churn or metadata edits are justified by these sources.

## Live gate and commercial reconciliation

- #730 OPEN / fail-closed: Production Crawl last recorded 260/260 in-scope HTTP 200; homepage visual #627 is CLOSED at 8/8. Remaining gate is deployment-transition build-marker parity. Collect paired Windows-proxy and WSL2-direct probes only at the next natural Main application deployment. No dummy deployment, cache purge, Cloudflare/Pages/DNS mutation, weakened check or quota-blocked Actions retry.
- #787 OPEN: integrated persistence inventory, clear/reset UX, point-of-use disclosure, formal EN/ZH policy review and regression coverage remain required.
- #196 BLOCKED / UNKNOWN: owner-side AdSense Sites, Policy Center (including Regulatory/TCF) and certified CMP evidence remain missing. ads.txt authorization is not site approval.
- All tools remain free/local-first. Affiliate/qualified-lead outreach remains NOT SENT until privacy/release clearance and named-partner vetting. Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to partners.
- WSL remains owner-local WSL2 Ubuntu 24.04. This GitHub connector cannot execute the local shell. No local command, browser test or Production probe is claimed here.
- No traffic, GSC, GA4, clicks, impressions, rankings, search volume, ad performance or revenue data accessed.

## Work performed and non-actions

- Reconciled merged PR #947 and its exact push CI/Verify job outcomes.
- Read the current Main source files listed above and added the source finding to Issue #787.
- Rechecked current Google Search Central documentation and applicability.
- No application source, public copy, route, canonical, sitemap, robots, Production, Cloudflare, DNS, ads/CMP, consent, billing, runner or partner settings changed.
- No tests or local WSL commands were executed by this connector; no hosted workflow was manually dispatched.

## Next execution order

1. Keep #730 fail-closed until natural deployment-transition parity evidence exists.
2. Continue the #787 integrated clear/reset and source-inventory acceptance design; do not change frozen legal copy.
3. Keep #196 blocked pending owner-side evidence.
4. After the release/privacy gates close, implement the complete existing-route product batch (source + UX + regression) rather than splitting isolated controls.
5. Only after clearance, vet one relevant partner and adapt the existing outreach email without inventing audience or performance claims.
