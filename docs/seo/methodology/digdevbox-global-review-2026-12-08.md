# DigDevBox global SEO review

Review date: 2026-12-08  
Repository: yqh-core/dev-tools  
Reviewed main commit: f0996aafa36bf0d3097eaf86653b112cfb2ca3be (2026-12-07)  
Scope: SEO strategy, current mainline architecture, known GSC/Bing/analytics evidence, product/keyword portfolio, measurement and next priorities.  
Execution boundary: documentation and analysis only. No site code, live metadata, DNS, analytics consent, release or deployment changes are included.

## 1. Executive decision

DigDevBox does not need another broad SEO rebuild or a rush to create more pages. It already has a meaningful SEO engineering foundation: machine-readable keyword mapping, title-lock regression checks, task-based clusters and contextual internal links, prerendered SEO pages, generated sitemap, canonical normalization, build validation, a production crawl gate and post-deploy checks.

The growth constraint is the quality and recency of evidence linking four layers:
1. a real user task and its search intent;
2. one canonical page or product that genuinely solves it;
3. an accessible, indexable and useful experience;
4. measurable completion, reuse and commercial value.

Recommended operating strategy: protect the existing technical baseline, refresh current measurement, improve a small number of existing product URLs from fresh query/SERP evidence, close the remaining URL-level indexation evidence gaps selectively, and validate product-task instrumentation before expanding content or monetization. Search traffic alone is not the business result.

## 2. Evidence ledger and age limits

| Finding | Label | Evidence / date | Interpretation and limitation |
|---|---|---|---|
| Main repo head was f0996aafa36bf0d3097eaf86653b112cfb2ca3be | VERIFIED | GitHub main commit, 2026-12-07 | Source baseline for this review; branch can advance after review. |
| Main SEO architecture uses central route, keyword, cluster and page registries | VERIFIED | Current main source: src/seo/routes.ts, keyword-map.ts, clusters.ts, tool-page.ts | Architecture exists; not proof every output URL is currently indexed. |
| Homepage communicates 121 developer tools and task-oriented categories | VERIFIED page observation | Live homepage crawl observed 2026-12-08; https://www.digdevbox.com/ | Copy is not a route-count audit. Reconcile it against route registry and built sitemap. |
| Issue #59 records 120 unique tool routes and a 210-URL build sitemap (7 static + 120 tools + 83 guides) | BASELINE | Repository evidence updated 2026-11-24 | Dated implementation count, not guaranteed current on 2026-12-08. |
| SEO source comments still cite 106 pages / 101 tool pages and 5 static pages | VERIFIED source comment | scripts/build-seo.mjs and src/seo/tool-page.ts on reviewed main | Stale comments conflict with newer route inventory; runtime uses registries, so this is documentation drift, not proof build emits 106 pages. |
| GSC last-28-day snapshot: 1 click / 23 impressions / 4.35% CTR / average position 22.65 | BASELINE | Percentage Calculator release evidence, 2026-11-24 | Historical; not current December traffic. Previous period was 3 clicks / 371 impressions. |
| US segment in that GSC snapshot: 0 clicks / 18 impressions | BASELINE | 2026-11-24 | Small sample; do not infer total US demand or sitewide failure. |
| Bing data showed Basic Auth and Safe Links impressions but zero clicks | BASELINE | Bing Webmaster pull, 2026-11-20 | Historical snippet hypotheses; recheck current Bing data and production snippet before re-editing. |
| 411 excluded URLs in GSC export | BASELINE | Coverage export ending 2026-11-16; Issue #58 | 411 excluded is not 411 defects. Valid redirects, canonicals, noindex and retired pages may be intentional. |
| 124 reason-coded URLs still lacked URL-level drilldown in the latest Issue #58/#59 update | BASELINE / OPEN EVIDENCE GAP | Issue updates through 2026-11-24 | Need current URL examples and live/source checks; reason counts alone do not justify bulk changes. |
| GA4 had very low visible events because analytics loads after explicit opt-in; Plausible depended on VITE_TRACKER_ENABLED | BASELINE / TO_VERIFY | Issue #64 data and source inspection, 2026-11-22 to 2026-11-25 | GA4 is not a full traffic census. Do not weaken consent; verify production configuration, consent rate and event delivery. |
| Keyword map deliberately contains no search-volume claims; priority is qualitative | VERIFIED | src/seo/keyword-map.ts source comments | Do not convert priority labels into traffic forecasts. Candidate phrases need dated SERP and first-party query evidence. |
| Current GSC AI reporting can expose clicks and CTR for generative AI features and related query-group/Impression Share views are rolling out | VERIFIED official update | Google Search documentation update, 2026-12-01 | Verify actual DigDevBox property/report availability; absence is not proof of zero exposure. |

## 3. Existing strengths

### 3.1 SEO engineering is integrated into the product build
The mainline has a single-source architecture:
- static routes are listed in src/seo/routes.ts;
- tool SEO data is derived from the actual tool registry in src/seo/tool-page.ts;
- canonical URLs use the shared normalizer in src/seo/site.ts (www host and trailing-slash policy);
- keyword and locked-title data live in src/seo/keyword-map.ts;
- task clusters and related/workflow links are modeled in src/seo/clusters.ts;
- scripts/build-seo.mjs prerenders routes and generates the sitemap from registries;
- build scripts validate keyword map, locale data, examples, internal canonical links and SEO artifacts;
- production crawl and post-deploy workflows check critical conditions.

This is stronger than manual title editing and a hand-maintained sitemap. Improve these gates without multiplying workflow runs for tiny editorial changes.

### 3.2 Keyword mapping is deliberately evidence-conscious
The keyword map explicitly states search volume is N/A, competition is qualitative, and the documented sample of 27 SERP searches did not show PAA or AI Overview. It also distinguishes competitor-page FAQs from Google's PAA. Preserve this honesty. A keyword priority is a work-order signal, not a traffic forecast.

The map locks landed English titles against source drift. Title changes should be supported by new evidence and update the authoritative map deliberately, not slip through as casual copy cleanup.

### 3.3 Internal links are task-oriented
The SEO page layer prefers tools in the same task cluster, caps related-tool and workflow links, and has a true-orphan gate. Preserve this approach; do not set an arbitrary number of links per page as a Google rule.

### 3.4 Technical SEO is a release gate
The crawler gate covers Main, DigImg, IP Locator, StreamPlay, TTS Reader, ImageForge and Forge Notes as growth-priority properties. Geek Typing and Fangdai are currently technical-health-only under the US/EU strategy. The crawler collects evidence; the gate interprets selected findings as release failures. Continue to distinguish source-verified, live-HTTP-verified, production-verified and Google-indexed states.

## 4. Portfolio and intent boundaries

| Product / surface | Primary task to own | Guardrail |
|---|---|---|
| Main DigDevBox tool directory | Broad discovery of developer utilities and task workflows | Homepage is an entry point, not a substitute for strong individual tool pages. Keep tool count synchronized with actual registry output. |
| Main-site image compressor | Fast everyday JPEG/WebP compression and supported target-size workflow | Do not compete with DigImg's professional format/batch/metadata positioning. Verify exact live behavior. |
| DigImg (img.digdevbox.com) | Professional image workflows: modern formats, batch, metadata and ZIP where available | Use reproducible benchmark evidence. Do not claim target-size support unless the current UI implements it. |
| JSON Workspace (/json-workspace/) | Connected JSON workspace: Format, Query, Schema, Tree and Transform | Explain connected workflow rather than spawning near-duplicate standalone landing pages. |
| API Studio (/api-studio) | Browser app/workspace task | Current route declaration sets noindex,follow and excludes it from indexable sitemap routes. Treat as app UX, not an SEO landing page unless design changes are authorized. |
| IP Locator | IP lookup, subnet/CIDR and DNS/rDNS workflows actually implemented | Be precise about returned fields and geolocation uncertainty; do not imply exact physical location or unsupported VPN/threat intelligence. |
| StreamPlay | M3U8/HLS playback and supported manifest/embed tasks | Keep player intent distinct from advanced stream diagnostics; do not promise bitrate/buffer telemetry unless UI supports it. |
| TTS Reader | Long-text reading workflow | Avoid ambiguous exact brand query; verify imports, voices, exports and limits before making claims. |
| ImageForge | Browser-based image editing | Do not position as an AI image generator; claim only supported edits and verified local processing. |
| Forge Notes | Original developer tutorials and worked examples supporting a real tool task | Each guide needs standalone task value and a link to its relevant tool. |
| Geek Typing | Vocabulary-through-typing experience | Keep technical-health-only until English landing copy, locale, canonical and language strategy are complete. |
| Fangdai | Separate Chinese mortgage product | Outside current US/EU keyword expansion; keep only technical-health scope already defined. |

### Cross-site cannibalization
- Main image resize/crop and DigImg compression/conversion own distinct tasks.
- Main developer tools and StreamPlay must not target the same primary M3U8-player query.
- TTS Reader should target generic long-text reading tasks, not another brand's query.
- Guides should explain a distinct task, not duplicate the entire tool page.
- Do not make English SEO promises for a product whose English landing page or product capability is not ready.

## 5. Structural and documentation risks

### R1 — Page-count documentation drift
The live homepage says “121 developer tools”; Issue #59 records 120 unique tool routes and a 210-URL sitemap at its 2026-11-24 checkpoint; source comments still describe 101 tools / 106 total pages. These are different observations and may use different definitions, but should not coexist without explanation.

Action: add a read-only count report to SEO build output or a small audit script deriving unique tool routes, static prerender routes, guide routes in sitemap, app/noindex routes excluded, redirect sources excluded, final sitemap URL count and homepage display count. Assert internal consistency from the same source. Do not hardcode a guessed number.

### R2 — GSC coverage data is old and only partly URL-resolved
The 2026-11-16 summary had 411 excluded; Issue #59 follow-up resolved the 100 redirect rows and 187 discovered rows, but the remaining 124 categories lacked per-URL details in the last update. This is not a request to force every URL into the index.

Action: obtain current Search Console category and URL-level examples. Reconcile each with intended URL, live status, redirect chain, canonical, robots/noindex, sitemap membership, rendered content and internal links. Make only proven corrections. Preserve intentional redirects, noindex and alternate canonical states.

### R3 — Old performance numbers cannot support December priorities alone
The latest repository evidence surfaced here is from 2026-11-20 to 2026-11-24. The Percentage Calculator seven-mode improvement was production-smoke verified, but the release report explicitly says it is not evidence of traffic growth.

Action: pull a new rolling 28/90-day snapshot and compare against prior periods. Identify query/page pairs with actual user intent. Re-run target SERPs before changing copy again.

### R4 — Analytics events are not proven as a complete funnel
Issue #64 documents consent-limited GA4 collection and a Plausible environment flag whose production state was not visible in that check. Prior records mention tool_start/tool_success instrumentation for selected tools, but not a complete collector across the portfolio.

Action: verify event definitions, consent behavior, production configuration, event delivery, duplication, page/session association and retention. Keep user inputs/file contents out of analytics. Do not weaken consent.

### R5 — Candidate keyword coverage must not outrun product capability
Candidate-only records are not ready-to-publish pages. Require product-fact check + SERP evidence + one canonical URL decision + brief + technical gate for every advancement.

### R6 — Structured data is not a SERP-feature guarantee
The build pipeline emits structured data for visible content, including FAQ-related data where configured. Google Search stopped displaying FAQ rich results in 2026. Do not describe schema as a guaranteed rich result or ranking mechanism.

Action: retain only schema that accurately describes visible content and has a current, defensible use. Keep validity/consistency tests, but avoid claims of ranking boost.

### R7 — Internationalization is a readiness gate
Geek Typing's Chinese SEO landing is a blocker for US/EU expansion. Other sites should expand languages only when translated product UX and content are complete, canonical/hreflang and locale registries agree, and target-market SERPs justify the work.

## 6. Priority decisions

### P0 — Refresh the truth before broad investment
1. Pull current GSC data: rolling 28/90 days vs previous period; query/page/country/device; index coverage; URL examples for unresolved categories.
2. Pull current Bing Webmaster query/page data for the same window.
3. Check current Search Console AI reporting views where the property supports them.
4. Verify current sitemap/robots/production crawl and reconcile homepage/registry route counts.
5. Verify GA4/Plausible consent-limited measurement and tool event delivery.

Acceptance: dated baseline with source, extraction timestamp, property/host scope, aggregation caveats and measurement gaps. No sitewide code change is required for this baseline.

### P1 — Improve existing pages using first-party signals
Rerank only after refreshed data:
- Percentage Calculator: seven-mode release is production verified; inspect current queries/snippet/CTR before another copy change.
- Basic Auth Generator and Safe Links Decoder: previous Bing snapshot showed impressions near positions 5–9 but zero clicks; refresh Bing data and live snippets first.
- Numeronym Generator, ETA Calculator, Text Statistics and IP Locator: previously identified candidates; rerank using current GSC/Bing data and exact product task.
- Regex Tester, JSON Formatter/Workspace, JWT/Auth and API testing: work from real query families, feature limits and SERP formats, not generic head terms.

For each selected page, validate feature, input/output, limits, privacy/data flow, title/H1/first-screen promise, examples, contextual links, mobile usability and conversion event. Keep one canonical URL per coherent intent.

### P1 — Close URL-level indexation evidence, not the aggregate number
Use Issues #58/#59 as the source of truth. Resolve remaining categories per exact URL. Never bulk-index, bulk-noindex, restore retired pages or redirect all 404s to the homepage merely to reduce report counts.

### P1 — Reconcile route/sitemap count and comment drift
Derive current values from registries/build output. Update stale comments in a separate narrow maintenance change after verification. Keep this methodology archive separate from runtime changes.

### P2 — Improve Forge Notes only where it adds independent value
Choose task-specific guides that demonstrate real workflows, original examples, tested outputs, troubleshooting or product-specific limitations. The current guide novelty threshold is an internal safeguard, not a Google ranking factor; it cannot replace editorial judgment.

### P2 — Earn external references through useful assets
Best fit: reproducible product comparisons, original benchmark data, technical docs, open-source releases, integrations and genuinely helpful community answers. DigImg's same-image byte/SSIM comparison is a concrete citable asset; keep claims within the test scope. Do not buy links or manufacture mentions.

### P3 — International expansion only after readiness
Do not expand Geek Typing or other partial translations for US/EU indexing until English landing pages, content, metadata, URL/canonical/hreflang and product UX are complete and checked.

## 7. Page decision system
Before any new SEO URL, answer:
1. What user task does the query represent?
2. What page type dominates target-market SERP?
3. Does DigDevBox support the task today?
4. What evidence/experience makes this page meaningfully different?
5. Does an existing URL already own the intent?
6. What is the next product action after the click?
7. Which events measure task completion and commercial value?
8. What technical gate and approval are required?

If answers 1–5 are weak, choose NO_BUILD or improve the product first.

## 8. Measurement model
Measure distinct layers:
- Search discovery: impressions, clicks, CTR, query, landing URL, country/device and search appearance.
- Technical eligibility: live response, canonical, robots/noindex, sitemap membership, rendered content, internal discovery and GSC status.
- Product activation: tool_start, tool_success, failure class and completion rate where instrumentation exists.
- Product value: repeat use, next workflow, copy/download/export/share where relevant.
- Business result: registration, paid conversion, actual revenue and ad RPM only when real data exists.

Do not treat average position, dwell time, bounce rate, Lighthouse score, keyword priority, CPC, page count or sitemap size as the business outcome.

## 9. Authorization boundary
This review does not authorize:
- editing/reopening frozen SEO pages;
- bulk guides or keyword doorway pages;
- internationalization rollout;
- changing analytics consent or collecting user inputs;
- requesting AdSense review;
- production deploy, DNS or hosting changes;
- buying backlinks, paid traffic or SEO subscriptions.

It establishes a documentation-backed decision system and a priority sequence for the next explicitly approved implementation batch.

## 10. Primary project sources
- src/seo/routes.ts, src/seo/site.ts, src/seo/keyword-map.ts, src/seo/clusters.ts, src/seo/tool-page.ts
- scripts/build-seo.mjs and scripts/seo-crawl-gate.mjs
- docs/seo/gsc-live-snapshot-2026-11-20.md
- docs/seo/bing-serp-research-2026-11-20.md
- docs/seo/product-site-serp-research-2026-11-20.md
- docs/seo/us-keyword-clusters-2026-11.md
- docs/seo/percentage-calculator-seven-modes-release-2026-11-24.md
- Issues #57, #58, #59 and #64
- references/google-search-updates-2026-12-08.md
