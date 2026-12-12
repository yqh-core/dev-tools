# JSON Workspace commercial benchmark and product decision

**Checked:** 2026-12-12  
**Repository:** `yqh-core/dev-tools`  
**Product in scope:** existing `/json-workspace/` only  
**Main baseline:** `d2da3244b58313d0c434fad83c9086c567de767a`  
**Purpose:** compare public packaging and product-value boundaries, then set a conservative commercial roadmap.  
**Explicit exclusions:** no traffic, GSC/GA4, ranking, search-performance, conversion analytics or revenue estimates.

## Decision

Keep DigDevBox JSON Workspace **free, local-first, no-account and useful as a complete individual workflow**. Do not set a price, add a paywall, create accounts, upload JSON to a server, add hosted collections, or implement checkout from this research alone.

The market evidence suggests three different kinds of value capture:

1. **Retention and sharing:** named saved collections, longer-lived share links, higher share capacity and recoverable saved documents.
2. **Collaboration and governance:** shared workspaces, common collections/environments, real-time editing, access controls, admin and audit features.
3. **Commercial-use licensing for local software:** charge for business use, updates and support while keeping local file processing on-device.

These are observed competitor packaging patterns, not validated demand or willingness-to-pay for DigDevBox. The first type is the closest adjacent hypothesis for a browser JSON workbench, but it creates storage, privacy, retention, deletion and abuse responsibilities. The third type is relevant only if DigDevBox later ships a separately packaged desktop/CLI product with a real commercial-use distinction.

## DigDevBox's current position

JSON Workspace is a linked multi-step workbench rather than a single formatter. Its current feature set includes Format/Validate, Minify, Tree, Query, Transform, Schema inference, Type generation, Diff and Parse to JSON, with import/export and browser-local workspace persistence.

Current boundaries that must remain honest:
- Browser-local `localStorage` persistence is not server sync or cross-device storage.
- State-file import/export is a portable local workflow, not cloud backup or shared team storage.
- URL-fragment sharing serializes workflow state into the link. Base64URL is encoding, **not encryption**; do not call the link private or encrypted.
- The workspace's 5 MiB state-file boundary, 64-node limit, preflight validation, safe import rejection and oversized export guard are already free-core reliability protections integrated in PR #519. Do not sell these existing safeguards as premium capabilities.
- No current Main source provides cloud collections, account-level history, revocable hosted links, multi-user collaboration, team permissions or an audit log.

The strongest current differentiation remains the linked sequence of local JSON operations. This is the product to make reliable and easy to complete, not a reason to split each operation into a thin indexable URL.

## Public competitor plans and feature boundaries

Prices below are transcribed from the public pages checked on 2026-12-12. They can change by locale, billing period, promotions and account eligibility. A displayed price is not proof of sales, active subscriptions, revenue or market share.

### JSON Hero — free local editor; proposed persistence/share Pro

Official sources:
- [Pricing](https://jsonhero.dev/pricing.html)
- [FAQ](https://jsonhero.dev/faq.html)
- [Features](https://jsonhero.dev/features.html)
- [Terms](https://jsonhero.dev/terms.html)

The pricing page says the editor remains free, no account is needed, and editing/formatting/searching happens in the browser. Its displayed free share allowance is 100 KB per document with a 7-day expiry. The page presents Pro at ₹99/month in India with up to 1 MB shares, selectable expiry (7/30/90 days or manual deletion), saved collections and a higher daily share limit.

Important availability / price caveat: the same pricing page explicitly says **“Pro is not on sale yet.”** The separately indexed FAQ lists ₹99/month or ₹999/year for India and $4.99/month or $49/year elsewhere. The Pricing page and FAQ therefore show a different level of offer availability and different region-specific figures. Do not treat the plan as a confirmed purchasable offer or use one price as a stable global benchmark without verifying the actual checkout.

**Signal:** the proposed paid boundary sits around retention, collection management, longer-lived links and larger share capacity while leaving the core editor free. This is the closest direct product analogy, but does not establish DigDevBox demand.

### JSON Crack — saved/share capacity and shared cloud

Official source: [Pricing](https://json.yonyeyy.com/pricing).

The public page lists:
- Free forever with saving/sharing up to 15 files.
- Premium at $7 per month, with saving/sharing up to 200 files.
- Enterprise at $120 per month, with shared in-app cloud and work-email accounts.

The Premium card also displays “Annual Save 20%”; confirm the actual billing cadence at checkout rather than assuming the headline monthly unit is the exact billed amount.

**Signal:** free individual use is separated from greater saved-file capacity and work-account shared cloud. It is a closer visualization/editor comparator than a broad API platform, but its price is not DigDevBox WTP.

### Hoppscotch — personal API client versus organization collaboration

Official sources:
- [Pricing](https://hoppscotch.com/pricing)
- [2026.11.0 release notes, 23 November 2026](https://hoppscotch.com/releases/release-notes-v2026-11-0)

The current pricing page lists a free personal API-testing plan and an Organization tier at $6 per user/month when billed annually. The November release notes describe Free Cloud for personal use and paid Business at $8 per user/month billed monthly or $72 per user/year, adding team workspaces, shared collections/environments, real-time collaboration, API docs, mocking, MCP server support, administration and support. The page and release notes use different plan labels and price presentations, so treat them as a snapshot of a changing offering rather than one perfectly reconciled price card.

**Signal:** personal API work remains free; shared team workspaces, collaboration, admin and support are the paid boundary. This is an adjacent workflow platform, not a direct JSON Workspace substitute.

### Postman — personal API tooling versus team governance

Official source: [Pricing](https://www.postman.com/pricing/).

The current public page lists Free at $0, Solo at $9/month billed annually, Team at $19/user/month billed annually, and Enterprise on a sales-led basis. Team adds collaboration, workspace/collection viewers and basic role-based access control.

**Signal:** the paid tier is justified by collaboration, governance and automation around API work, not merely access to an individual editor. This is a broad API platform comparator, not a direct JSON tool.

### JSONBolt — local desktop/CLI with a commercial-use licence

Official sources:
- [Pricing](https://jsonbolt.com/pricing)
- [Privacy](https://jsonbolt.com/privacy)
- [Terms](https://jsonbolt.com/terms)

The public pricing page describes:
- Unregistered use up to 50 MB without an email/license.
- Personal: free forever, full GUI/CLI and unlimited file size after email registration, for non-commercial use only, up to two devices.
- Commercial: $89/year per seat, up to two devices per seat, commercial-use rights, future updates, priority email support, 14-day trial and refund policy.

The privacy/terms pages say files are processed on-device and not uploaded. They differ slightly on periodic license-check wording (roughly monthly in the privacy page, approximately weekly in the terms), so this record does not claim a precise check interval.

**Signal:** a local-first application can distinguish personal from commercial use and sell a commercial seat plus updates/support without making the user's JSON a hosted service. This is a desktop/CLI licensing model and must not be copied directly onto the current web tool. It may become relevant only if DigDevBox later ships a distributable local application/CLI with a meaningful commercial licence boundary.

## Qualitative developer workflow evidence

This is small-sample, self-selected community discussion. Treat it as qualitative job-context discovery, not representative research or payment evidence.

- In a [December 2026 r/webdev thread about Grayslate](https://www.reddit.com/r/webdev/comments/1v03lgt/i_built_grayslate_an_opensource_developer/), the maker describes using a local scratchpad to inspect API responses, format JSON, search stack traces, keep temporary commands and review CSV snippets without opening a full IDE. The post describes local execution and many transformations. Comments add specific friction around large text/Markdown parsing, file switching, visible labels, state consistency and large-file performance. A commenter independently says the scratchpad concept helps avoid opening a full IDE for one payload.
- In a [November 2026 privacy test discussion](https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/), the author reports that formatting/validation stayed local for the tools they could test, while the Save/Share path was the more consequential server-storage boundary. This is a tool maker's own small test and discussion, not an independent audited market study.

**Product lesson:** the recurring job may be “inspect, transform, find again and resume work” rather than simply “format JSON”. Saved snippets/history are attractive workflow affordances, but DigDevBox should first validate whether they are a repeat problem for its actual product audience. Local persistence may satisfy some of this need without accounts or server storage.

## Recommended decision sequence

| Priority | Candidate | Current decision | Reason / gate |
|---|---|---|---|
| P0 | Keep complete local individual workflow free | Retain | Existing value and privacy model; no WTP evidence justifies removing current functionality. |
| P1 | Improve local state resilience, import/export clarity, recovery and mobile usability | Continue as product quality work | Directly improves current promise without introducing server-side data risk. |
| P2 | Named local workspaces / reusable local presets | Hypothesis only | Could improve return-to-work without cloud persistence; build only from an observed workflow gap and test lifecycle/export behavior. |
| P3 | Hosted saved collections, durable share links and higher capacity | Defer | Closest competitor monetization pattern, but requires accounts, secure storage, retention/deletion, revocation, export, abuse controls and support. |
| P4 | Team workspaces, collaboration, roles and audit | Defer | Highest operational/security cost; no demand evidence and too broad for the current solo tool. |
| Separate product path | Desktop/CLI commercial-use licence | Research only | JSONBolt demonstrates an adjacent model, but it would require a separate distributable product and licence/support design. |

### Hard gates before any paid product decision

1. Repeated independent user evidence of the same workflow pain; an owner-authored roadmap issue alone does not count.
2. A precise paid job-to-be-done that cannot be completed well by the free local product.
3. Documented data flow and trust model: what leaves the browser/device, encryption in transit/at rest, access control, share-link entropy/revocation, retention, deletion, backup, recovery and breach response.
4. Clear export and cancellation semantics; users must be able to retrieve and delete their work.
5. Support, abuse, tax, billing and payment-provider costs understood before choosing subscription versus one-time/per-seat licensing.
6. Only after the preceding gates, test a price with an explicit offer. Competitor price cards are not a substitute.

## Explicit non-decisions

This benchmark does **not** authorize:
- A DigDevBox price, paid plan or revenue projection.
- A paywall, forced sign-in or reduced free feature set.
- Uploading JSON, server-side persistence, accounts, hosted collections, public cloud shares, analytics capture of user JSON or team collaboration.
- A new route, guide, sitemap row, title/H1/meta/body copy edit or S1′ content change.
- Any AdSense review, consent/banner change, paid promotion or spend.

## Evidence classification

- **VERIFIED:** competitor claims transcribed from their linked public product/pricing/terms/privacy pages on 2026-12-12.
- **QUALITATIVE:** the linked Grayslate/JSON formatter community discussions, self-selected and non-representative.
- **RECOMMENDATION:** preserve a free local core; defer paid persistence and collaboration; validate recurring pain before implementation.
- **NOT ESTABLISHED:** DigDevBox customer demand, willingness-to-pay, price, conversion, competitor revenue, competitor customer counts, market share, rankings or traffic impact.

No DigDevBox traffic, GSC, GA4, Bing performance, rankings, search-performance or analytics data was queried. No DigDevBox runtime, page copy, account system, storage, payment integration or production setting was changed by this research.
