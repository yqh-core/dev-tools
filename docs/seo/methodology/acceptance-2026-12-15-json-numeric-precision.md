# JSON numeric precision integrity — acceptance contract — 2026-12-15

**Scope:** existing DigDevBox main-site JSON tools in `yqh-core/dev-tools`.
**Application baseline:** Main `cb80cf4ae40ffe6f818b0905904da0f38f1b5482` (after PRs #581 and #582).
**Status:** implementation and exact-head validation are in progress on `seo/json-numeric-precision-guard-2026-12-15`.
**Classification:** existing-route product correctness and trust; not a new SEO landing page, not a new product tier, and not evidence of a Production incident.

## Reproducible defect

JavaScript `JSON.parse` / `JSON5.parse` materializes numeric literals as IEEE-754 `Number`. Values that cannot be represented without changing their decimal value may be rewritten by `JSON.stringify` without an error.

Concrete integer reproduction:

```js
const input = '{"accountId":9007199254740993}';
JSON.stringify(JSON.parse(input));
// '{"accountId":9007199254740992}'
```

A high-precision fractional reproduction is similarly unsafe:

```js
const input = '{"amount":0.10000000000000001}';
JSON.stringify(JSON.parse(input));
// '{"amount":0.1}'
```

This can alter account identifiers, counters, monetary/rate values or other payload data. A diff may also incorrectly treat distinct source numbers as equal after both have been rounded.

## Existing routes and shared operations in scope

- `/json-prettify/`: shared `formatJson` must reject unsafe numeric tokens before parsing and reserializing. Correct the existing validation predicate so valid JSON primitives `false`, `null` and `0` are not shown as invalid.
- `/json-workspace/`: protect the JSON-input `format`, `minify`, `tree`, `query`, `transform` and `diff` operations. Keep the shared pipeline and the existing nine-operation registry; do not fork another parser or pipeline.
- `/json-diff/`: validate both input texts before parsing on the main thread, and retain a second guard inside the background Worker as defense in depth.

The `format` operation in JSON Workspace reuses the existing `formatJson` guard. The guard deliberately runs before parsing so it can inspect the original number spelling.

## Required behavior

1. Refuse numeric tokens that cannot be safely round-tripped by JavaScript `Number`; never return a successful but rounded result.
2. Cover unsafe integer magnitudes, high-precision decimals, exponent notation that changes value, non-finite JSON5 values (`Infinity` / `NaN`), underflow to zero and negative zero.
3. Compare exact decimal spellings by normalized decimal value: harmless spelling normalization such as `1.2300` → `1.23`, `1e-7` → `1e-7`, and safe integer boundaries remain allowed.
4. Ignore digits inside quoted strings, unquoted property identifiers and JSON5 comments.
5. Give the visitor a clear error before any transformed output, report, or copyable result is exposed. Recommend string representation for exact identifiers; for high-precision numeric quantities, use a lossless-decimal workflow rather than silently coercing to binary floating point.
6. Preserve existing route, title/H1/meta/FAQ/example copy, keyword map, canonical, robots/noindex, Sitemap, locale and task-cluster architecture.

## Acceptance matrix

| Area | Fixture / condition | Expected result |
|---|---|---|
| Shared scanner | `9007199254740993`, `-9007199254740992`, `1e20`, oversized hex | Reject before parse/serialize |
| Shared scanner | `0.10000000000000001`, `1.0000000000000001` | Reject when parsed value stringifies to a different decimal value |
| Shared scanner | `1e-400`, `-0`, `-0x0`, `Infinity`, `NaN` | Reject underflow / special values |
| Shared scanner | `1.2300`, `0.1`, `1e-7`, ±`9007199254740991` | Allow equivalent / safe numeric values |
| Shared scanner | Digits in quoted strings, property names and comments | Do not reject |
| JSON Prettify | `false`, `null`, `0` | Valid input; show formatted value, no syntax error |
| JSON Prettify | Unsafe integer or high-precision decimal | Show precision error; do not show rounded output |
| JSON Workspace | Format / Minify / Tree / Query / Transform | Unsafe JSON numeric input returns a step error |
| JSON Workspace | Diff | Unsafe left or right input returns a step error |
| JSON Diff | Small-input and Worker paths | Unsafe input never yields a comparison result |
| Regression | Ordinary JSON, existing options, clipboard/download and mobile | Preserve existing behavior |

## Explicit limits

- This is a fail-closed guard for JSON5 numeric literals entering the named JSON operations. It is not an arbitrary-precision arithmetic engine and does not add support for lossless BigInt/Decimal output.
- Exact identifier-like values should be represented as JSON strings when that matches the data contract. Numeric quantities requiring more precision need a lossless decimal library/workflow; do not change their JSON type merely to silence the guard.
- The Workspace's separate YAML/CSV/XML/TOML/.env parse-source adapters have their own parsing semantics and are not certified by this JSON-input guard. Do not claim every possible cross-format numeric conversion is lossless.
- Schema and type generation infer shape/type rather than re-emitting the numeric sample; they are not included in this numeric-value-preservation promise.
- No source-based claim here establishes a Production incident, real-user impact, search ranking change, traffic lift or revenue impact.

## Release evidence

Completion requires unit and focused Chromium coverage, exact PR-head CI and independent Verify success, a squash merge using the exact expected head SHA, post-merge Main CI/Verify evidence, and updates to the current SEO README/checkpoint and Issue #64. A Preview is not a Production deploy; a green build is not a fresh Production crawl.

No traffic/GSC/GA4/Bing performance/ranking/ad-performance/revenue data is required or accessed for this work. No new URL, public-copy edit, paid dependency, analytics/consent mutation, ad/CMP change, AdSense action, DNS/Cloudflare/Pages/Worker setting or Production deployment is part of this batch.
