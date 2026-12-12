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


## Commercial execution addendum — 2026-12-12 14:10 UTC

This addendum supersedes stale workflow wording in the earlier immediate-execution list below. It is written on the open documentation candidate branch, not Main.

### Current monetization route priority

1. **AdSense — first viable route, currently blocked by account-side evidence.** Google documents the site approval and ads.txt state in the AdSense **Sites** list, and site/account policy issues in **Policy center**. A site can serve ads only after it has passed review and shows a **Ready** status. The repository still has no current owner-side Sites/Policy Center capture for the relevant domains, so their live approval/restriction state remains UNKNOWN. The historic “Low value content” screenshot, ads.txt presence and empty reporting rows do not resolve that unknown. Do not request review or add placements until the current account evidence is checked and any listed issue is handled. Official references: [Check the status of your AdSense sites](https://support.google.com/adsense/answer/12170222), [Overview of the Policy center](https://support.google.com/adsense/answer/9485926), [Connect your site to AdSense](https://support.google.com/adsense/answer/7584263), [Make sure your site's pages are ready for AdSense](https://support.google.com/adsense/answer/7299563).

2. **API Studio — later, higher-complexity B2B/team route; not a current paid offer.** The existing API Studio roadmap (#303) keeps personal HTTP testing, collections and data portability usable without an account, and defers shared workspaces, team sync, hosted secrets, governance and paid administration until measured demand and a real server-side security, retention, support and cost model exist. Its collection-scoped variable isolation work is product correctness/portability, not proof of demand or willingness to pay. Do not add sign-in, billing, hosted secrets or team gates as part of this SEO/commercial checkpoint. Roadmap: https://github.com/yqh-core/dev-tools/issues/303.

3. **JSON Workspace — retain the free local-first workflow; continuity is only a hypothesis.** Keep all nine existing pipeline operations, local persistence and file import/export free. Durable cloud collections, cross-device sync, revocable shares and team collaboration remain unbuilt and unvalidated. Do not price or paywall current local functionality, and do not infer DigDevBox willingness to pay from competitor packaging.

Affiliate/sponsorship and a paid template/download pack remain deferred: no confirmed partner, repeated template pain, distinct paid deliverable or commercial terms are recorded.

### Current release / evidence boundary

- Main remains `b843328aff38e37ac9d7d6fefb6146e21aabe1ef`.
- PR #517 includes this monetization addendum and a subsequent checkpoint synchronization commit. The code-bearing parent `1eaab2b943eab9c9589a83ac8d78c7bc92f78381` passed the recorded source/build checks, but neither those parent results nor results from any predecessor PR tip substitute for CI/Verify on the PR's current exact head. Use the live PR head SHA and only its matching workflow runs for release validation.
- PR #527 remains open/Ready for Review/unmerged at `d5160819b97110aec771f0bd5a2c66ad0b6ee1d6`; exact-head CI #48947296610 and Verify #48947296623 succeeded (490 Chromium passed, 0 failed).
- PR #528 is **Ready for Review**, not Draft, at `838501f529de57d1303b0f5d0f81d38d3477f84e`; exact-head CI #48949773832 and Verify #48949773830 succeeded (445 Chromium passed). It changes only the bounded, fail-closed post-deploy smoke wait and its test; it is not a Production deployment.
- All three PRs remain unmerged. This documentation amendment does not merge, deploy, change Cloudflare/Pages/DNS, alter ads/consent, or create billing/account/storage functionality.
- No traffic, GSC, GA4, Bing, ranking, search-performance or analytics data was accessed.

### Immediate execution boundary

Continue source-backed work on the existing product routes and technical discovery while preserving the S1′ content freeze and single-canonical-URL policy. The only external prerequisite for the AdSense route is the current owner-side Sites and Policy Center state already tracked in Issue #196; do not replace it with inference or reporting data. Keep payment and hosted-feature implementation deferred until their product, legal, security, support and operating-cost gates are actually met.
