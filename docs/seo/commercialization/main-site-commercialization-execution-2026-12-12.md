# DigDevBox main-site commercialization execution — 2026-12-12

> Status: decision record and gated execution plan. This is not a pricing announcement, payment launch, AdSense approval, or Production release authorization.

## Executive decision

DigDevBox should continue as a useful free developer-tool product while preparing one evidence-backed paid-value candidate. Do **not** add a checkout, subscription, paid wall, account requirement, remote JSON storage, extra ad placement, or new SEO landing page at this checkpoint.

The commercial sequence is:

1. Make existing product tasks reliable, discoverable and worth reusing.
2. Keep the current free experience complete and privacy-conscious.
3. Validate a repeated, costly workflow problem before defining paid entitlements.
4. Build only the smallest optional capability that removes that verified friction.
5. Choose a price and payment provider only after capability, demand, operating cost, privacy and support requirements are established.
6. Treat AdSense as a separate monetization path blocked on current owner-side Sites and Policy Center evidence.

This prevents a competitor's pricing page or an assumed future feature from becoming false evidence of DigDevBox demand.

## Current evidence

### VERIFIED — current JSON Workspace capability

The existing `/json-workspace/` route is a linked, local-first workbench with nine pipeline operations: Format/Validate, Minify, Tree, Query (a documented JSONPath subset), Transform, Infer Schema, Generate Types, Diff and Parse to JSON. It supports YAML/CSV/XML/TOML/.env parsing, YAML/CSV/XML/TOML transform targets, and TypeScript/C#/Java/Go type output.

The pipeline can pass one step's output to the next, isolate step errors, retain state in browser `localStorage`, import/export state JSON, and share a state-bearing URL fragment. The implementation does not currently provide cloud sync, server-backed collections, version history, access-controlled shares or team collaboration. Base64URL share fragments are readable encoding, not encryption.

Source-backed capability details and the dated competitor source list are in [JSON Workspace commercial position](../market-research/json-workspace-commercial-position-2026-12-12.md).

### VERIFIED — current commercialization blockers

- AdSense account authentication and the public ads.txt declaration do not establish site approval or ad serving. Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) still lacks current owner-side Sites and Policy Center evidence for the sites. The old 2026-10-30 “Low value content” screenshot is historical and is not current status.
- The connected reporting result previously recorded as `NO_REPORT_ROWS_RETURNED` is not proof of zero revenue, no ad serving or rejection. Do not refresh reporting or substitute traffic metrics for the missing account evidence.
- Current repo constraints keep AdSense review, payment setup, Production deployment, external configuration and paid spend separately gated.
- No DigDevBox price, paid entitlement, checkout, payment provider, willingness-to-pay result or verified revenue is established.

## Monetization route decision

| Route | Current decision | Why |
|---|---|---|
| AdSense on existing site | **BLOCKED — owner evidence needed** | Approval and Policy Center status are unknown. Do not request review, alter consent or add placements without the current account evidence and required site work. |
| JSON Workspace paid continuity | **CANDIDATE — not validated** | Competitor products show persistent saved work, collections, version history and collaboration as possible paid-value patterns. DigDevBox has no such cloud features and no evidence that its users require or would pay for them. |
| Paid access to today's local editor | **DO NOT BUILD** | A complete local editor alone does not justify a recurring subscription; gating existing free operations would weaken the product before a distinct paid job exists. |
| Affiliate, sponsorship or paid listings | **DEFER** | No confirmed partner, product-fit evidence, disclosure workflow or commercial terms are recorded. |
| One-off template/download pack | **DEFER** | No source-backed evidence yet that templates are a repeated pain point or that a paid download is more valuable than the existing state export/import. |

## Candidate offer — JSON Workspace Continuity

This is a **future hypothesis**, not a feature promise or a price plan.

The candidate is not “more JSON formatting.” It is reliable continuity for people who repeat multi-step data workflows across sessions, devices or collaborators.

Potential paid value, only after evidence:
- named, durable workspaces and saved pipeline collections;
- opt-in cross-device sync and version history;
- private, access-controlled sharing with revocation and expiry;
- predictable recovery, backup and export;
- team handoff or shared reusable workflows, if the repeated task truly requires it.

The free baseline should remain useful without an account:
- all existing pipeline operations;
- browser-local persistence;
- local state import/export;
- clear limits and transparent share-link behavior.

Do not implement remote storage until the product has a defined data-flow and security design covering explicit opt-in, storage location, encryption model, retention, deletion, access controls, export, account recovery, abuse handling, incident response and support ownership. Do not promise “private”, “encrypted”, “secure” or “team-ready” beyond what is independently designed and verified.

## Evidence gate before paid-feature implementation

The next research input should be a concrete repeated workflow, not search traffic or a generic survey.

Acceptable evidence includes:
- a specific user-requested workflow that cannot be reliably resumed with current local state export/import;
- repeated, independent reports of the same continuity problem;
- a reproducible workflow showing the cost of losing state, sharing an unprotected URL, or recreating a pipeline;
- explicit opt-in feedback that identifies the job, frequency, current workaround and consequence.

Do not treat competitor pricing, pageviews, impressions, a keyword-map priority, a hypothetical persona or a single vague feature request as willingness-to-pay evidence. Do not run broad outreach or acquisition experiments as a substitute for product evidence.

Before a paid feature is approved, record:
1. the exact user job and current workaround;
2. how often the job recurs and what failure costs;
3. why local export/import is insufficient;
4. the minimum optional paid capability that solves it;
5. the security/privacy and support cost of operating it;
6. a free/paid boundary that does not degrade the existing core;
7. a measurable acceptance test for the shipped capability.

## Pricing and payment gate

No price is recommended here. Do not anchor a DigDevBox price to JSON Hero, JSONata Studio or any competitor plan.

Choose one-time versus recurring pricing only after the product's ongoing cost and value cadence are understood. Remote storage, sync, history and team collaboration create recurring infrastructure, security, support and deletion obligations; a subscription must not be introduced merely because competitors have one.

Payment implementation requires a separate approved decision covering provider/account ownership, merchant jurisdiction, taxes, refunds, cancellation, receipts, fraud/chargebacks, entitlement enforcement, webhook authentication, secret storage, data deletion and rollback. No provider account, product, plan, checkout or transaction is created by this document.

## SEO and release boundaries

- Keep `/json-workspace/` as the single canonical route for the integrated workflow. Do not split individual pipeline steps into thin pages.
- Preserve S1′ protected titles, H1s, descriptions, body copy, FAQs and examples until the formal clearance record exists.
- Do not change canonical, robots, Sitemap, locale, analytics-consent, Cloudflare/DNS/Pages settings or Production configuration as part of this decision.
- Keep search discovery, successful task completion, reuse, paid conversion and actual revenue as distinct evidence layers.
- Do not access or refresh traffic, GSC, GA4, Bing, rank, search-performance or analytics data to advance this plan.

## Immediate execution order

1. PR #527 exact head `d5160819b97110aec771f0bd5a2c66ad0b6ee1d6` is now validated: CI #48947296610 and independent Verify #48947296623 both passed; Main build, SEO self-checks, Main browser validation, responsive artifacts, artifact integrity and aggregate Build all succeeded. API Studio validation and the CoderKit Preview succeeded. The PR remains open/unmerged; Production release is separate.
2. PR #517 is open, Ready for Review, mergeable and unmerged. Its code-bearing head `1eaab2b943eab9c9589a83ac8d78c7bc92f78381` passed CI, Main Verify (445 Chromium tests), Build, artifact checks and both Pages Previews; `build:main` executed `sync-readme.mjs --check`. The latest head `c19189ed5c833948866389c12cb4a0f4226e01ac` is documentation-only.
3. Draft [PR #528](https://github.com/yqh-core/dev-tools/pull/528) now contains the two-file bounded post-deploy smoke wait change. It increases the existing poll to at most 90 × 10 seconds and preserves Main-SHA/Cloudflare identity/lineage guards. Exact-head checks are pending; no merge or Production action is implied.
4. Keep AdSense Issue #196 blocked until current owner-side Sites and Policy Center evidence is available. Do not request review from stale screenshots, public ads.txt or empty report rows.
5. Preserve the complete JSON Workspace free/local-first/no-account baseline. Saved-workspace continuity remains a hypothesis; defer remote persistence, account systems, pricing and payment code until repeated user friction and the required privacy/security/support design are evidenced.

## Evidence classification

- **VERIFIED:** JSON Workspace source capability boundaries and current repository release constraints.
- **VERIFIED:** dated public competitor product claims in the linked 2026-12-12 research note.
- **BLOCKED:** current AdSense Sites/Policy Center status; owner-side screenshots/export are not in the repository.
- **RECOMMENDATION:** keep the existing free core and preserve optional continuity as the only current paid-value candidate.
- **NOT ESTABLISHED:** user willingness to pay, DigDevBox price, paid conversion, revenue, market size, SEO lift or Production approval.

Documentation-only decision record. No product code, public page copy, route, account system, remote storage, payment, ad setting or Production configuration changed. No tests, build, workflow, live crawl or traffic/analytics query was run.
