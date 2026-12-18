# P0-A — JSON Formatter product-truth, competitor and privacy audit

> Date: 2026-12-18
> Route: https://www.digdevbox.com/json-prettify/
> Repository: yqh-core/dev-tools
> Status: **discovery complete; product implementation and public-copy edits not yet authorized**
> Scope: the existing formatter route only. No new URLs, redirects, locale families or parallel SEO registries.

## 1. Executive decision

Keep `/json-prettify/` as DigDevBox single-document JSON formatter / validator. Do not turn it into a broad code/tree editor or claim JSONL / NDJSON support. The separate `/json-workspace/` already owns JSONPath, tree inspection, schema inference and conversion workflows; `/json-diff/` remains the comparison route.

The first P0-A work item is a **product-truth and storage-disclosure reconciliation**, not a keyword-expansion exercise:
- The implementation parses JSON5, while the English and Chinese usage guides describe strict standard-JSON parsing.
- The implementation sorts object keys by default, while the guides describe preserving the input key order.
- The locked SEO title includes “Diff”, but the route component has no diff action; diffing lives at the separate JSON Diff route.
- The keyword map includes “JSONL formatter”, but this route parses one JSON5 value/document, not one JSON value per line.
- The route persists raw input and formatting preferences in browser localStorage. This is browser-local storage, not a server upload, but it is still persistent storage and is not encrypted by the application. The top-level privacy wording must not imply this data is never stored.

Do not patch public guides, title/H1/meta, About, FAQ or Privacy text in this change. S1–S12 / S1′ remains frozen. Prepare a coordinated EN/ZH clearance proposal only after the complete disclosure inventory and formal copy approval.

## 2. Verified current implementation

Inspected on Main `e51ce2b82d1a0c3e1c15b099ffd5441c73b81bc4`:
- [Tool registration](https://github.com/yqh-core/dev-tools/blob/main/src/tools/json-viewer/index.ts): the existing `/json-prettify` route is backed by `src/tools/json-viewer/json-viewer.vue`.
- [UI component](https://github.com/yqh-core/dev-tools/blob/main/src/tools/json-viewer/json-viewer.vue): raw input uses `useStorage` for the `json-prettify:raw-json` key; indentation and sort-key settings use their own storage keys. Default indentation is 3 and default key sorting is enabled.
- [Formatter model](https://github.com/yqh-core/dev-tools/blob/main/src/tools/json-viewer/json.models.ts): input is checked by `assertSafeJsonNumbers`, parsed with `JSON5.parse`, then passed through recursive object-key sorting when enabled and serialized with `JSON.stringify`. Arrays preserve their element order.
- The component exposes input, sort toggle, indentation control and a formatted copyable result. It does not expose a JSON diff, JSON-to-X conversion, tree editor, file upload or JSONL line-by-line mode.
- [Current E2E contract](https://github.com/yqh-core/dev-tools/blob/main/src/tools/json-viewer/json-viewer.e2e.spec.ts) covers valid formatting, invalid-input feedback and recovery, falsey JSON values, unsafe integer precision rejection, sort toggle, indentation, clipboard copy, and 390px / 320px layout.

### Behavior that must be distinguished

| Input / behavior | Current source-backed behavior | Existing guide wording |
|---|---|---|
| Single and double quoted strings | JSON5 parser accepts both | Guide says single quotes fail |
| Comments | JSON5 grammar accepts single- and multi-line comments | Guide says comments are rejected |
| Trailing commas | JSON5 parser accepts one trailing comma in objects / arrays | Guide identifies trailing commas as a syntax error |
| Unquoted identifier keys | JSON5 parser accepts JSON5 identifier keys | Guide describes strict JSON syntax |
| Key ordering | Recursive alphabetical sort is on by default; user can turn it off | Guide says key order is preserved and not sorted |
| Large integer precision | DigDevBox adds a pre-parse safe-number guard and refuses unsafe integer input | Existing guide mentions this risk, but it should be verified against source behavior in tests |

Reference specification: [JSON5 1.0.0](https://spec.json5.org/), especially its feature summary and comment grammar. JSON5 is a syntax superset of JSON; it is not the same input contract as a strict RFC 8259-only parser.

## 3. Current SEO / guide alignment risks

Source-of-truth records:
- [Keyword map](https://github.com/yqh-core/dev-tools/blob/main/src/seo/keyword-map.ts) assigns the primary intent `json formatter`, P0, and currently includes `json validator online`, `json pretty print online`, `json beautifier`, and `JSONL formatter` as related search terms.
- The same map locks the English title to `JSON Formatter — Format, Validate & Diff`.
- [English guide](https://github.com/yqh-core/dev-tools/blob/main/src/tools/guides.en.ts) and [Chinese guide](https://github.com/yqh-core/dev-tools/blob/main/src/tools/guides.zh.ts) currently describe strict JSON syntax, rejected comments / single quotes and insertion-order preservation.
- [English locale title / description](https://github.com/yqh-core/dev-tools/blob/main/locales/en.yml) also contains the locked “Diff” claim. The Chinese title is narrower.

The public rendered page inspected at [the live route](https://www.digdevbox.com/json-prettify/) exposes a formatter / validator task and links to adjacent JSON workflow tools. Its extracted content is not a substitute for a fresh deployment trace; the source audit above is based on current Main source.

### Exact distinction between neighboring tasks
- **JSON Formatter:** one JSON-family document → readable indented output; validation is part of parsing.
- **JSON Diff:** compare two JSON documents and explain structural differences.
- **JSON Workspace:** inspect and query a structured tree, copy JSONPath, infer schema and run supported conversions.
- **JSONL / NDJSON:** a line-oriented stream of independent JSON values, validated one line at a time. This is not the same as pretty-printing one JSON document.

Do not add JSONL / NDJSON claims to this formatter unless the product gains real line-by-line parsing, line-specific validation and an appropriate E2E contract. Do not duplicate JSON Workspace tree / schema features just to match a competitor feature list.

## 4. Direct competitor product inspection — 2026-12-18

This is a direct product-page comparison, **not a claim about Google ranking positions**:

| Product / source | Observed capability | Relevance to DigDevBox |
|---|---|---|
| [JSONLint JSON Formatter](https://jsonlint.com/json-formatter) | Format / beautify, validate, compress, optional key sorting, copy / clear / sample, 2-space / 4-space / tab indentation and keyboard shortcuts. Its formatter guidance describes line / column parse diagnostics. | Closest direct formatter comparator. DigDevBox already has basic format / sort / indent / copy; precise, actionable parser diagnostics are the clearest product gap to test. |
| [JSON Formatter.org](https://jsonformatter.org/) | Format / validate with error messages, 2/3/4-space indentation, tree view, upload / download, auto-switch, print, URL loading and localStorage-backed last-formatted content (as stated by the product). Its validator describes line highlighting and detailed error explanations. | Strong all-in-one competitor, but this overlaps the separate JSON Workspace and creates a material storage disclosure that users should understand. Do not copy the feature breadth without distinguishing the core task. |
| [JSONFormatters.org](https://jsonformatters.org/) | States that pasted text and local files are processed in the browser; supports strict JSON, indentation, file upload / download, URL import, large-number token preservation and explicit limits. | A recent privacy-/fidelity-oriented comparator. The product’s statements are self-reported, not independent security verification. Its strict-JSON contract differs from DigDevBox’s JSON5 parser. |
| [JSON-Formatter.org](https://json-formatter.org/) | Presents formatter / validator / minifier, exact error locations, format repair, key sorting, JSONPath filtering, upload / download, autosave and cURL extraction. It also makes a no-storage / local-only claim. | Illustrates potential error-diagnostics differentiator and feature breadth; verify any claimed privacy behavior independently before using it as a comparison point. |
| [JSONLint JSON Editor](https://jsonlint.com/json-editor) | Separate split/code/tree modes, live tree edits, search, inline value/type changes, file import/export, undo and repair. | A larger editor/workbench task. DigDevBox should keep this task in the existing JSON Workspace rather than expanding the formatter into a second workspace. |
| [JSONLint JSONL Validator](https://jsonlint.com/jsonl-validator) | Separate JSONL / NDJSON page, line-by-line validation, error line reporting and conversions between JSONL, arrays and CSV. | Confirms JSONL is a distinct task and should not be claimed as a synonym for single-document JSON formatting. |
| [JSON Crack](https://jsoncrack.com/) | Upload JSON / load URL / paste text into an editor, convert the structure to an interactive visual graph, and export the graph image. | This is a visual exploration / workbench alternative, not a simple formatter. Keep graph/tree workflow coverage in the separate JSON Workspace. |
| [Online JSON Formatter](https://onlinejsonformatter.com/) | Claims browser-based formatting and validation, URL/file import, tree/graph view, repair, schema validation and other format conversions. | A broader toolkit comparator; not a reason to merge several distinct intents into one formatter page. |

The competitor client-side / privacy statements are product claims, not independent security audits. Direct product pages were inspected on 2026-12-18. This is not a Google top-results/SERP ranking audit and does not imply these products occupy any particular position. DigDevBox must describe its own local processing and local persistence from its own source.

## 5. Product / SEO decisions

| Area | Decision | Rationale |
|---|---|---|
| Existing route | **KEEP** | The user task is distinct and already implemented. |
| Main intent | **KEEP** | `json formatter` / `json validator online` / `json beautifier` fit the existing UI. |
| JSON5 support | **KEEP + TEST** | It is a product capability; align documented truth only after clearance. |
| Key sorting | **KEEP + TEST** | User-controlled sort is useful for stable comparisons; do not claim insertion order is always preserved. |
| Error diagnostics | **DIFFERENTIATE candidate** | Investigate exact position / line / column and actionable recovery without weakening current validation. |
| JSONL keyword | **REMOVE from this route future keyword set** | Distinct data format and distinct user job; no current line-by-line implementation. |
| Diff claim | **REVIEW after clearance** | No diff action in this route component; a dedicated JSON Diff page already exists. |
| JSON Workspace features | **DO NOT DUPLICATE** | Existing `/json-workspace/` is the correct workflow destination. |
| New URL / locale path | **DO NOT BUILD** | No evidence of a missing, distinct task requiring another route. |

## 6. Privacy / commercialization finding

The route uses browser localStorage for the raw JSON, indentation size and sort-key preference. The existing site inventory already classifies “JSON Viewer” as persisting raw JSON and format / sorting options; see [tool-data-flow-inventory-2026-12-14.md](../commercialization/tool-data-flow-inventory-2026-12-14.md), section 3.

The current English Privacy Policy says the site stores one interface preference (whether the tool guide is expanded). That statement is materially incomplete relative to the current route inventory. The wider privacy audit already found 30/121 routes with browser localStorage persistence.

Correct boundaries:
- Local processing means the formatter does not need to send the JSON input to a server to perform the format task.
- Local persistence means the browser retains the input/settings in localStorage across visits until cleared or replaced.
- Browser-profile storage is not cloud sync, but it is still storage and this application does not encrypt it.
- The presence of localStorage does not prove a server upload; likewise, “not uploaded” does not mean “not stored”.

Public privacy, About and FAQ copy remains on hold under S1′. No account, CMP, analytics, ad or consent state is changed by this research.

## 7. Test gaps / next implementation gate

Before any product-code change, create a bounded implementation brief and add tests for:
1. JSON5 compatibility fixtures: single quotes, comments, trailing commas and unquoted keys; verify exact deterministic output.
2. Sorting semantics: nested object ordering, arrays retaining order, and sort disabled preserving the parser observable order.
3. Error diagnostics: malformed input at start / middle / end, Unicode and CRLF line counting; do not fabricate offsets from a generic error string.
4. Numeric safety: current unsafe integer refusal and safe-integer boundary regressions remain intact.
5. Persistence: explicitly verify the raw input and preferences use local browser storage, and test clear/reset behavior if a reset control is introduced.
6. Mobile: preserve current 320px / 390px regression; add 360px / desktop only if the shared P0 acceptance contract requires them.

Do not implement parser UI copy / public guide fixes while S1′ remains frozen. Product behavior may only be changed in a cohesive code + tests PR after the active PR #631 WIP is reconciled.

## 8. Sources

- Main source files: `src/tools/json-viewer/json-viewer.vue`, `src/tools/json-viewer/json.models.ts`, `src/tools/json-viewer/json-viewer.e2e.spec.ts`, `src/tools/guides.en.ts`, `src/tools/guides.zh.ts`, `src/seo/keyword-map.ts`, `locales/en.yml`, `locales/zh.yml`.
- Direct comparator pages: JSONLint formatter, JSON editor and JSONL validator URLs in section 4.
- [JSON5 specification](https://spec.json5.org/).
- [Google Search Central JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).
- [Google Sitemap `lastmod` guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

**No implementation, public copy, page title, H1, meta description, route, canonical, Sitemap, AdSense, CMP, analytics, consent, DNS, Cloudflare, Pages, Worker or Production change was made by this audit.**