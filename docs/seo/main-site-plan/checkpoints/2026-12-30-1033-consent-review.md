# DigDevBox Main SEO continuation — 2026-12-30 10:33 +08

## Scope and exact baseline
- Scope: DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Parent Main HEAD: `8d249e99f848d4e612633b05cf2af94173ff985e`, merged from documentation-only PR #871.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; documentation HEAD must not be confused with application or Production identity.
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, and frozen S1–S12 / S1′ public-copy rules.
- All tools and user-facing functionality remain free; browser-local-first where source supports it. No paid tiers, thin route expansion, query-fanout pages, duplicate keyword architecture or speculative AI-only markup.
- No GSC, GA4 reports, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data was accessed.

## Current Main release gates
- Production Crawl: last accepted evidence remains 260/260 in-scope URLs HTTP 200; this checkpoint does not claim a fresh crawl.
- Homepage Production visual: Issue #627 CLOSED; recorded 8/8 at 320×740, 360×800, 390×844 and 1440×900.
- Googlebot/browser deployment-transition build-marker parity: Issue #730 OPEN / fail-closed. The historical concurrent mismatch remains unexplained across a natural deployment transition. Qualifying next evidence remains paired before/during/after probes at the next naturally occurring Main application deployment, from Windows system-proxy and WSL2-direct paths, with Preview separate. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
- Privacy / data handling: Issue #787 OPEN. The latest 10:33 +08 source review adds a precise mismatch between published EN/ZH policy claims and current GA4 / Image Compress measurement behavior; see [Issue #787 comment](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8207476718).
- AdSense: Issue #196 BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified-CMP evidence.

## New 10:33 source finding — consent and measurement must be described separately
Read-only source review of the current Main implementation and published EN/ZH privacy files found:
- `src/content/legal/privacy.en.md` and `privacy.zh.md` remain dated 2026-09-19 and say Google Analytics is not deployed / the site does not use cookies to track behavior.
- `public/analytics-consent.js` implements an explicit opt-in gate for GA4; the measurement ID is loaded only after acceptance, and the choice is stored as `digdevbox.analytics-consent.v1` in localStorage.
- Image Compress independently constructs `FunnelTracker` with `beaconTransport('https://metrics.digdevbox.com/collect')`, records a visit on component setup and flushes on unmount. This path does not check the GA4 consent key.
- The current event builder transmits tool/event/timestamp/random-session/sequence fields only. The optional `outBytes` / `ratio` extras are not included; no filename, image bytes or image content is sent by that event builder.
- Therefore GA4 rejection does not disable the separate Image Compress measurement request. Do not describe GA4 opt-out as disabling all measurement.
- API Debugger source forwards user-selected URL/method/headers/body to the explicitly selected upstream target after validation; no application-level request/response-body logging was found in the reviewed handler. This does not establish Cloudflare platform logs or upstream provider retention.
- The relay limiter's local mode uses transient isolate memory; shared mode derives an HMAC-SHA256 identity and stores rate-window timestamps / short-lived lease IDs in the Durable Object, not raw API payloads. Production mode/binding and platform retention remain UNKNOWN.
- The dedicated metrics collector repository/configuration and its receipt, access, retention and deletion behavior are not established by the connected 18-repository inventory.

## Required follow-through for #787
1. Add GA4 opt-in and consent-independent Image Compress measurement as separate rows in the whole-site network / retention / disclosure matrix.
2. Keep GA4 consent, first-party measurement, user-triggered outbound tool requests, and hosting/platform technical logs as distinct categories.
3. Keep collector deployment/configuration and Cloudflare/provider retention as UNKNOWN until owner/provider evidence exists; do not infer them from client code.
4. Keep the full source inventory + point-of-use disclosure + EN/ZH policy + clear/reset UX + regression coverage as one coherent implementation batch. Do not partially edit protected legal copy or bypass S1–S12 / S1′ review.
5. Preserve the separate #730 release gate; this privacy investigation does not authorize a product-code batch or Production change.

## Google Search Central recheck — 2026-12-30
- The official Search Central 2026 year-end post published Dec 29 confirms the AI optimization guide was refreshed in December and summarizes the year's crawling, indexing, AI Search and Search Console documentation work. The current AI guide continues to point site owners back to normal Search fundamentals, technical eligibility, crawlability and useful original content.
- Search Essentials still says technical eligibility does not guarantee crawling, indexing or serving; people-first usefulness, descriptive titles/headings, crawlable links and relevant media remain the baseline.
- JavaScript SEO remains a crawl → render → index process; prerendered HTML, crawlable links and consistent original/rendered canonical signals remain appropriate for DigDevBox.
- No separate `llms.txt`, special AI schema, forced content chunking or query-fanout pages are justified. Preserve the existing architecture and frozen public copy.
- Official sources: https://developers.google.com/search/blog/2026/12/thank-you-2026 ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/updates .

## Competitor and product direction
- Reuse the existing 2026-12-29 / 2026-12-30 competitor and user-signal records; do not create another generic competitor list.
- Translate credible qualitative pain points into existing-route acceptance: reliable outputs, Unicode and format edge cases, precise errors, visible limitations, recoverable failures, keyboard/mobile accessibility, clear copy/export, safe local workflows and honest data-flow explanations.
- Competitor requests are qualitative signals, not proof of broad demand or a defect in DigDevBox. Inspect our implementation and test before changing it.

## Commercialization — all-free and gated
- Keep all tools free. Later revenue options remain clearly disclosed, task-relevant affiliate links and separately opted-in qualified leads.
- Existing partner preparation and candidate review remain authoritative. Candidate order and terms must be revalidated before any application.
- Affiliate / lead outreach remains NOT SENT. No application, email, CTA, form, tracking pixel, cookie, paid placement or data transfer was created or deployed in this checkpoint.
- Never sell or transfer tool inputs, pasted code/JSON, credentials, files, API payloads, browser storage, saved workspaces or API histories.
- Any future lead must be a separate, optional, user-initiated submission to a named provider, with purpose, recipient, exact fields, retention/deletion and downstream sharing disclosed before affirmative consent. Reject hidden tracking, bundled consent and undisclosed resale.
- AdSense remains separately gated by property approval, Policy Center and certified CMP evidence; ads must not interfere with the free tool task.

## WSL / execution boundary
- The connected owner inventory currently exposes 18 repositories and does not identify a dedicated WSL-environment repository; this is not proof that the owner's local environment does not exist.
- The known Main execution path is owner-local WSL2 Ubuntu 24.04 and the Main runbook `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. This GitHub connector cannot execute the owner's local shell.
- DigImg's `digimg-wsl2` runner is repository-scoped and must not be reused for Main. No local WSL command or Production probe is claimed here.
- Do not rerun blocked hosted workflows or consume blocked runner/billing capacity merely to reproduce #730.

## Next execution order
1. Keep #730 fail-closed; wait for the next natural Main application deployment for the qualifying paired probes.
2. Continue #787 only with bounded source review and owner/provider evidence classification; do not change protected legal copy until formal review.
3. After release/privacy gates close, select one existing-route improvement from the validated competitor/user-task evidence and ship source, tests, guide, accessibility and privacy checks as one exact-SHA batch.
4. Keep affiliate/lead applications in preparation only until privacy/legal and release gates close; then verify official terms and request approval for one relevant, plain-link pilot.
5. Only after Main gates and product quality are closed should sister-site SEO plans be activated.

## Explicit non-actions
- Documentation/source-review only; no application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, ads, CMP, consent, billing or runner setting changed.
- No GSC / GA4 report or traffic / search-performance data accessed.
- No local WSL execution, collector deployment check, provider-retention proof, AdSense account review, partner outreach or Production acceptance is claimed.
- No hosted Actions workflow was manually dispatched.
