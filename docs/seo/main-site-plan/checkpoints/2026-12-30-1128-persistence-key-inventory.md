# DigDevBox Main SEO continuation — 2026-12-30 11:28 +08

## Scope and source identities
- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Parent documentation Main HEAD: `a5213c60e47f4e5d806a5f3e129c4a8b73c52106` (PR #885 merge; exact merge-SHA CI #52670466996 and Verify #52670466990 SUCCESS).
- Application-source baseline reviewed: `63719cfc0c1caad17798a47f0c0edf954ee92c13`. This checkpoint is documentation-only and is not an application deployment or Production acceptance.
- Preserve 121 existing routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, English-first single-URL architecture, 30% guide novelty safeguard, existing route/keyword/cluster architecture and S1–S12 / S1′ public-copy freeze.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data accessed.

## New exact persistence findings — Issue #787
A bounded direct source review was added to [Issue #787 comment #8208682935](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8208682935):
- JSON Formatter persists `json-prettify:raw-json`, `json-prettify:indent-size`, and `json-prettify:sort-keys` through `useStorage`; raw user JSON is retained in browser localStorage.
- JSON Workspace persists `json-workspace:pipeline-v1`; its Reset handler replaces the value with `defaultPipeline()` rather than removing the localStorage key.
- API Debugger defines `HANDOFF_KEY = 'digdevbox:ws-handoff'`; its explicit large-response handoff stores the response body in same-origin localStorage, and JSON Workspace removes the key when consuming it once. This is a distinct same-origin handoff, not evidence of third-party transfer.
- WHOIS persists the submitted domain under `whois-lookup:domain`. The dedicated result Clear button calls `useToolFetch.clear()`, which resets request state only and does not clear the persisted domain; the input's own clearable control is separate.
- These are source facts at the recorded application-source baseline. Do not infer provider-side retention or claim the whole-repository inventory is complete.

## Release, privacy and commercialization gates
- Production Crawl last recorded PASS: 260/260 in-scope URLs HTTP 200; homepage visual #627 CLOSED 8/8; deployment-transition marker parity #730 OPEN / fail-closed.
- #730's only qualifying next diagnostic remains paired before/during/after probes at the next naturally occurring Main application deployment from Windows system-proxy and WSL2-direct paths, with deployment-specific Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.
- Privacy/data-flow #787 remains OPEN. Remaining acceptance: full key/call-site inventory; owner-side collector, Cloudflare and Plausible production configuration plus retention/deletion evidence; point-of-use disclosures; clear/reset UX; EN/ZH privacy-policy reconciliation; source-linked regression coverage. Keep unknown provider/platform retention explicitly UNKNOWN.
- Do not change protected public privacy copy or measurement behavior piecemeal. Complete the source + UX + EN/ZH policy + regression batch only after #730 and formal S1–S12 / S1′ review.
- AdSense #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified-CMP evidence.
- All user-facing tools remain free/local-first. Affiliate candidate terms were rechecked on 2026-12-30; DigitalOcean and Zoho Catalyst remain research candidates only. Existing email templates are READY-TO-ADAPT / NOT SENT. No application, account, tracking link, CTA, form or outreach is authorized yet.
- Affiliate referrals and lead sales remain separate models. Never sell or transfer tool inputs, pasted code/JSON, tokens, credentials, files, API payloads, browser storage or saved workspaces. Any future lead must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields, revocable, and subject to retention/deletion and downstream-sharing controls.

## WSL identity and execution boundary
- The linked owner repository inventory and repository-name search still do not identify the separately described open-source WSL environment. The in-repo Main WSL2 Ubuntu 24.04 runbook is not that separate repository; DigImg's runner remains DigImg-scoped.
- GitHub connector access can inspect and update GitHub but cannot execute the owner's local WSL shell. No local command, build, test, benchmark, browser acceptance or deployment is claimed.
- Do not create or reroute self-hosted runners, reuse DigImg infrastructure, weaken TLS or place PATs in shell history. Inspect and integrate the new environment only after its exact GitHub URL/name is identified.

## Next execution order
1. Continue the #787 source inventory using exact keys/call sites and source-linked regression expectations; keep unverified platform/provider retention marked UNKNOWN.
2. Keep #730 fail-closed until the next natural Main application deployment supplies qualifying transition evidence.
3. Do not start new product-code, public-copy, route, canonical, robots, sitemap, ads, CMP, consent or partner changes while their documented gates remain open.
4. After Main release, privacy/trust and content-quality closeout, proceed to sister-site SEO one site at a time using the same six-video / Google-first evidence method.

## Evidence boundary
Documentation and issue-record work only. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, ads, consent, billing, runner, partner account or partner data-transfer setting changed. No local WSL execution or owner/provider account evidence is claimed.

## 2026-12-30 11:32 +08 — Google Search Central and Community recheck

### Official guidance
- Search Essentials continues to prioritize helpful, reliable, people-first content, descriptive titles/headings, and crawlable links; eligibility does not guarantee crawl, indexing or serving. Source: https://developers.google.com/search/docs/essentials
- Google's people-first guidance asks whether content provides original information or analysis, demonstrates first-hand expertise, satisfies the user's goal and avoids scaled search-first publishing. It explicitly rejects publishing volume, word-count targets and freshness edits as ranking shortcuts. Source: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- JavaScript SEO remains a crawl → render → index pipeline; initial HTML and rendered canonical signals must remain consistent. Server/pre-rendering remains useful for speed and non-JavaScript consumers. Source: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- The current Search Central update log is the source of truth for chronology and applicability; no new AI-only SEO architecture is justified for this tool site. Source: https://developers.google.com/search/updates

### Recent Search Central Community threads — qualitative evidence only
Reviewed public threads dated Dec 12–26, 2026:
- Interactive tool pages can lag behind informational pages even when sitemap, HTTP 200 and self-canonical checks pass; forum replies recommend testing whether each tool page offers genuinely distinct, task-complete value and has crawlable links from relevant hubs. Example: https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-tool-pages-are-not-indexed
- Recent indexing discussions repeatedly distinguish “Discovered – currently not indexed” (known URL not yet crawled) from “Crawled – currently not indexed” (fetched but not selected for indexing). Replies caution that a successful sitemap/live test is not an indexing guarantee and repeated indexing requests do not force prioritization. Examples: https://support.google.com/webmasters/thread/482788433/only-homepage-indexed-most-pages-discovered-currently-not-indexed and https://support.google.com/webmasters/thread/482548005/new-site-since-nov-6-only-homepage-indexed-84-pages-not-indexed-%E2%80%94-just-wait
- Community advice about trimming weak URL inventories, strengthening contextual internal links and adding original task-specific evidence is consistent with Google's official people-first guidance, but forum replies are not Google ranking rules and are not direct evidence about DigDevBox.

### DigDevBox application
- Keep the existing 121 routes / 26 clusters; do not add more utility pages or rewrite titles based on anecdotal forum posts.
- For existing tool pages, improve task completeness and visible evidence of actual utility: precise input/output behavior, supported formats, limits, edge cases, privacy/data-flow disclosures, recovery paths, and keyboard/mobile acceptance. Link related tasks with crawlable contextual anchors rather than generic keyword lists.
- Preserve the route-level crawl/metadata/canonical regression system. A 200 response, valid sitemap entry or successful live test is a discovery/fetchability signal, not proof of index selection.
- Do not inspect GSC or infer any site-specific indexing state from these community examples. No traffic or search-performance data was accessed.


## 2026-12-30 11:36 +08 — live tool-page persistence disclosure comparison

Read-only inspection of the live Main homepage, JSON Formatter and JSON Workspace found a concrete point-of-use disclosure difference, now recorded in [Issue #787 comment #8208744350](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8208744350):

- The live [JSON Formatter page](https://www.digdevbox.com/json-prettify/) says processing is local and input is not uploaded to DigDevBox servers, but does not disclose that its raw input is persisted under `json-prettify:raw-json` in browser localStorage.
- The live [JSON Workspace page](https://www.digdevbox.com/json-workspace/) explicitly states that workflow state is stored in browser localStorage, is not cloud-synced or encrypted, and explains that exported state/share links include inputs and use reversible Base64URL encoding rather than encryption.
- The live [homepage privacy section](https://www.digdevbox.com/) explicitly identifies API Debugger history and API Studio collections/environment values as unencrypted localStorage data, but does not enumerate the JSON Formatter's persisted raw input.

This is a user-visible disclosure consistency gap, not evidence that JSON Formatter uploads input to a third party. Local processing, local persistence and network transmission are distinct data-flow categories. Include the formatter's persistence key, retention/clear semantics and point-of-use disclosure in the single coordinated #787 remediation batch. Preserve the S1–S12 / S1′ public-copy freeze and #730 release gate; do not change live page or legal copy piecemeal.

Evidence boundary: public page text only; no user inputs submitted, no traffic/GSC/GA4/search-performance data accessed, and no application, Production, analytics, consent, ads, Cloudflare or DNS settings changed.
