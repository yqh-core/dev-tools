# DigDevBox Main SEO continuation — 2027-01-01 18:41 +08

## Scope and hard constraints

Main site only: https://www.digdevbox.com/ / `yqh-core/dev-tools`. Sister-site SEO remains queued until Main closeout. All tools and user-facing features remain free; organic Search is the intended primary acquisition channel. Do not inspect GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue. Preserve the six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, 121 canonical routes / 26 clusters, 116 primary keyword records + 5 aliases, English-first single-URL architecture and S1–S12 / S1′ public-copy freeze. No route expansion, parallel SEO system, thin pages, mass sitemap resubmission, AI-only SEO layer or `llms.txt` ranking tactic.

## Live GitHub reconciliation

- Main documentation history now includes PR #1058 (404/410 handling guidance) and PR #1059 (January 2027 core-update status correction); both are merged.
- PR #1059 exact-head CI #53126126232 and Verify #53126126242 completed SUCCESS. Its merge-SHA push CI #53126314285 and Verify #53126314327 also completed SUCCESS. These are documentation/build checks only.
- The latest observed repository commit at this checkpoint is `fa0f805c90d0eaccdddf3ba1231e3122277bab2e`, a partner-program terms documentation refresh. Application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; do not conflate documentation commits with deployed application state.
- Current gates remain: #730 OPEN / fail-closed; #787 OPEN pending the integrated persistence, product-truth, clear/reset, EN/ZH privacy and regression batch after release/formal-copy clearance; #196 BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence.
- Current owner-connected repository discovery returns 18 repositories, and WSL keyword searches surface the existing DigImg WSL2 work but no separate, identifiable WSL environment repository. Main's owner-local WSL2 Ubuntu 24.04 runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`; Node 22.16.0, pnpm 9.11.0 and lockfile-matched Playwright are pinned there. DigImg's `digimg-wsl2` runner is repository-scoped. This connector cannot execute the owner's local shell; no local WSL run or GitHub API quota bypass is claimed. If a distinct new WSL project has been published under a different name/account, it is not yet identifiable in the connected repository inventory.

## Google Search Central update checked 2027-01-01

Official sources:
- Search Status Dashboard: https://status.search.google.com/
- Incident details: https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp
- AI Search optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Crawl troubleshooting / 404 handling: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- Documentation updates: https://developers.google.com/search/updates

### January 2027 core update

The live Search Status Dashboard currently lists the January 2027 core update as ACTIVE, affecting Ranking. Its incident record says it was preannounced on 2026-12-16, with a planned January 2027 release, and focuses on how systems evaluate content including freshness for longer, more complex questions. Treat the current dashboard state as authoritative until Google marks it complete. Do not infer a DigDevBox impact, monitor ranking volatility, or make reactive copy changes. Maintain substantive freshness only when product behavior, examples, compatibility or instructions materially change; preserve accurate dates and source evidence.

### 404 / 410 and soft-404 handling

PR #1058 merged the current Search Central rules into the SEO knowledge base. Operationally:
- Genuine 404/410 responses for nonexistent or permanently removed URLs are normal and do not by themselves damage site-wide ranking or consume crawl capacity.
- Remove retired URLs from XML sitemaps; do not block them in robots.txt when Google needs to observe their status.
- Do not redirect unrelated retired URLs to the homepage or replace them with fake placeholders. Use 301 only for an equivalent replacement.
- A custom 404 page should remain HTTP 404. For soft-404 suspicion, inspect actual rendered content, required resources and status before changing directives.
- These are guardrails, not evidence of a current DigDevBox defect. No URL, redirect, robots, sitemap or Production mutation is authorized by this checkpoint.

### AI Search and product-quality implications

Google's AI Search guide reiterates that core Search eligibility and helpful-content fundamentals apply. It does not require `llms.txt`, AI-only markup, forced content chunking, synthetic query-fanout pages or inauthentic third-party mentions. DigDevBox's interactive tool is the primary page content when it fulfils the page's task. Improve the real task outcome rather than padding copy:
1. deterministic correctness and transparent limitations;
2. useful malformed-input diagnostics and recovery;
3. robust handling of edge cases and large/deep inputs, with claims backed by tests;
4. keyboard, mobile and accessibility behavior;
5. clear persistence, network and deletion behavior;
6. contextual crawlable internal links to the next relevant existing tool.

Search Central Community posts remain anecdotal hypotheses, not ranking rules. The current route/keyword architecture remains frozen.

## Product, trust and release gates

### #730 — Production marker parity

OPEN / fail-closed. Existing accepted evidence remains 260/260 in-scope Production Crawl HTTP 200 and homepage visual #627 CLOSED 8/8. Neither closes deployment-transition marker parity. At the next natural Main application deployment only, capture paired before/during/after probes from Windows proxy and WSL2 direct paths; keep deployment-specific Preview separate. No dummy deployment, hosted rerun, cache purge, Cloudflare/DNS mutation or weakened assertion.

### #787 — Browser persistence / privacy / product truth

OPEN. Keep one integrated source-to-UX inventory and remediation batch. Include JSON Formatter, JSON Workspace, API Debugger and cross-tool handoff; distinguish browser-local persistence, plaintext credential exposure, explicit API relay and transient in-memory behavior. Require clear/reset coverage, point-of-use notices, EN/ZH policy consistency, source-linked regression checks and formal S1–S12 / S1′ copy clearance. Do not add analytics, cloud sync, accounts or paid storage. Never send tool inputs, credentials, API payloads, files or browser storage to partners or lead buyers.

### #196 — AdSense readiness

BLOCKED / UNKNOWN until owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence is supplied and reviewed. ads.txt and script presence do not prove site approval or compliant serving. Do not request review, add placements, enable Auto ads or change CMP/consent from source-only evidence.

## Commercialization: prepare, do not prematurely activate

The latest Main commercialization source refresh records:
- DigitalOcean's affiliate application path currently resolves to Awin, despite nearby public copy mentioning CJ. The observed Awin merchant profile describes a 30-day attribution window and 10% of a referred new paying customer's monthly spend for 12 months; verify eligibility and final terms in the live application.
- DigitalOcean B2B partner opportunity registration is a separate approved-partner process, not a guaranteed pay-per-lead price list.
- Zoho Catalyst's published affiliate terms describe 15% of qualifying invoice value for the first two years and a 90-day cookie, subject to paid-production conversion, data-center matching and agreement conditions.
- These are program terms, not evidence of approval, traffic, conversions or earnings. Awin / impact.com network-level CPL availability does not establish that a suitable developer/DevOps advertiser offer is open to this publisher.
- Existing outreach templates remain NOT SENT. Do not contact partners or submit applications until #787 privacy/data-flow remediation and formal disclosure review are complete, and #196 ad/CMP state is separately resolved where relevant.
- Any later lead form must be separate, optional and user-initiated, with named recipient, exact purpose, minimal contact fields, explicit consent, retention/deletion terms and revocation. Never sell or forward tool inputs, credentials, uploaded files, code, API requests/responses or saved workspaces.

## Next execution order

1. Keep #730 fail-closed and wait for a natural deployment to generate the required transition evidence.
2. Finish the #787 source-backed persistence/data-flow inventory and integrated acceptance matrix; do not publish frozen legal copy before formal clearance.
3. Obtain owner-side #196 AdSense/CMP evidence; do not infer approval.
4. Once release/privacy gates clear, implement one bounded existing-route product-quality improvement, starting with deterministic JSON Formatter diagnostics / correctness tests and visible persistence controls where permitted.
5. Keep affiliate and lead outreach prepared but unsent; revisit actual advertiser-specific offers only after site/privacy readiness.
6. Keep sister-site SEO queued until Main closeout.

No GSC, GA4, traffic, ranking, query-volume, ad-performance or revenue data accessed. No application source, public/legal copy, route, canonical, robots, sitemap, Production, infrastructure, analytics, consent, ads, partner outreach, tracking, lead form or user data changed by this checkpoint.
