# JSON Workspace — competitive position and commercialization boundary

**Research date:** 2026-12-12  
**Repository:** `yqh-core/dev-tools`  
**Main source baseline:** `8f35f01861355c65fac28dd29799627dba6d07b5`  
**Scope:** the existing canonical `/json-workspace/` route only. No traffic, GSC/GA4, rankings, new URLs, protected S1′ copy or payment setup.

## Decision

Keep JSON Workspace free and local-first. Its strongest real distinction is a **linked, multi-step JSON data workbench**, not another single-purpose formatter. The product can parse, format/minify, inspect a tree, query, infer a schema, generate types, diff and convert data within one workflow.

Do not introduce a paid wall or claim functionality that is not implemented. Competitor monetization evidence suggests the paid value is persistent saved work, larger/longer-lived sharing, collections, version history and team collaboration. DigDevBox currently has browser-local persistence, state-file export/import and a data-bearing share link, but no cloud-synced workspaces, server-backed collections, version history or team collaboration. This is a **future value hypothesis**, not willingness-to-pay proof.

## Product facts from current Main source

| Area | Verified source behavior | Boundary |
|---|---|---|
| Pipeline | Nine operations: Format/Validate, Minify, Tree, Query (JSONPath), Transform, Infer Schema, Generate Types, Diff and Parse to JSON. | One route with composable steps; do not split into nine thin product pages. |
| Parsing | YAML, CSV, XML, TOML and `.env`. | Only these registered input formats. |
| Transformation | YAML, CSV, XML and TOML output. | XML/TOML top-level shape restrictions are enforced. |
| Type generation | TypeScript, C#, Java and Go. | These are the registered language targets. |
| Pipeline behavior | A step receives the prior step's output unless its input is detached/pinned; errors are isolated per step. | This multi-step workflow is the main distinction. |
| Query | A custom JSONPath subset supports root, property, wildcard, index, slices and recursive descent. | Filter `?()` and script expressions are explicitly unsupported; not full RFC 9535 conformance. |
| Schema | Draft-07 schema inferred from a sample. | Sample-based inference, not validation against a separately supplied schema. |
| Persistence | Pipeline state is kept in browser `localStorage`. | No cloud sync. |
| Import/export | File import capped at 5 MiB; individual outputs and complete pipeline state can be downloaded; state JSON can be imported. | Local file workflow, not a server-side project vault. |
| Sharing | State is JSON encoded as Base64URL in the URL fragment; link cap is 8,192 characters. | Base64URL is not encryption. Anyone with the link can read its embedded input/state. |

Exact source files:
- [Tool registry](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/index.ts) — blob `4b459a031567621efc3b3703def5f8040a572604`.
- [Workspace UI and state lifecycle](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/json-workspace.vue) — blob `14df28e0f070b34fcb14eb088ca851af983ea79e`.
- [Pipeline operation registry](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/pipeline-defs.ts) — blob `e25fdb4958d5d1dfd3a3cd25c1fbc03e107e8d8e`.
- [Pipeline engine](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/pipeline.ts) — blob `569c825064ca917356df584902ed528c0f25aa28`.
- [JSONPath subset](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/jsonpath.ts) — blob `78db5b5d7a4dce0fc2e332b36abf12a645b58cc4`.
- [Schema inference](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/schema.ts) — blob `0f928f350f3e93ea635719c97218ecae46c4870b`.
- [Deep-link encoding and limits](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/src/tools/json-workspace/workspace-link.ts) — blob `802123edfb0cfb7c01e13872ea7018f99767963f`.
- [English tool description and JSONPath boundary disclosure](https://github.com/yqh-core/dev-tools/blob/8f35f01861355c65fac28dd29799627dba6d07b5/locales/en.yml) — blob `6913fbebbd94d0400c65af515bba82eff1facddf`.

## Competitor evidence checked 2026-12-12

| Competitor | Public product evidence | Strategic implication |
|---|---|---|
| [JSON Hero features](https://jsonhero.dev/features.html) and [pricing](https://jsonhero.dev/pricing.html) | Free editor includes format, minify, validate, unescape, search, large-document navigation and local processing. Shared documents are uploaded; free shares are limited to 100 KB and expire after 7 days. Pro is listed at ₹99/month for up to 1 MB, longer expiry, saved collections and 500 shares/day; the page currently says Pro is not on sale yet. | Basic JSON operations are table stakes. Saved/share persistence is one paid-value pattern, not a DigDevBox price anchor or demand proof. |
| [JSONPath Playground](https://jsonpath.dev/) | Documents an RFC 9535-oriented editor with diagnostics, autocomplete, signature help, hover documentation, schema annotations, query formatting and custom JavaScript functions. | This is a stronger specialist query editor. DigDevBox should keep its subset boundary clear; any standards expansion should be a deliberate product decision. |
| [JSONata Studio playground docs](https://www.jsonatastudio.com/docs/jsonata-playground) and [product docs](https://www.jsonatastudio.com/docs) | Documents IntelliSense, expression debugging, local/remote saves, public/team sharing and paid remote persistence, Git-like history, team collaboration and AI assistant capabilities. | Advanced expression debugging and durable team workflows are higher-value specialist features; they are not current DigDevBox features. |
| [FormatJSON editor docs](https://www.formatjson.com/docs/json-formatter) | Documents format/minify, side-by-side diff, JSON Schema validation, import/export to JSON/CSV/TSV/YAML/XML and share links. | Diff/schema/conversion alone are not unique. DigDevBox's defensible story is composable steps in a single local pipeline. |

## Positioning and roadmap decision

### Defend now
1. One continuous workbench: parse a source format, transform/format, inspect or query the tree, infer schema, generate target-language types, compare inputs and download step results without switching tool pages.
2. Local-first persistence and export: the user's pipeline is stored in the browser and can be exported/imported as state JSON.
3. Transparent sharing boundary: links embed the workflow/input in a readable Base64URL fragment. Preserve the visible warning; do not call this encrypted or private collaboration.
4. Honest semantics: say JSONPath subset, schema inference from sample and supported format/language lists. Do not claim filter/script expressions or complete schema validation.

### Do not sell yet
- Cloud-synced projects, collections, cross-device history, access-controlled shares, team collaboration and durable recovery are not implemented in current source.
- A recurring subscription is not justified by the existing local editor alone. Competitor plans indicate product packaging patterns, not DigDevBox willingness to pay.
- Do not add account or remote storage until a repeated task demonstrably needs persistence/collaboration and deletion, retention, access, export, recovery, abuse and support responsibilities are designed.

### Suggested sequence
1. Keep the existing workspace free and local-first; preserve `/json-workspace/` as one canonical product page.
2. Improve task completion and reliability of the existing pipeline, import/export, query limits, schema inference and step-level errors before monetization.
3. Validate one repeat-workflow problem through opt-in qualitative feedback or a concrete user-requested workflow example. Do not infer demand from impressions, pageviews or competitor pricing.
4. Only then evaluate an optional, opt-in continuity layer with explicit storage location, retention, deletion, permissions, export and cancellation semantics. This is a hypothesis, not authorization to store user JSON remotely.
5. Do not set a DigDevBox price based on this benchmark. No DigDevBox price, checkout, payment provider, paid entitlement or verified revenue is established here.

## SEO disposition

- No title, H1, description, body copy, FAQ, canonical, robots, Sitemap, locale or route changed.
- Keep `/json-workspace/` as one canonical workflow page; do not split each step into near-duplicate pages.
- Current English description already mentions formatting/validation, tree, JSONPath, schema inference and YAML/CSV conversion. Revisit protected copy only after formal S1′ clearance and a source-backed brief.
- This report is product/competitive decision evidence, not proof of a SERP gap, traffic opportunity, market share or purchase intent.

## Evidence boundary

- **VERIFIED:** exact current Main source files listed above.
- **VERIFIED public competitor claims:** official product pages/docs linked above, checked 2026-12-12.
- **RECOMMENDATION:** retain a free local-first core; consider optional continuity only after repeat-workflow evidence.
- **NOT ESTABLISHED:** DigDevBox willingness to pay, price, market size, conversions, revenue, ranking or traffic impact.
- No traffic, GSC, GA4, Bing, rank, search-performance or analytics data was accessed.
- No product runtime, page copy, route, account system, storage, payment or production setting changed.
- No CI, build or tests were run for this research note.


## Pricing and offer-state verification — 2026-12-12

The public pricing evidence is useful for identifying product packaging patterns, but it is not evidence of sales, conversion or willingness to pay for DigDevBox.

### JSON Hero

- Its official pricing page displays a free local editor and a proposed Pro tier with a 100 KB → 1 MB document/share limit, selectable share expiry, saved collections, and higher share quotas. It displays ₹99/month for India but explicitly says “Pro is not on sale yet”; classify this as an announced offer, not a confirmed purchasable plan. Source: https://jsonhero.dev/pricing.html
- The official FAQ currently indexed separately describes Pro as an optional subscription and states ₹99/month or ₹999/year in India, and $4.99/month or $49/year elsewhere; the Terms describe optional monthly/annual paid plans and Paddle as reseller/Merchant of Record. These statements conflict with the pricing page's not-on-sale notice. Do not infer that checkout is presently available or use the FAQ price as an executable benchmark until the product's current checkout/availability is independently confirmed. Sources: https://jsonhero.dev/faq.html and https://jsonhero.dev/terms.html
- Commercial lesson: the proposed paid boundary is larger/longer-lived sharing and saved collections, while the formatter remains free. The public offer is not proof that DigDevBox users want those features.

### JSONata Studio

- Its current public Pricing page lists Community Free with local storage, public sharing and 1 MB database storage; Professional at $5/month with database storage, teams, projects, expression debugger and 1 GB database storage; and Business at $5/user/month with central billing, administration and role-based access control. Source: https://www.jsonatastudio.com/pricing
- The product documentation describes saved playgrounds, Git-like history, team sharing/collaboration, AI assistance and stepwise expression debugging as paid-user capabilities. Source: https://jsonatastudio.com/docs
- Commercial lesson: its pricing differentiates the free local workflow from persistent database-backed projects, debugging and collaboration. It is a specialist JSONata product; these prices are not directly comparable to DigDevBox's general-purpose JSON workbench.

### JSONPath Playground and FormatJSON

- JSONPath Playground documents an RFC 9535-oriented query editor with diagnostics, autocomplete, signature help, hover documentation, schema annotations and custom functions. Source: https://jsonpath.dev/
- FormatJSON's public documentation describes local JSON formatting, comparison, supplied-schema validation and import/export to JSON/CSV/TSV/YAML/XML. Its current privacy page says sharing encodes the JSON in the link itself rather than uploading it. Sources: https://www.formatjson.com/docs/json-formatter and https://www.formatjson.com/privacy
- No paid-plan claim is made here for either product; only their publicly documented feature positioning is used.

### Decision unchanged

Keep the existing DigDevBox JSON Workspace free and local-first. The strongest present differentiation remains the linked multi-step pipeline and its supported cross-format operations. Optional continuity remains a product hypothesis only. No new feature, price, paid tier, account, cloud storage, checkout, provider or production configuration is authorized by this research. Do not infer demand, revenue or sales from competitor prices.
