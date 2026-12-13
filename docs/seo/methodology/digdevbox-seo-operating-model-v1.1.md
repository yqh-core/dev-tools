# DigDevBox SEO operating model v1.1

Effective documentation baseline: 2026-12-08  
Supersedes: DigDevBox SEO Methodology v1.0 (2026-11-28) as the current operating synthesis; the v1.0 transcription remains immutable source history.

## Operating thesis
SEO is a product acquisition and activation system:

Search query → SERP evidence → intent → product capability → canonical page → crawl/index eligibility → search impression/click → tool start → successful task → reuse → commercial value → measured iteration.

The primary conversion for a developer utility is normally successful task completion. Revenue and monetization are later outcomes to measure, not assumptions to insert into page copy.

## Commercial model — owner decision 2026-12-13

DigDevBox is an all-free product portfolio. The commercial path is not a paid feature funnel:

Google organic Search discovery → relevant existing canonical page → successful free task → repeat use.

AdSense is the intended advertising revenue mechanism on each property only when the property is independently approved and policy/consent compliant. SEO and organic rankings are acquisition, not direct payment. A crawl pass, indexable route, search visit or task completion is not revenue evidence.

Do not build paid tiers, subscriptions, paid API usage, account upgrades, paywalls, paid downloads, paid templates or B2B/team entitlements. Prior paid-feature hypotheses in historical planning documents are superseded. Keep all functionality available without payment; do not degrade the free experience to increase ad exposure.

Ads must be clearly separate from tools, controls and results, must not induce accidental clicks, and must never replace a promised tool function. Keep GA4 analytics consent separate from AdSense advertising consent/CMP requirements. Each property needs its own verified Sites, ads.txt, Policy Center and Privacy & messaging / CMP evidence; account authentication or another site's approval is insufficient.

Policy reference: [All-free Google Search / AdSense model](../commercialization/free-first-google-search-adsense-model-2026-12-13.md).

## Four quality gates
| Gate | Question | Release evidence |
|---|---|---|
| Discoverable | Can search systems discover and process the intended URL? | Crawlable links, response, rendering, canonical, sitemap, robots/noindex, mobile |
| Relevant | Does the page match target search intent and SERP format? | Dated SERP record, query/task mapping, page type |
| Useful and trusted | Can the product finish the task? | Tested function, examples, input/output, limitations, privacy/data-flow facts, error handling |
| Commercially meaningful | Does the visit produce use, reuse or business value? | Valid task events, product feedback, conversion and revenue data |

Passing one gate does not imply passing the next.

## Six operating modules
1. Demand and SERP: collect user tasks, candidate queries, competitor page patterns, SERP evidence and market/language context.
2. Intent and URL: cluster by user job, SERP similarity and product solution; assign one primary intent to one canonical URL. Decide update/new/merge/no-build.
3. Product and content: lock product facts; select tool/product/collection/guide/comparison/template; write a brief with unique value and proof.
4. On-Page and internal discovery: align title, H1, first-screen promise, body, CTA and page function; use relevant crawlable internal links.
5. Technical and release: validate status, redirects, canonical, index directives, sitemap, rendered content, mobile, performance and release smoke.
6. Measurement and iteration: separate search, task-completion, reuse and business metrics; decide with adequate windows and exact evidence.

## Product-fact lock
Before writing or editing an SEO promise, record:
- supported user tasks;
- supported input and output formats;
- options/parameters and operation count;
- local vs remote processing, required service/relay and data retention;
- browser/device/size/compatibility limitations;
- failure cases and unsupported behavior;
- reproducible tests and screenshots where material;
- release/version date.

Do not promote planned features as live. Do not describe a tool as fully local/private unless its complete data flow proves it. Do not use benchmark results outside their test scope.

## Keyword and URL governance
The machine-readable keyword map is a source of intent hypotheses and landed-title protection, not a search-volume database. Its source comments explicitly document:
- search volume is N/A when an authorized data source is absent;
- competition is a qualitative judgment based on observed top results;
- PAA/AI Overview were absent from the documented sample of 27 SERP checks;
- competitor page FAQs are not Google's PAA;
- local/regional observations carry localization uncertainty.

For every candidate:
1. cite query source, market, language, device and observation date;
2. inspect actual SERP;
3. compare top-page task and format;
4. identify a product capability and unique evidence;
5. map to an existing canonical URL or justify a new one;
6. check cannibalization and internal links;
7. record decision and review condition.

Never use keyword-map priority as a volume or revenue prediction.

## Page-type rules
- Tool page: optimize for doing the task now; first screen exposes the task and working control.
- Product/workspace page: explain workflow, relationships between functions, outputs and use cases.
- Guide: answer an independent learning/debugging task with real examples and link to the matching tool.
- Comparison/review: use transparent methods, tested versions, reproducible data, honest limitations and disclosure.
- App-only workspace route: decide indexability separately from the app; do not create an empty indexed shell just because the route exists.

## DigDevBox-specific intent ownership
- Main image compression remains the simple everyday workflow; DigImg owns advanced batch/format/metadata workflows when verified.
- JSON Workspace owns the integrated Format/Query/Schema/Tree/Transform workflow; do not split tabs into near-duplicate pages without separate intent and product evidence.
- IP Locator owns lookup/subnet/DNS intents only where each function is implemented.
- StreamPlay owns HLS/M3U8 playback and supported inspection/embed tasks; do not promise unsupported advanced player diagnostics.
- TTS Reader owns generic long-text reading tasks, not another brand's query.
- ImageForge owns browser image editing, not AI image generation unless the real product changes.
- Forge Notes is an editorial support layer; each guide must have standalone task value.
- Geek Typing and Fangdai remain outside current US/EU keyword expansion under the current technical-health-only crawl configuration.

## Publishing gate
No release until:
- SERP and URL decision exists;
- product claims have been tested;
- content has a unique contribution;
- editor QA is complete;
- canonical/robots/sitemap/links/rendering/mobile are checked;
- event instrumentation and privacy implications are understood;
- exact scope and deploy action are approved.



## Construction-stage execution mode — owner directive 2026-12-08

DigDevBox is still in its construction phase and has a small organic-search sample. The current owner priority is **comprehensive SEO implementation, not repeated low-volume reporting**. This changes the work order, not the evidence standards:

- Do not block implementation on fresh GSC/Bing/GA4 exports, AI-visibility reports or repeated audits. Do not ask the owner to export Bing reports as a prerequisite.
- Use the source registries, actual product behavior, archived research, existing SERP observations and current build gates to choose and validate work. When a task requires fresh SERP verification, do that targeted research; do not substitute a low-volume analytics export for user-intent research.
- Prioritize shared technical integrity and crawl/index controls, then improve existing canonical tool and guide experiences, task-cluster discovery, information architecture, structured data, mobile usability, performance and accessibility.
- Work within the S1′ freeze: do not edit protected page content before an authoritative release/clearance. Continue shared architecture and other permitted non-frozen work; prepare page-quality batches for execution after clearance.
- Prefer no-cost changes. Do not start paid tools, AI prompt tracking, paid search campaigns, purchased links or paid promotion. AdSense publishing is the target revenue mechanism, not paid ad spend, and remains gated by site approval and consent/policy evidence.
- Search/analytics data remain useful as occasional regression checks and later iteration evidence. Small samples are not a reason to postpone useful site construction and are not a basis for claims about growth.

## Measurement and experimentation
Use the same reporting windows and property scope across comparisons. Preserve anonymization and aggregation caveats in Search Console. Track search impressions/clicks/CTR by query/page/country/device, AI Search reports where available, tool starts/successes/failures, subsequent usage, and actual revenue/conversions.

For each experiment record hypothesis, treatment, comparison period, primary metric, guardrails, confounders, sample limitation and result. Do not claim causal lift from before/after correlation when seasonality, releases, SERP changes or tracking differences could explain it.

## Operating cadence
- Weekly: process new evidence, incidents and approved changes only.
- Monthly: review current Search Console/analytics and decide the next small set of URLs.
- Quarterly: revisit target markets, product portfolio, language readiness, content decay and technical architecture.
- Event-driven: investigate a major indexing anomaly, release regression, product feature change or SERP shift.

The cadence is a review trigger, not a quota for producing pages or reports.
