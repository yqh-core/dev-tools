# DigDevBox Main — JSON Formatter competitor and product-truth review — 2026-12-31

**Scope:** Existing Main route `/json-prettify` only. This is source-backed product/competitor research, not a public-copy approval or application change. No traffic, GSC, GA4, rankings, search volume, ad performance or revenue data was accessed. No app source, public/legal copy, route, metadata, canonical, sitemap, Production, Cloudflare, DNS, consent, ads, partner or user-data settings changed.

## Method and evidence limits

- Reviewed the live DigDevBox route and exact Main source for `src/tools/json-viewer/json-viewer.vue`, `json.models.ts`, and its existing browser acceptance tests.
- Reviewed competitor product pages for JSONLint, JSONFormatter.org, JSONfmt.dev, JSONSort and JSONFormat.co on 2026-12-31. These are vendor feature/positioning claims, not independent proof of performance or privacy.
- Reviewed a small, self-selected set of developer community discussions. Treat them as qualitative pain-point hypotheses only; they are not representative surveys, product reviews or demand evidence.
- No competitor is described as a Google ranking leader or SERP top result. No search-volume or ranking comparisons were performed.

## Competitor capabilities observed

| Product/site | Directly observed product claims | User task it serves |
|---|---|---|
| [JSONLint Formatter](https://jsonlint.com/json-formatter) and [JSONLint Editor](https://jsonlint.com/json-editor) | Formatter has format/minify/validate/sort/copy/clear/sample controls, precise error diagnostics and browser-side processing. Its separate editor adds split/code/tree modes, inline structural editing, search, undo, repair, file import/export and live document stats. | Fast prettification and validation; separate advanced edit/inspect workflows. |
| [JSONFormatter.org](https://jsonformatter.org/) | Product page claims tree and graph views, multiple indentation choices, file upload/download, local storage and a JSON fixer. | Format, inspect and move JSON files through a broader browser workspace. |
| [JSONfmt.dev](https://jsonfmt.dev/about) | Product page claims strict validation with line/column errors, lazy tree rendering, diff, conversion, repair, JSONPath, PWA/offline use, URL-fragment sharing and keyboard shortcuts. | A consolidated multi-operation JSON workbench with local/offline positioning. |
| [JSONSort](https://jsonsort.com/en/tools/json-formatter-online.html) | Product page claims JSON5 comments, key sorting, collapsible tree view, multiple indentation choices and browser-local processing. | Format non-strict JSON-like input and inspect nested payloads. |
| [JSONFormat.co](https://jsonformat.co/) | Product page claims validation with line/column hints, tree view, conversion and side-by-side comparison. | Format and validate, then inspect, convert or compare. |

## Community pain-point signals

The sampled discussions repeatedly surfaced the following themes:

1. **Ad clutter and task interruption:** developers described existing free formatters as ad-heavy or cluttered, and valued a minimal workspace that gets straight to the result. Sources: [JSON editor built to avoid ad-heavy formatters](https://www.reddit.com/r/webdev/comments/1plh7p4/) and [minimalist formatter feedback](https://www.reddit.com/r/webdev/comments/1mfcbv9/).
2. **Large payload responsiveness:** developers asked whether tools could handle 20–40 MB files and discussed local tools that avoid freezing on large JSON. These are anecdotal reports, not benchmark evidence. Sources: [large JSON workflow discussion](https://www.reddit.com/r/webdev/comments/1mykwob/) and [large JSON editing discussion](https://www.reddit.com/r/learnjavascript/comments/1tz4otj/).
3. **Fast first-use and sample data:** one discussion requested an example/sample action so a visitor could test the tool without finding their own JSON. JSONLint's current formatter/editor also visibly provides Load Sample controls. Source: [JSON tool feedback thread](https://www.reddit.com/r/webdev/comments/1mykwob/).
4. **Comparison that ignores key-order noise but preserves array order:** one developer described JSON diff noise from object key ordering and valued normalized object-key comparison while retaining meaningful array order. Source: [JSON formatter and comparison workflow](https://www.reddit.com/r/devtools/comments/1weep1p/).
5. **Useful tree navigation and exports:** a developer described tree view, TypeScript conversion and size analysis as useful, and requested comparison and flat-JSON-to-CSV export. This is one user's feedback, not a broad preference estimate. Source: [JSON workbench feedback](https://www.reddit.com/r/webdev/comments/1mykwob/).

## DigDevBox source and production comparison

### Verified implementation

- `json-viewer.vue` uses `JSON5.parse`, persists the raw input under `json-prettify:raw-json`, and persists indent and sort preferences under two additional localStorage keys.
- The default sort preference is `true`; `json.models.ts` recursively sorts object keys when enabled.
- JSON5 syntax such as comments, unquoted keys, single-quoted strings and trailing commas is accepted as input; output is serialized as standard JSON.
- `assertSafeJsonNumbers` rejects values that would lose integer precision rather than silently emitting rounded values.
- The current work surface is intentionally focused: input, validation feedback, sort toggle, indent control and formatted/copyable output. Separate Main routes already cover JSON Workspace, JSON Diff and JSON minification; avoid duplicating those tools inside the formatter merely to match competitor feature counts.
- Existing browser tests cover JSON5 input, recursive sorting, error recovery, unsafe-number rejection, localStorage persistence, no input payload in observed network requests, copy behavior and 320/390px layouts.
- The formatter has a default sample value in the input; a separate sample action is not currently exposed.

### Verified production-copy mismatch

The live page currently says that key order is preserved and nothing is sorted, comments are rejected, and large integers may lose precision. It also says standard JSON only allows double quotes. Those statements conflict with the current implementation and tests: recursive key sorting is on by default, JSON5 syntax is accepted, and unsafe integer precision is rejected. The page title also includes “Diff” although the formatter component itself does not implement a diff operation; a separate JSON Diff route exists.

This is a material user-trust and task-accuracy issue, not a ranking diagnosis. The existing S1–S12 / S1′ public-copy freeze still applies. Do not edit the live guide, FAQ, title or page copy piecemeal. Record the source-backed corrections for the next formally cleared copy batch.

The JSON Formatter's raw input is persisted in browser localStorage and has no obvious clear action in the current component. This overlaps Issue #787's existing privacy/persistence remediation; do not create a duplicate inventory or implement a separate partial clear path.

## Decision and post-gate acceptance criteria

**Do not add a new URL or expand the formatter into a duplicate JSON workbench.** The strongest immediate value is to make the existing tool's actual behavior truthful, safe and easy to recover from.

After #730 is closed and the required S1–S12 / S1′ copy clearance is recorded, consider one integrated JSON Formatter acceptance batch:

1. Align the page guide/FAQ/title claims with the verified JSON5 input, standard JSON output, default recursive sorting and unsafe-number rejection behavior. Resolve the “Diff” wording through the protected-copy process rather than adding a duplicate feature.
2. Add an explicit, keyboard-accessible clear/reset action that removes or replaces the persisted raw input according to the agreed #787 semantics; verify the exact localStorage value after clear and reload.
3. Keep a visible, tested sample path if user testing confirms that the prefilled sample alone does not make first-use obvious.
4. Benchmark representative large inputs before claiming large-payload performance. Measure parse/format time, input responsiveness, output rendering and memory failure behavior; do not assume thousands of lines or MB-scale inputs are safe because another tool claims they are.
5. Keep JSON Diff, JSON Workspace and JSON minification as distinct task destinations. Do not add tree editing, JSONPath, repair or converters to this formatter without a separate demonstrated task gap and overlap review.
6. Preserve keyboard/mobile acceptance, exact numeric fidelity, explicit JSON5-to-JSON normalization behavior and no network transmission of formatter input.

## Release and privacy gates

- #730 remains OPEN / fail-closed. No product-code batch or Production change is started from this research.
- #787 remains OPEN. Persisted input clear/reset and accurate data-flow disclosure must be part of its integrated source + UX + EN/ZH policy + regression batch after release and formal copy clearance.
- #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center, Privacy & Messaging and certified-CMP evidence.
- All tools remain free. No affiliate/lead partner receives tool inputs, JSON, credentials, files, local storage or saved workspaces. Any future referral must be separate, optional, user-initiated, recipient/purpose-specific, minimal and revocable.

## Sources

- Google people-first content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google spam policies (scaled content abuse, doorway abuse and qualified paid links): https://developers.google.com/search/docs/essentials/spam-policies
- DigDevBox live page: https://www.digdevbox.com/json-prettify/
- DigDevBox source: `src/tools/json-viewer/json-viewer.vue`, `src/tools/json-viewer/json.models.ts`, `src/tools/json-viewer/json-viewer.e2e.spec.ts`
