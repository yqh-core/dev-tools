# 2026-12-31 18:01 — DigDevBox Main JSON Formatter competitive and content-truth review

## Scope and evidence boundary

- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Documentation checkpoint based on read-only inspection of the current public `/json-prettify/` page and Main source files.
- Application / Production source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. The documentation branch base is Main documentation commit `5bb423135337c7ea1d892257a6ed5c8f1fc9307b`.
- No GSC, GA4, traffic, clicks, impressions, rankings, query volume, ad performance or revenue data accessed. No application, public copy, Production, Cloudflare, DNS, consent, ads, tracking, partner or user-data changes.

## Source-confirmed product-truth discrepancies

Read-only live page: https://www.digdevbox.com/json-prettify/

The rendered page currently says:
- The formatter preserves key order and does not sort by default (FAQ / explanatory copy).
- JSON comments are rejected.
- The page describes the formatter as JSON-only.

Current Main source contradicts those statements:
- `src/tools/json-viewer/json.models.ts` calls `JSON5.parse(source)`, so JSON5 syntax is accepted by the implementation.
- `src/tools/json-viewer/json.models.ts` defaults `sortKeys = true`; `src/tools/json-viewer/json-viewer.vue` also initializes the Sort keys control to `true`. Sorting is therefore enabled by default, not disabled.
- `src/tools/json-viewer/json-viewer.vue` persists raw input, indent size and sort preference in browser localStorage under `json-prettify:raw-json`, `json-prettify:indent-size` and `json-prettify:sort-keys`. This is browser-local persistence, not evidence of server upload. The privacy/persistence issue is already tracked in #787.

Disposition:
- Treat this as a source-backed user-facing accuracy gap, not a ranking diagnosis.
- Do not hot-edit public copy: S1–S12 / S1′ wording freeze and the formal copy/release gates remain binding.
- Add the exact facts to the coordinated product-truth and privacy inventory; resolve the user-visible explanation only through the approved integrated batch. Keep JSON5 behavior, default key sorting and persisted-input disclosure consistent across EN/ZH page copy, guide, FAQ and policy.
- Preserve the number-precision guard; do not simplify the parse/format pipeline in a way that reintroduces unsafe integer rounding.

## Competitor workflow review (public product pages, 2026-12-31)

The comparison is about publicly described capabilities and task paths, not verified customer satisfaction or independent user-review evidence. No user ratings, usage counts or testimonial claims are inferred.

- [JSONwiz](https://jsonwiz.com/): positions around broken-JSON repair, exact line/column diagnostics, tree/table views, jq/JSONPath, schema validation, diff, code generation, multi-megabyte input and local Web Worker processing. Its stated pain points are malformed input, locating errors, navigating large/deep payloads and extracting useful subsets.
- [jsoneditor.io](https://jsoneditor.io/): differentiates with a Monaco editor, code/tree/flow/query views, path copying, diff, conversions and multi-file tabs/folders. Its stated use cases include API payload inspection, DevOps config work and data analysis.
- [json0's comparison guide](https://json0.dev/guides/json0-vs-json-formatter-sites): highlights key sorting, size-before/after and escape/unescape as useful formatter-level tasks, while emphasizing that browser-local persistence can expose a user's previous input on shared devices. This is a competitor-authored comparison, so treat its claims about other products and request counts as directional, not independent verification.

### User problems competitors are explicitly solving

1. Invalid or almost-valid input needs actionable repair, not only a generic parse failure.
2. Large or deeply nested payloads need navigation, search, tree/table/graph views or query-by-path.
3. Developers need to compare payload versions, normalize key ordering, measure minified size and copy/extract a useful subset.
4. Config and API workflows need conversions, schema validation and code generation.
5. Privacy claims must distinguish no server upload from browser-local persistence and third-party page requests.

These are observed competitor positioning and task affordances, not proof of DigDevBox user demand. Do not add every feature to the formatter.

## Product strategy and next candidate

Keep the existing product-family boundary:
- `/json-prettify/`: fast, focused format / validate / beautify task with accurate syntax, sorting, error and data-retention behavior.
- `/json-workspace/`: advanced multi-step JSON workbench for tree, JSONPath, schema and transformations.
- Existing Diff / conversion routes remain distinct task destinations with contextual links.

The best next formatter improvements to evaluate after release and copy gates:
1. Correct the product-truth contract in one coordinated EN/ZH copy + guide + regression batch.
2. Make parse errors actionable with precise line/column and examples for common invalid input, without claiming a repair capability that is not implemented.
3. Validate large/deep input responsiveness and output fidelity with deterministic fixtures (nested data, CJK, escaped strings, duplicate keys, JSON5 comments/trailing commas, and integers around the safe-number boundary).
4. Make browser-local persistence and a clear/reset path understandable at point of use, coordinated with #787.
5. Keep advanced query/tree/schema/diff breadth in JSON Workspace rather than bloating the focused formatter or creating thin duplicate routes.

Do not implement this candidate until Issue #730's fail-closed Production release gate and the formal S1–S12 / S1′ copy clearance allow a complete exact-SHA batch. This review does not reopen the frozen copy or bypass #730.

## Google Search guidance checked

- [Google Search Central crawling/indexing FAQ](https://developers.google.com/search/help/crawling-index-faq): a sitemap can help Google learn URLs but does not guarantee indexing or improve ranking; Google also points to external links, crawlability and technical access as discovery/indexing factors.
- [Google crawlable-link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable): use standard `<a href>` links for discoverable internal navigation.
- [Google Search Central documentation updates](https://developers.google.com/search/updates): latest December 2026 entry observed Dec 11 is for forum/Q&A UGC program eligibility and does not apply to this utility page. Dec 7 sitemap guidance reinforces truthful, correctly formatted modification metadata; do not manufacture `lastmod`.
- [Recent Search Central Community thread](https://support.google.com/webmasters/thread/482827204/two-urls-remain-discovered-with-no-recorded-crawl-despite-successful-sitemap-processing?hl=en-CA): anecdotal discussion reinforces that sitemap processing and live fetch do not guarantee indexing. It is not an authoritative diagnosis for DigDevBox and does not justify repeated sitemap submission or mass indexing requests.

No new route, schema layer, AI-only markup, `llms.txt`, artificial content expansion or sitemap resubmission is justified by this review.

## Existing gates carried forward

- #730 OPEN / fail-closed: deployment-transition parity remains to be checked only at the next natural Main application deployment. No dummy deploy, cache purge, hosted rerun or weakened assertion.
- #787 OPEN: source inventory is not closure. Complete the integrated persistence/network-flow, clear/reset UX, point-of-use disclosure, EN/ZH policy and regression batch only after release and formal copy gates.
- #196 BLOCKED / UNKNOWN: owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified-CMP evidence is still required. ads.txt authorization and the GA4-only analytics consent gate are not approval/CMP evidence.
- WSL2 remains owner-local Ubuntu 24.04. The connected GitHub inventory did not identify a separate WSL-named repository; that does not prove the user's newly open-sourced project does not exist. This connector cannot execute the owner's local shell. Use the exact-SHA runbook for owner-run validation; do not treat WSL as a GitHub API quota bypass or shared runner.
- All tools remain free/local-first. Never transmit or sell tool inputs. Any future lead handoff must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields, and revocable. No partner outreach, tracking, lead form or data transfer was performed.

## Decision

No immediate product-code change is safe under the current gates. The review has narrowed the next existing-route opportunity to the JSON Formatter's product-truth, diagnostic usefulness, large-input behavior and browser-local data controls, while preserving JSON Workspace as the advanced workflow destination.