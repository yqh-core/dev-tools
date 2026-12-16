# Acceptance — JSON to GET parameters numeric precision (2026-12-16)

## Objective

Prevent the existing JSON → GET parameters converter from silently changing numeric tokens before it creates a query string.

## Source-confirmed defect

The existing `/json-to-get-params/` route parsed JSON and flattened the resulting JavaScript values into strings. JavaScript `JSON.parse` materializes JSON numbers as IEEE-754 `Number`; an unsafe integer such as `9007199254740993` can therefore become `9007199254740992` before query-string encoding. High-precision decimal tokens can also change during parse/stringify.

The repository already has a shared `jsonNumberPrecisionError` scanner in `src/utils/json-number-precision.ts`, used by the existing JSON-to-YAML/CSV/XML and TOML conversion paths. Reuse that source of truth rather than introducing a parallel numeric scanner.

## Implementation contract

- Preserve the existing JSON syntax validation and error message.
- After syntax validation, check the original input string with `jsonNumberPrecisionError(raw)` before using parsed values to flatten or generate output.
- On unsafe numeric tokens, show the shared, actionable precision message and return no query string.
- Do not stringify or emit any parsed result after a precision error.
- Preserve quoted large identifiers as text.
- Preserve both positive and negative `Number.MAX_SAFE_INTEGER` boundaries.
- Preserve ordinary safe-number conversion, nested paths, arrays and percent-encoding.
- Keep GET params → JSON unchanged; query-string values remain strings.
- Keep invalid JSON such as an unquoted `Infinity` token classified as a JSON syntax error, not a precision warning.

## Acceptance matrix

| Input | Expected result |
|---|---|
| `{"account_id":9007199254740993}` | Reject with numeric precision guidance; no partial query output |
| `{"ratio":0.10000000000000001}` | Reject precision-changing decimal; no output |
| `{"account_id":"9007199254740993"}` | Preserve the quoted identifier exactly as query text |
| `9007199254740991` and `-9007199254740991` | Preserve both safe-integer boundaries |
| Nested objects / arrays with safe values | Keep existing bracket-path and percent-encoding behavior |
| Invalid JSON or unquoted `Infinity` | Keep existing JSON parse feedback |
| GET params → JSON | Unchanged string-value behavior |

## Scope and SEO boundaries

Existing route only: `/json-to-get-params/`. This is a task-integrity improvement to a page already in the canonical tool inventory. No new route, guide, keyword record, title/H1/description/body-copy change, canonical, robots, Sitemap, locale URL, structured data, internal-link graph, analytics, advertising, consent/CMP, AdSense, DNS, Cloudflare, Pages, Worker or Production setting change. S1–S12 and S1′ editorial freezes remain active.

The work aligns the existing page's behavior with reliable task completion. It does not claim improved Google rankings, indexation, traffic or revenue. No GSC, GA4 event, Bing performance, ranking or revenue data is needed or accessed.

## Validation

- Extend the existing Main Chromium spec at `src/tools/json-to-get-params/json-to-get-params.e2e.spec.ts`; do not add a parallel workflow lane.
- Verify rejection/no partial output for an unsafe integer and precision-changing decimal.
- Verify quoted identifiers, positive/negative safe-integer limits, invalid JSON behavior and the unchanged reverse direction.
- Retain the existing 320px bidirectional workflow screenshot and no-horizontal-overflow assertion.
- Exact-head CI, independent Verify and relevant CoderKit Preview must reach terminal success before merge.
- Record post-merge Main validation separately; Preview and CI do not establish Production deployment or a fresh Production crawl.
