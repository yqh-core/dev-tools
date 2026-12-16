# JSON5 converter numeric-fidelity guard — 2026-12-16

**Status:** implementation candidate on `seo/json5-conversion-number-guard-2026-12-16`; first exact-head CI passed, while Verify exposed a missing output-suppression guard in all three converters. The guard has been added to each transformer; fresh exact-head validation is required.  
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


## First exact-head failure and correction — 2026-12-16

Independent Verify [#49719127859](https://github.com/yqh-core/dev-tools/actions/runs/49719127859) completed with **571 passed / 3 failed** in the Main Chromium cohort. The three failures were the newly added precision-fidelity journeys for JSON→CSV, JSON→XML and JSON→YAML. In every case the precision-specific validation feedback appeared, but the output assertion found non-empty content.

Root cause: the three pages had added the shared scanner only to `input-validation-rules`. The shared `format-transformer` component evaluates the separate transformer callback as well; showing a validation error does not automatically prevent that callback from producing output. Therefore validation alone was insufficient to meet the fail-closed data-integrity contract.

Correction: each of the three transformer functions now calls `jsonNumberPrecisionError(value)` before JSON5 parsing and returns an empty string for unsafe input. The existing validation rule still supplies the user-facing explanation. This keeps the behavior fail-closed at both the UI validation layer and the actual transformation boundary. The tests continue to require both visible precision feedback and empty output; no assertion is weakened.

The same Verify run's example audit, SEO crawl-gate self-test, production-mode type/build, and all responsive screenshot upload/artifact jobs completed successfully. The overall Verify remains **FAILURE** because of the three converter output-suppression failures; API Studio validation was skipped by the changed-path classifier.

The branch is synchronized with documentation-only Main commit `c1ed7549e50ba1cabd9e08e411015c7972f297e9` as the second parent of the corrective merge commit. Current-head CI, Verify and exact-head Preview must all be rerun. No prior-head result is reused.


## Lint follow-up — 2026-12-16

The first corrected-head CI [#49726563005](https://github.com/yqh-core/dev-tools/actions/runs/49726563005) found one blocking lint error in the expanded JSON→YAML transformer: `antfu/top-level-function` requires a top-level function with a block body to use a `function` declaration. The original one-expression arrow function had not triggered the rule; expanding it into a block exposed the rule. The implementation has been converted to a named function declaration without changing behavior. The other lint output consisted of existing warnings and was not changed or mass-fixed. Fresh exact-head CI/Verify/Preview validation is required.
