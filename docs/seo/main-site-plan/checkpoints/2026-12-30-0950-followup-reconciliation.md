# DigDevBox Main SEO continuation checkpoint — 2026-12-30 09:50 +08

**Scope:** DigDevBox Main only. Other site SEO/commercialization remains sequenced after Main release, privacy and product-quality gates.  
**Docs base:** `a5422169df65b55940c19686e053ec4965ea99db` (Main after PR #858).  
**Application-source baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`.  
**Data boundary:** no GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

## 1. Current GitHub reconciliation

- PR #855 is merged: GitHub-first autonomous work discipline is already on Main.
- PR #854 is merged: Google Search / competitor-feedback evidence delta is on Main.
- PR #858 is merged: bounded Main source inventory and privacy findings are synchronized to SEO README, BATCH-PLAN and MASTER-PLAN.
- PR #857 is stale/dirty against current Main (its original base predates #858); do not merge it as-is. This checkpoint supersedes its 09:50 snapshot and preserves the useful comment-level research addendum.
- Main's latest documentation-only source inventory commit is `a5422169df65b55940c19686e053ec4965ea99db`. Documentation updates do not imply a new app build or Production deployment.

## 2. Release and trust gates

### Production deployment identity — Issue #730

- Production crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200; this is not a new crawl from this documentation checkpoint.
- Homepage visual: Issue #627 CLOSED, 8/8.
- Googlebot/browser deployment-transition marker parity: #730 remains OPEN / fail-closed. The 64/64 owner-supplied WSL steady-state probes do not prove transition parity.
- Next qualifying evidence is only at the next natural Main application deployment: paired before/during/after probes from Windows proxy and WSL2 direct, recording UTC, UA, status, final URL, build SHA, body length/hash, CF-Ray, cache headers and response time. Preview stays separate. No dummy deployment, forced hosted rerun, cache purge, infrastructure change or weakened assertion.

### Privacy and data handling — Issue #787

The merged PR #858 inventory is a bounded static source scan of 134 `src/tools/**/*.vue` files and 15 composables, not a complete runtime/dependency/provider audit. It confirms more browser-local persistence than the public EN/ZH policy currently describes:

- Tool inputs/configuration are persisted by multiple tools, including JSON Formatter, JSON Workspace, API Debugger, Regex Tester, CSV-to-JSON, YAML, WHOIS and HTTP Status Checker.
- Regex pattern is mirrored to the URL query and localStorage; do not generalize this to sample/replacement content.
- API Debugger stores request configuration and history in plaintext browser localStorage; headers may contain credentials.
- Shared state includes locale, menu-collapse preference, favorites/recent tools and optional analytics consent. Theme persistence mechanism/key still needs dependency verification.
- JSON Workspace share fragments are reversible Base64URL, not encryption. FileReader/object-URL import/export/downloads are local browser operations.
- Explicit collection execution may send substituted row values through the first-party relay to the selected upstream API. Never describe this path as wholly local.
- Image Compress funnel source queues event names and a random session identifier; numeric `extra` values are not serialized by the current tracker implementation. Collector deployment and retention remain unknown.

**Next executable privacy work:** continue source-level inventory outside the already-scanned Vue/composable set: shared utilities, non-Vue modules, query-helper callers, dependency persistence defaults, all network/relay/share/export/clear paths and test coverage. Keep provider retention and live Production behavior explicitly UNKNOWN where owner evidence is required. Do not change protected EN/ZH legal copy or S1–S12 / S1′ copy before the formal review gate. Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to partners.

### AdSense — Issue #196

BLOCKED / UNKNOWN pending owner-side Sites approval, ads.txt status per site, Policy Center including regulatory/TCF issues, and Privacy & Messaging / certified CMP evidence. Public ads.txt authorization and an AdSense script do not prove site approval or ad serving. Do not request review, change CMP/consent, add placements or claim approval without the account evidence.

## 3. Google Search Central guidance checked 2026-12-30

- The live Search Central documentation changelog currently lists Dec 11, 2026 as its latest December documentation entry. The Search Central blog has a Dec 29, 2026 year-end post; no ranking-rule change should be inferred from a year-end editorial post.
- Google's generative-AI search guide says ordinary SEO fundamentals remain the basis: indexed/crawlable content, unique non-commodity value, accuracy, helpful structure, clear technical implementation, good page experience and reduced duplication.
- Explicitly do not add `llms.txt`, special AI markup/Markdown, artificial chunking, AI-only rewrites or mass query-variant pages as Google ranking work. Google says these are not required/useful for Google Search; scaled unoriginal pages can violate spam policies.
- Keep original and rendered canonical signals consistent; maintain pre-render/SSR where it improves speed and crawler compatibility; test the rendered user task rather than treating HTTP 200 as proof of indexing.
- No new URL, parallel keyword map, doorway page, AI-generated page batch or public-copy rewrite is authorized.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/blog
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials/spam-policies

## 4. Product and competitor implications

Existing competitor/community evidence is qualitative, not representative market research. Repeated preferences include task completion with fewer clicks, offline/local-first behavior, useful operation chaining, clear error recovery, mobile usability and reduced copy/paste friction. DigDevBox's defensible path is not tool-count inflation; it is:
1. reliable task-specific outputs and standards fidelity;
2. explicit local/network/persistence behavior and usable clear/reset paths;
3. fast, keyboard-accessible, mobile-friendly single-purpose workflows;
4. contextual handoffs only where they remove a real repeated step;
5. truthful examples, limits, error recovery and tested edge cases.

## 5. WSL environment boundary

The connected GitHub inventory currently exposes 18 `yqh-core` repositories; repository search for WSL returned no identifiable separate WSL project. The existing Main WSL2 Ubuntu 24.04 runbook is not proof of the newly described open-source environment, and the GitHub connector cannot execute the owner's local shell. No WSL command or probe is claimed as run. Continue GitHub-side work without blocking on local execution; use the owner environment only when its exact repository/entrypoint and local evidence are available. Do not substitute the DigImg-scoped runner.

## 6. Free-first commercialization

- All tools remain free/local-first; no paywall.
- Affiliate/referral and qualified-lead partnerships are future revenue paths, not permission to transfer user tool data.
- Partner leads must be separate from tool execution, explicit opt-in, user-initiated, minimal, revocable, and disclose the exact recipient, purpose and fields. Never send pasted inputs, credentials, files, API payloads, browser storage or saved workspaces.
- Outreach remains NOT SENT until privacy disclosure, consent, partner fit, destination terms, lead qualification, attribution and user controls are implemented and reviewed.
- Prepare fact-checked partner applications and email drafts only after the site and offer are eligible; no fabricated traffic/revenue metrics or claims.
- Main stays first. DigImg, Blueprint Atlas and other sites are portfolio candidates only after Main's release/privacy gates close.

## 7. Next work order

1. Continue #787's non-Vue/shared-dependency source inventory and clear/reset evidence; no protected copy change.
2. Keep #730 fail-closed until a natural deployment provides the required paired evidence.
3. Keep #196 owner-evidence blocked; no AdSense review or CMP mutation.
4. Once the release/privacy gates close, ship one evidence-backed existing-route product-quality batch with implementation, tests, guide, mobile/a11y and exact-SHA acceptance.
5. Revisit portfolio SEO and partner outreach only after Main is demonstrably ready.

**Non-actions:** no traffic inspection; no application/public-copy/route/canonical/robots/sitemap changes; no Production/Cloudflare/DNS/analytics/ads/CMP/consent/billing/runner mutation; no sister-site SEO batch; no partner outreach; no local WSL execution.


## 8. Additional API Debugger / shared utility evidence — 2026-12-30

A targeted source read adds the following limits to the #787 inventory:
- API Debugger saved history/collections are browser-local plaintext. Its request export helper sanitizes credentials from auth/URL fields but preserves the request body.
- API Debugger backup blanks literal auth credentials and redacts recognized marked secrets, but free-form body, query and script content may still contain unmarked secrets. Do not claim every secret is automatically removed from exports.
- CSV/JSON data-file parsing is in-memory with explicit size/row/column limits; later user-triggered collection execution is a separate network action to the selected upstream through the first-party relay.
- The shared query helper mirrors each caller's value to URL query state and localStorage; map callers individually rather than generalizing from the helper.
- Shared text downloads use Blob/object URLs and explicit browser download actions; this is not evidence of server-side retention.

Source files inspected: `src/tools/api-debugger/store.ts`, `src/tools/api-debugger/backup.ts`, `src/tools/api-debugger/datafiles.ts`, `src/composable/queryParams.ts`, `src/composable/downloadText.ts`. These are source-level findings only; no browser/runtime/provider/Production acceptance is claimed.
