# DigDevBox Main — JSON task and competitor evidence delta
**Date:** 2026-12-30 19:46 +08  
**Scope:** Main site only; existing `/json-prettify` and `/json-workspace` routes.  
**Application source baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`.  
**Parent documentation HEAD:** `55c516662b1d0a234bfaf67b94e40d1f7cd90177`.

## Decision
Research-only checkpoint. Do not change public copy, route architecture, product source, privacy policy, or production. Preserve #730 OPEN/fail-closed, #787 OPEN, #196 BLOCKED/UNKNOWN and the S1–S12 / S1′ freeze. No sister-site work. The next product-code batch remains gated; this research is ready to inform that batch after release and privacy clearance.

## Direct competitor observations — checked 2026-12-30
| Product | Directly observed capability / positioning | User task it serves | Implication for DigDevBox |
|---|---|---|---|
| [JSONLint Formatter](https://jsonlint.com/json-formatter) | Validate, format, minify, sort keys, keyboard shortcuts, line/column diagnostics; separates formatter, tree viewer, compare, repair and editor into focused tools. | Fast single-document cleanup and error diagnosis. | Feature breadth is not a reason to copy its whole catalogue. Keep the formatter focused and make adjacent workflows discoverable only where the task relationship is genuine. |
| [JSONLint JSON Editor](https://jsonlint.com/json-editor) | Bidirectional code/tree editing, search, inline edits, multiple diagnostics, repair, upload/download, undo, document stats. | Deep nested data inspection and editing. | Tree editing/search/repair are substantial workbench features, not small formatter toggles. Avoid a shallow imitation. |
| [JSON Crack](https://jsoncrack.com/) | Graph/tree visualization, JSON/YAML/CSV/XML support, converters, code/type generation, schema, jq/JSONPath, image export; site says processing is local and mentions an approximate 300 KB visualization size. | Visual understanding and transformation of structured data. | Compete on trustworthy correctness and a clean workflow, not graph parity. Its stated size caveat is a competitor-specific claim, not a benchmark of DigDevBox. |

## Current DigDevBox source facts
- `/json-prettify` currently has a single raw-input / formatted-output workflow. It accepts JSON5 syntax through the JSON5 parser, emits formatted JSON, defaults to recursive key sorting, and includes a numeric-precision validation check. The source uses localStorage keys `json-prettify:raw-json`, `json-prettify:indent-size`, and `json-prettify:sort-keys`.
- `/json-workspace` is a separate multi-step workflow with a persisted pipeline, multiple operation types, smart input detection, tree inspection, file import and state export. The implementation caps imported files at 5 MiB and bounds pipeline state.
- These are repository-source observations, not a fresh production browser test. The localStorage facts are already part of the #787 privacy discrepancy; do not describe the formatter as “not stored” or “never stored” until the integrated source/UX/EN-ZH policy remediation is formally cleared and shipped.

## Qualitative developer feedback — self-selected community samples
Recent public discussions repeatedly describe:
- Finding a key/value inside a deeply nested or large payload without scrolling through a wall of text.
- Copying a selected nested value or subtree quickly.
- Comparing API response versions while ignoring object-key ordering noise but preserving meaningful array order.
- Keyboard-first navigation and responsive interaction.
- Confidence that sensitive payloads remain local and are not silently uploaded.
- Avoiding freezes and excessive memory use on large or minified payloads.

Examples: [nested search and copy requests](https://www.reddit.com/r/ProductHunters/comments/1t20w57), [large-payload search and structural comparison](https://www.reddit.com/r/devtools/comments/1weep1p), [local-first and large-file workflow discussion](https://www.reddit.com/r/json/comments/1uwadhk), [large JSON navigation and performance discussion](https://www.reddit.com/r/SideProject/comments/1vbm6a6).

These posts are anecdotal and self-selected. They identify hypotheses to test, not representative demand, market share, conversion intent or a reason to claim a feature is required by all users.

## Product strategy
1. Keep `/json-prettify` as the quick, low-friction single-document formatter/validator. Prioritize exact diagnostics, numeric fidelity, predictable formatting, robust malformed-input handling and keyboard/mobile accessibility.
2. Keep `/json-workspace` as the multi-step transformation and inspection workbench. Avoid duplicating its workflow inside the formatter.
3. When gates permit, evaluate one bounded improvement at a time: tree search/highlighting and selected-node copy/path actions are stronger candidates than graph visualization or a large feature checklist. First prove the task gap in the current implementation and define limits/performance behavior; do not promise “large JSON” support without measured local/production tests.
4. Structural JSON diff is a distinct task. Before implementation, define object-key order normalization, array-order semantics, numeric precision behavior, duplicate-key handling and readable path-level changes. Do not add a vague “Diff” claim or title change under the frozen public-copy baseline.
5. Privacy is part of product quality: disclose browser-local persistence accurately, distinguish it from network transmission, and provide an obvious clear/reset path. Do not send tool inputs, code/JSON, credentials, files, API payloads or saved workspaces to advertisers or lead partners.

## Google guidance cross-check
- Google’s current [Search Essentials](https://developers.google.com/search/docs/essentials) prioritize helpful, reliable, people-first content, crawlable links and accurate page descriptions; technical eligibility does not guarantee indexing.
- The live [Search documentation changelog](https://developers.google.com/search/updates) clarifies JavaScript canonicalization and initial-HTML `noindex` handling in December 2026. Preserve initial/rendered canonical agreement and do not rely on JavaScript to reverse an initial `noindex`.
- The Dec 25 [Search Central Community tool-directory discussion](https://support.google.com/webmasters/thread/482677306/my-website-s-pages-are-not-getting-indexed-by-google-after-hosting-downtime-despite-successful-craw) reinforces the distinction between technical accessibility and unique user value. Community replies are volunteer opinions, not ranking rules and not evidence about DigDevBox.
- No new route, schema, `llms.txt`, AI-only SEO layer, keyword-fanout copy or fabricated sitemap freshness is justified by this review.

## Boundaries and next action
- #730: keep fail-closed; obtain paired before/during/after Windows-proxy and WSL2-direct build-marker evidence only at the next natural Main application deployment. No dummy deployment, hosted rerun, cache purge or infrastructure change.
- #787: continue only the already-defined bounded persistence semantics and owner/provider retention evidence; no repeat inventories and no protected policy edits before formal clearance.
- #196: remain blocked pending owner-side AdSense Sites, Policy Center and certified CMP evidence.
- After release/privacy/formal-copy gates close, select one source-confirmed task improvement, add exact-SHA regression coverage, and verify it before public release.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed. No local WSL commands/tests/probes executed or claimed. No application, public copy, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. Partner outreach remains NOT SENT.
