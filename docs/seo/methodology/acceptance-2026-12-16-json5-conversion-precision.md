# JSON5 converter numeric-fidelity guard — 2026-12-16

**Status:** implementation candidate on `seo/json5-conversion-number-guard-2026-12-16`; exact-head CI, independent Verify and Preview pending.  
**Main base:** `b74a09c001d73235f09fb609592235768d1d7e43`.  
**Scope:** existing JSON-to-YAML, JSON-to-CSV and JSON-to-XML routes only.

## Source-backed defect

These three standalone adapters accept JSON5 input and parse numeric tokens through JavaScript `Number` before serializing to a target format. Without the shared numeric-token guard, a large integer such as `9007199254740993` can become `9007199254740992`, and a high-precision decimal such as `0.10000000000000001` can become `0.1`. The shared helper `src/utils/json-number-precision.ts` already detects these unsafe tokens and is used by JSON-to-TOML and JSON Workspace transformations.

The defect is about silent data corruption in three existing converters, not about route count, keyword demand or new SEO pages.

## Implementation boundary

- Reuse `jsonNumberPrecisionError` before JSON5 parsing / target-format conversion in each existing route.
- Show the shared precision warning and withhold output when a numeric token cannot round-trip through JavaScript Number.
- Preserve JSON5 syntax support, including unquoted keys and trailing commas.
- Preserve existing syntax-error feedback and target-specific validation precedence: CSV object-array shape diagnostics remain intact; XML root/item-name validation and reserved-name behavior remain intact; YAML syntax feedback remains intact.
- Keep exact identifiers as strings when they must be preserved; do not silently claim arbitrary-precision numeric output.
- Do not relax the shared scanner or add a new dependency.

## Acceptance evidence

Existing Main Chromium specs are extended in place:
- `src/tools/json-to-yaml-converter/json-to-yaml.e2e.spec.ts`
- `src/tools/json-to-csv/json-to-csv.e2e.spec.ts`
- `src/tools/json-to-xml/json-to-xml.e2e.spec.ts`

Each route must reject an unsafe integer and precision-changing decimal, show the precision-specific feedback, leave the output empty, then accept the same identifier when quoted and serialize the exact string. The shared scanner's current unit tests already cover unsafe integers, high-precision decimals, safe boundaries, JSON5 forms, strings, property names and comments.

These three E2E files are already selected by the Main Verify Chromium cohort. The implementation must pass exact-head CI and independent Verify, including the selected browser tests and responsive screenshot artifact checks; only the exact-head Preview may be used as Preview evidence. No manual workflow dispatch.

## SEO / release limits

- Existing canonical routes only. No new URLs, route metadata, page title/H1/description/FAQ/body copy, keyword map, guide, canonical, robots, Sitemap, locale or internal-link changes.
- No Production deployment, Cloudflare/Pages/Worker/DNS/cache change, analytics/consent, AdSense/CMP action, paid spend or external-service dependency.
- No traffic, Search Console, ranking, ad-performance or revenue data is needed to establish this correctness defect.
- Production asset incident Issue #590 remains a separate open gate; this candidate does not fix or close it.
