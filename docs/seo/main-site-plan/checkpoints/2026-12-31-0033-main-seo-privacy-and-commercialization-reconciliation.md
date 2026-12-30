# Main SEO continuation — 2026-12-31 00:33 +08

## Scope and source of truth

- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO batches remain queued until the Main release/privacy gates are closed.
- Latest merged SEO documentation pointer: PR #943, merge commit `431d13b3f4184f0b93f2a171bec7723d400b8710`; its exact merge-SHA CI #52790836603 and Verify #52790836388 were SUCCESS for documentation/build integrity only.
- Main application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. No new application-source, public-copy or Production acceptance is claimed.
- Preserve 121 canonical routes / 26 keyword clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture and S1–S12 / S1′ freeze.
- No GSC, GA4, traffic, impressions, clicks, rankings, search volume, ad performance or revenue data was accessed.

## Fresh Google Search Central cross-check

The official Search Central changelog was checked again on 2026-12-31. Correction: the JavaScript canonical and `noindex` clarifications were published on December 17 and December 15, **2025**, not 2026. The relevant current-year entries include the Dec 7, 2026 sitemap/multilingual guidance and Dec 2, 2026 AI optimization-guide consolidation.

- The December 15, 2025 JavaScript `noindex` clarification: do not rely on JavaScript to remove an initial-HTML `noindex` from a route that may be indexed.
- The December 17, 2025 JavaScript canonical clarification: keep the canonical consistent between original HTML and rendered output; if consistency cannot be guaranteed, omit the canonical from original HTML rather than output conflicting values.
- Dec 7 sitemap guidance reinforces valid XML, timezone offsets for `lastmod`, and only meaningful modification dates.
- Dec 2 AI documentation consolidation reinforces normal SEO fundamentals and useful original content; it does not create a need for a separate AI-only SEO system or query-fanout pages.

Official source: https://developers.google.com/search/updates

These rules are already represented in the Main SEO plan and existing regression gates. No source-backed canonical, noindex, sitemap, route or public-copy defect was established in this continuation, so no speculative code or editorial change is authorized.

## Current Main closure gates

### Issue #730 — OPEN / fail-closed

- Production Crawl: historical PASS, 260/260 in-scope URLs HTTP 200.
- Homepage Production visual: Issue #627 CLOSED, 8/8 acceptance across the retained viewports.
- Remaining issue is only the unresolved deployment-transition build-marker parity observation. The owner-supplied 64/64 steady-state Windows/WSL2 sample is not deployment-transition evidence.
- Next valid evidence remains a bounded paired before/during/after probe at the next natural Main application deployment from Windows proxy and WSL2 direct paths. No dummy deployment, cache purge, Cloudflare/Pages/DNS mutation, assertion weakening, duplicate workflow dispatch or blocked-runner retry.
- Do not use this issue to reopen completed homepage visual or crawl work.

### Issue #787 — OPEN / expanded privacy and user-trust scope

The current issue now records three distinct persistence families and a cross-tool handoff:

1. JSON Formatter: raw JSON and formatting preferences persist in browser localStorage.
2. JSON Workspace: workflow nodes and pinned inputs persist in browser localStorage; the product notice says they are not cloud-synced or encrypted.
3. API Debugger: request method/URL/headers/body, environments and variables (including values masked as Secret), history, saved requests, assertions and collection scripts persist in localStorage. The source inventory warns that raw credential headers may remain in plaintext and are not protected against XSS or browser-profile disclosure. Secret masking is not encryption.
4. API Debugger's one-time `digdevbox:ws-handoff` localStorage key is consumed by JSON Workspace and must be included in lifecycle/cleanup testing.

The API relay is a separate explicit network path; do not conflate browser-local persistence with server transmission. Preserve the explicit Send/Run boundary and never repurpose tool inputs as partner leads.

Required integrated closure remains:
- inventory every persistence, export/share, URL-fragment and network path from current Main source;
- make point-of-use disclosures accurate and understandable, including plaintext local credential persistence;
- provide clear/reset/delete controls covering all relevant persisted state and verify handoff cleanup;
- reconcile EN/ZH privacy policy after formal S1–S12 / S1′ legal-copy clearance;
- add regression checks that detect new/renamed storage keys and policy/source drift.

This is a source-confirmed privacy and trust issue, not evidence that these values are uploaded to DigDevBox. Do not change public legal copy before formal clearance. Do not add telemetry, cloud sync, accounts, paid storage or third-party data transfer.

### Issue #196 — BLOCKED / UNKNOWN

AdSense Sites approval, ads.txt status, Policy Center and Privacy & Messaging / certified CMP state still require owner-side account evidence. A publisher script and ads.txt do not prove approval or compliant live serving. No review request, ad placement, Auto ads, CMP or consent change.

## Commercialization: preparation exists; execution remains gated

The existing `docs/seo/commercialization/partner-outreach-preparation.md` already contains:
- affiliate-program screening criteria and candidate examples;
- a fact-safe affiliate application email;
- a direct qualified-lead partnership inquiry;
- mandatory recipient/purpose/fields disclosure, affirmative consent, revocation/deletion and partner restrictions.

Current disposition remains PREPARATION ONLY / NOT SENT. The document explicitly places outreach on hold until #787's persistence/network inventory and formal EN/ZH policy review are complete. Do not contact networks or lead brokers yet, do not claim unverified audience or conversion figures, and do not offer tool inputs, credentials, uploaded files, API payloads or saved workspaces as leads.

All user-facing tools remain free and local-first. Any later referral must be a separate, optional, explicit, user-initiated and revocable action; it must not interrupt or gate the free tool workflow. Affiliate links must be clearly disclosed and appropriately qualified (for example `rel="sponsored"` where applicable).

## WSL and GitHub execution boundary

The connected GitHub inventory exposes 18 `yqh-core` repositories and does not identify a separate WSL environment repository. The verified environment is the owner's local WSL2 Ubuntu 24.04; the Main local-validation procedure is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. GitHub connector operations cannot execute the owner's local shell. No WSL command, test or Production probe is claimed in this continuation. Do not substitute DigImg-scoped runners for Main.

## Work performed and next executable action

- Re-read the current SEO README, Main BATCH-PLAN, six-video methodology, latest checkpoint, Issue #64, #730, #787, #196 and existing partner-outreach preparation.
- Reconciled the latest issue #787 API Debugger plaintext persistence and cross-tool handoff findings into this checkpoint.
- Rechecked the official Google Search Central changelog.
- Kept Main-only sequencing, no-traffic boundary, S1–S12 / S1′ freeze, all-free/local-first product policy and lead privacy safeguards intact.
- No application source, public copy, route, canonical, sitemap, robots, Production, Cloudflare, DNS, runner, billing, analytics, ads, CMP or consent setting changed. No hosted workflow was dispatched and no partner outreach was sent.

Next executable gate: obtain the deployment-transition parity evidence at the next natural Main deployment for #730. After that gate and formal legal-copy clearance, close #787 as one integrated source + UX + EN/ZH policy + clear/reset + regression batch. Keep #196 dependent on owner-side account evidence. Do not manufacture code work while these evidence/authorization gates remain open.
