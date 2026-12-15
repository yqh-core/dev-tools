# Acceptance — YAML integer preservation for JSON output (2026-12-15)

## Objective

Prevent the existing YAML-to-JSON workflows from silently changing integer identifiers or counters outside JavaScript's safe-integer range, and prevent YAML non-finite numeric values from being serialized as JSON `null`.

## Source-confirmed behavior

The YAML parser is used by the existing `/yaml-to-json-converter/` page and the JSON Workspace's YAML parse step. Its default JavaScript-number conversion can no longer represent every integer exactly. A YAML integer such as `9007199254740993` can be rounded before `JSON.stringify` sees it.

JSON serialization also converts JavaScript `Infinity`, `-Infinity` and `NaN` values to `null`. Returning that JSON output would silently change the source value.

The standalone YAML-to-JSON transformer also used a truthiness check before JSON serialization, so top-level YAML scalars `0` and `false` could produce an empty output even though they are valid values.

## Implementation

- Add one shared YAML-to-JSON value parser using the existing `yaml` dependency's `intAsBigInt` option.
- Convert integer values back to JavaScript `Number` only when they fall inside the inclusive `Number.MIN_SAFE_INTEGER` … `Number.MAX_SAFE_INTEGER` range.
- Reject larger/smaller integer values with an actionable error recommending a quoted YAML string when exact identifier digits must be preserved.
- Reject non-finite YAML numeric values before JSON serialization.
- Use the shared parser in both the standalone YAML-to-JSON tool and the JSON Workspace's YAML Parse operation.
- Keep the standalone transform's falsey-value check explicit for `null` / `undefined`, allowing valid `0` and `false` output.
- Preserve merge-key behavior and quoted large integers.

## Acceptance matrix

| Input / workflow | Expected result |
|---|---|
| `9007199254740991` / `-9007199254740991` | Preserve as exact JSON numbers |
| `9007199254740992`, `9007199254740993`, `-9007199254740992`, large int64 values | Refuse before JSON serialization |
| Quoted `"9007199254740993"` | Preserve exact digits as a JSON string |
| YAML anchors and merge keys containing unsafe integers | Resolve merge semantics, then reject the unsafe integer |
| `.inf`, `-.inf`, `.nan` | Refuse instead of writing JSON `null` |
| Top-level YAML `0` and `false` on the standalone converter | Show valid JSON `0` and `false` |
| JSON Workspace YAML file import with an unsafe integer | Keep the Parse step error visible; do not expose rounded JSON output |
| Ordinary YAML objects, arrays, strings, safe numbers and existing merge-key examples | Preserve existing behavior |

## Explicit limits

- This change protects YAML integers parsed through the existing YAML parser. It does **not** promise arbitrary-precision decimal arithmetic or exact preservation of every fractional decimal token's original spelling.
- CSV values remain strings in the current CSV parser; no numeric coercion is added.
- XML conversion currently produces text values for ordinary element content; no change is made to XML data typing.
- TOML parsing and its integer representation are not changed by this batch. Do not generalize this acceptance to every cross-format adapter.
- Quoting a large identifier is appropriate only when the data contract treats it as a string. Do not advise changing a true numeric quantity's type solely to avoid a parser error without considering its schema.
- This is a product-correctness fix on existing routes, not evidence of a Production incident, search ranking change, traffic lift or revenue impact.

## SEO and release scope

Existing canonical routes only: `/yaml-to-json-converter/` and `/json-workspace/`.

No new URL, tool route, guide, keyword-map entry, title/H1/meta/FAQ/public-copy edit, canonical, robots, Sitemap, locale URL, structured-data, or internal-link registry change. S1–S12 and S1′ public-copy freeze remain active.

## Validation requirements

- Utility tests cover safe boundaries, unsafe positive/negative integer magnitudes, quoted large integers, merge keys and non-finite YAML numbers.
- Pipeline tests cover the JSON Workspace YAML Parse operation, safe boundary output and non-finite rejection.
- Chromium tests cover the standalone YAML-to-JSON UI and JSON Workspace YAML file-import path.
- Exact PR-head CI, independent Verify and exact-head Preview must reach terminal success before merge.
- Record post-merge Main CI/Verify separately. Preview/CI are not Production deployment or fresh Production crawl evidence.
- No traffic, GSC, GA4, Bing performance, rankings, ad-performance or revenue data is required or accessed.
- No AdSense review, ad placement, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting change is part of this batch.
