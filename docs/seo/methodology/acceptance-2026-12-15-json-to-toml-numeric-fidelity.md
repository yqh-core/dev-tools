# Acceptance — JSON to TOML numeric fidelity (2026-12-15)

## Objective

Prevent the existing JSON to TOML converter from silently changing JSON5 numeric values when the parser materializes them as JavaScript IEEE-754 numbers.

## Source-confirmed behavior

The current converter parses JSON5 and immediately passes the resulting object to the TOML stringifier. The repository already has a JSON5-aware lexical guard for unsafe integers, high-precision decimals, underflow, negative zero and non-finite values, but that guard was not applied to the standalone JSON-to-TOML route.

The dependency is locked to `iarna-toml-esm@3.0.5`. Its upstream TOML 1.0 implementation supports `inf`, `-inf` and `nan`; rejecting all JSON5 non-finite values would incorrectly narrow existing TOML output capability. The scanner therefore allows TOML-supported non-finite values and signed negative zero only when the caller explicitly opts in, while keeping the default strict behavior for JSON output workflows.

References:
- [iarna-toml upstream changelog](https://github.com/iarna/iarna-toml/blob/latest/CHANGELOG.md) — documents TOML `nan`, `inf`, `-inf` handling.
- [iarna-toml-esm package](https://www.jsdelivr.com/package/npm/iarna-toml-esm) — identifies the installed ESM package as a port of iarna-toml v3.0.0.

## Implementation

- Extend the shared JSON5 numeric scanner with an opt-in `allowNonFinite` option. The default remains `false`, so JSON-facing workflows continue rejecting JSON5 Infinity / NaN.
- Apply the scanner before JSON5 parsing in the existing JSON-to-TOML converter.
- Permit JSON5 Infinity, -Infinity and NaN for this path because the target TOML stringifier represents them as TOML `inf`, `-inf` and `nan`.
- Expose a specific precision error in the existing input validation feedback and keep conversion output empty for rejected input.
- Preserve the current route, title, public copy and conversion format.

## Acceptance matrix

| Input | Expected result |
|---|---|
| Safe integer values including the positive/negative JavaScript safe-integer boundary | Convert without changing the integer value |
| Integer magnitude outside the safe JavaScript Number range | Reject before conversion with an exact-value warning |
| Decimal literal whose value changes through Number parsing, such as `0.10000000000000001` | Reject before conversion |
| Underflow (for example `-1e-400`) | Reject because the value collapses to zero before serialization |
| Negative zero (`-0`, `-0.0`) | Preserve as TOML `-0.0` |
| JSON5 `Infinity`, `-Infinity`, `NaN` | Preserve as TOML `inf`, `-inf`, `nan` |
| Quoted large identifier | Preserve as a TOML string |
| Digits inside JSON5 strings, comments and property names | Do not trigger the numeric guard |
| Invalid JSON5 syntax | Keep the existing generic invalid-JSON feedback |
| Normal nested JSON5 object and 320px layout | Preserve existing output and responsive behavior |

## Explicit limits

- This is a guard against values that JavaScript Number would change before TOML serialization; it is not arbitrary-precision decimal arithmetic.
- A large integer that must remain numeric cannot be passed through this JSON5 / JavaScript Number workflow losslessly. Do not silently round it. A quoted value preserves it as a TOML string only when the data schema defines it as a string.
- The converter continues to accept JSON5 syntax. This change does not redefine the whole JSON5 data model or TOML's supported types.
- The implementation does not change JSON Workspace, YAML, CSV or XML conversion semantics.

## SEO and release boundaries

Existing canonical route only: `/json-to-toml/`.

No new URL, title/H1/meta/FAQ/public-copy edit, keyword-map or cluster entry, guide, canonical, robots, Sitemap, locale URL, structured-data or internal-link registry change. S1–S12 and S1′ remain frozen.

## Validation requirements

- Unit tests cover safe values, unsafe positive/negative integers, precision-changing decimals, underflow, default rejection of negative zero in JSON, explicit TOML negative-zero preservation, quoted large identifiers and TOML non-finite values.
- The shared scanner retains default strict behavior for JSON workflows.
- Chromium acceptance covers user-visible precision feedback, correction to a quoted identifier, TOML non-finite outputs and 320px layout.
- Exact PR-head CI, independent Verify and exact-head Pages Preview must all be terminal successes before merge.
- Record post-merge Main CI/Verify separately. Preview/CI are not Production deployment or fresh Production crawl evidence.
- No traffic, GSC, GA4, Bing performance, rankings, ad-performance or revenue data is required or accessed.
- No AdSense review, ad placement, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting change is part of this batch.
