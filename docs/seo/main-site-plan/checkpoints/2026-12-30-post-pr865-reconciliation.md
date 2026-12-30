# DigDevBox Main SEO post-PR #865 continuation — 2026-12-30

## Current Main and acceptance
- Main HEAD: f2b17704557eb2da9524a3158f018c4bfdff61ca (PR #865 squash merge).
- Application-source baseline remains 63719cfc0c1caad17798a47f0c0edf954ee92c13; compare reports 119 commits ahead and only docs/seo/** paths changed. This is documentation/source-review work, not an application deployment.
- PR #865 merged as f2b17704557eb2da9524a3158f018c4bfdff61ca. Exact-head CI #52659825514 and Verify #52659825508 both SUCCESS. Post-merge CI #52660229607 completed SUCCESS via docs-only classifier; application CI was skipped. Post-merge Verify #52660229609 was IN PROGRESS at checkpoint creation; do not claim post-merge Verify completion until terminal status is checked.
- PR #866 is represented in Main at c375530516fada6722e0f3432ee90c4fb11f2eb7; it reconciled the post-#864 SEO README, batch plan, master plan and index. This checkpoint supersedes the older 09:57 / post-#864 snapshot.
- No application source, public copy, routes, canonicals, robots, sitemap generation, Production, Cloudflare, DNS, analytics, ads, CMP, consent, billing or runner settings changed.

## SEO foundations and scope
- DigDevBox Main only: yqh-core/dev-tools / https://www.digdevbox.com/. Sister-site SEO remains queued until Main closure.
- Preserve the six-video methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, existing route/keyword/cluster architecture and frozen S1–S12 / S1′ public copy.
- All tools remain free and local-first. Organic Search remains the acquisition strategy. No thin routes, query-fanout pages, parallel keyword system, speculative AI markup, paid gates or unapproved public-copy changes.
- Do not inspect GSC, GA4, Bing, traffic, clicks, impressions, rankings, search volume, ad performance or revenue.

## Privacy and user-trust delta — Issue #787
PR #865 adds 38 lines to the canonical source inventory. Static source evidence only; not browser runtime, provider retention or Production acceptance.
- Exact VueUse 10.3.0 vueuse-color-scheme key from useDark() in src/stores/style.store.ts; no in-app clear/reset action found.
- JSON Formatter persists raw JSON and preferences; no explicit clear action in the component.
- JSON Workspace Reset restores the default workflow but does not erase json-workspace:pipeline-v1; acceptance must distinguish Reset to defaults from Clear saved local data.
- Image Compress FunnelTracker sends numeric events to metrics.digdevbox.com/collect without consulting the GA4 consent key. Collector deployment, receipt, retention, access and deletion remain UNKNOWN without owner/provider evidence.
- API relay limiter stores short-lived rate-limit timestamps/lease identifiers; source review found no request/response bodies in limiter state. Production shared-mode configuration and Cloudflare platform metadata retention remain UNKNOWN.
- Remaining #787 closure: complete src/lib, Pages Functions and tracker/relay call-site review; owner-authorized Cloudflare/Worker logging and retention evidence; confirm production Plausible flag without reading analytics reports; decide Image Compress funnel authorization; point-of-use disclosures; usable clear/reset controls and regression tests; formal EN/ZH policy review under S1–S12 / S1′. Do not change frozen public policy or send partner outreach before closure.

## Production gates
- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200; historical evidence, not a fresh crawl here.
- Homepage Production visual: Issue #627 CLOSED, 8/8.
- Deployment-transition build-marker parity: Issue #730 OPEN / fail-closed. Required paired before/during/after Windows system-proxy and WSL2-direct probes only at the next natural Main application deployment, with Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified-CMP/privacy evidence.

## Google Search Central applicability
- Official changelog checked 2026-12-30: latest December 2026 entry is Dec 11 (UGC Fresh Data eligibility for forum/Q&A platforms; not applicable to DigDevBox).
- JavaScript canonicalization and initial-noindex clarifications are dated 2025-12-17 and 2025-12-15, not December 2026. Preserve the corrected chronology already recorded in Main.
- Continue Search Essentials, people-first task value, crawlable HTML links, source/rendered canonical consistency, deliberate initial robots directives and accurate sitemap signals. No AI-only schema, llms.txt, query-fanout pages or routine indexing-request churn.

## Commercialization
- All tools remain free; organic Search is the acquisition strategy.
- Affiliate and qualified-lead email drafts remain NOT SENT. No partner selected, application submitted, tracking added, lead form created or third-party data transfer implemented.
- Never sell or transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces.
- Any future lead must be a separate, optional, user-initiated submission to a named recipient, with exact purpose/fields, retention/deletion and onward-sharing disclosed before submission; it must be revocable and unnecessary for using any tool.
- Recheck official program terms and eligibility and obtain owner approval only after #730 and #787 close.

## WSL boundary
- Connected GitHub owner inventory exposes 18 repositories; no separate repository for the newly described open-source WSL environment was identified, including a user:yqh-core wsl repository search.
- docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md is the existing Main WSL2 runbook, not proof of the new environment's identity. DigImg runner remains DigImg-scoped.
- GitHub connector cannot execute the owner's local WSL shell. No local command, test or probe is claimed.

## Next action
Continue read-only #787 closure preparation and preserve #730 fail-closed until the next natural deployment. Once both gates close, select one source-backed existing-route correctness/UX/accessibility/privacy batch with tests, guide alignment, crawlable discovery and exact-SHA acceptance. Only after Main closure should sister-site SEO begin.