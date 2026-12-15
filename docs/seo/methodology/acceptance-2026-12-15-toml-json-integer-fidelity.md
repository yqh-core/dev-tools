# Acceptance — TOML to JSON integer fidelity (2026-12-15)

## Objective

Make the existing TOML-to-JSON conversion paths preserve valid TOML integers exactly, prevent signed-64-bit overflow from being silently narrowed, and report TOML values that JSON cannot represent.

## Affected existing surfaces

- Standalone \`/toml-to-json/\` converter.
- JSON Workspace \`Parse to JSON\` step with \`Source = TOML\`.

These paths currently use the same TOML parser but relied on \`JSON.stringify\` to serialize its result. The parser returns BigInt for TOML integer magnitudes outside JavaScript's safe-number range; JSON.stringify throws on BigInt, while the UI transform suppresses the exception to an empty output. JSON Workspace also returned the stringify failure only as a generic step exception. TOML also permits \`inf\`, \`-inf\` and \`nan\`, which JSON cannot represent as numeric values and which JSON.stringify silently changes to \`null\`.

The locked parser's BigInt wrapper uses a signed 64-bit narrowing operation. This batch validates integer tokens before parsing so out-of-range source literals cannot wrap into a different value.

## Implementation

- Add a shared TOML integer-range scanner that skips basic/literal strings, multiline strings, comments, table headers and non-integer numeric forms.
- Enforce TOML's inclusive signed 64-bit integer range: \`-9223372036854775808\` through \`9223372036854775807\`, including decimal, hexadecimal, octal and binary integer literals.
- Add one shared TOML-to-JSON serializer. It emits parser BigInt values as exact raw JSON number tokens without converting through JavaScript Number or quoting the value.
- Preserve negative zero as JSON \`-0\` and TOML date/time values as ISO strings.
- Reject TOML \`inf\`, \`-inf\` and \`nan\` with actionable conversion feedback; they must not silently become JSON \`null\`.
- Reuse the shared service in both the standalone page and JSON Workspace TOML Parse. No new dependency.

## Acceptance matrix

| Input / surface | Expected result |
|---|---|
| Signed 64-bit maximum \`9223372036854775807\` | Exact raw JSON number token |
| Signed 64-bit minimum \`-9223372036854775808\` | Exact raw JSON number token |
| Integers above/below the TOML signed 64-bit range | Refuse before parser narrowing/wraparound |
| Valid large integers in arrays and inline tables | Preserve every digit as a JSON number token |
| Large integers inside quoted TOML strings or comments | Leave as strings/comments; no false-positive range error |
| TOML numeric-looking bare keys and table headers | Do not treat keys as integer values |
| Decimal floats and date/time values | Preserve existing semantics; date/time becomes ISO JSON string |
| Negative zero | Emit JSON \`-0\` so the sign is not lost |
| TOML \`inf\`, \`-inf\`, \`nan\` | Refuse rather than serialize as JSON \`null\` |
| Invalid TOML syntax | Keep existing TOML syntax feedback |
| JSON Workspace TOML Parse | Use the same exact serializer and preserve step error isolation |

## Explicit limits

- JSON numeric syntax permits arbitrary-length decimal tokens, and this converter preserves TOML integer digits lexically. Consumers using JavaScript's ordinary JSON.parse may still round values beyond Number.MAX_SAFE_INTEGER; consumers requiring exact arithmetic should use a lossless JSON-number parser or retain the integer as a string in their data contract.
- TOML itself constrains integer values to signed 64-bit range. This change rejects out-of-range literals; it does not extend TOML's number model.
- TOML non-finite values are valid TOML but not valid JSON numbers; they are intentionally rejected for JSON output.
- This work does not change JSON→TOML, YAML, CSV or XML conversion semantics.

## SEO and release boundaries

Existing routes and JSON Workspace only. No new URL, tool route, guide, keyword-map entry, title/H1/meta/FAQ/public-copy edit, canonical, robots, Sitemap, locale URL, structured data or internal-link registry change. S1–S12 and S1′ public-copy freeze remain active.

## Validation requirements

- Utility tests cover signed 64-bit decimal/base-prefixed boundaries, strings/comments/keys/table headers, floats and date/time false-positive controls.
- Serializer tests cover raw BigInt number tokens, arrays/objects, negative zero, ISO dates and non-finite rejection.
- Service tests cover standalone parsing, range rejection and exact output.
- JSON Workspace pipeline tests cover TOML success, out-of-range rejection and non-finite rejection.
- Chromium tests cover standalone UI feedback/recovery and JSON Workspace TOML Parse.
- Exact-head CI, independent Verify, exact-head Cloudflare Pages CoderKit and API Studio previews must reach terminal success before merge.
- Record post-merge Main CI/Verify separately. Preview/CI are not Production deployment or fresh Production crawl evidence.
- No traffic, GSC, GA4, Bing performance, rankings, ad-performance or revenue data is required or accessed.
- No AdSense review, ad placement, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting change is part of this batch.
