# Acceptance — YAML to TOML integer fidelity (2026-12-16)

## Objective

Prevent the existing YAML-to-TOML converter from silently rounding integer values that are valid TOML integers but exceed JavaScript's safe-integer range. Reject values outside TOML's signed 64-bit integer range before serialization.

## Source-backed defect

The existing converter parsed YAML with the default JavaScript Number representation before calling the TOML serializer. JavaScript Number cannot represent every integer above 2^53 - 1, so YAML values such as `9007199254740993` can be rounded before the converter writes TOML. This is a silent data-integrity defect on an existing public tool route.

The repository pins `yaml@2.2.1` and `iarna-toml-esm@3.0.5`. The YAML parser supports `intAsBigInt`, which retains integer values as BigInt. The TOML implementation supports BigInt while constraining integers to the signed 64-bit TOML range.

## Implementation contract

- Parse YAML integers with `intAsBigInt: true`; do not narrow through JavaScript Number.
- Recursively validate every BigInt value against the inclusive TOML range `-9223372036854775808` … `9223372036854775807`, including nested mappings and sequences.
- Pass valid BigInt values directly to the existing TOML stringifier so every decimal digit is retained.
- Reject out-of-range values with a specific validation message and no partial/rounded output.
- Preserve existing top-level mapping, null, syntax-error, date, float, Unicode, arrays, arrays-of-tables and multiline-string behavior.
- Quoted large identifiers remain strings. Do not recommend quoting numeric quantities unless their data contract actually treats them as text.

## Acceptance matrix

| Input | Expected result |
|---|---|
| `9007199254740993` | Exact TOML integer, not rounded to `9007199254740992` |
| `9223372036854775807` | Exact maximum signed 64-bit TOML integer |
| `-9223372036854775808` | Exact minimum signed 64-bit TOML integer |
| Large integers in nested mappings and arrays | Preserve exact digits recursively |
| `9223372036854775808` or `-9223372036854775809` | Refuse before TOML serialization |
| Quoted `"9223372036854775808"` | Preserve as a string |
| Invalid YAML, root scalar/sequence, or null | Keep the existing format-specific validation behavior |

## Scope and SEO boundaries

Existing route only: `/yaml-to-toml/`. No new URL, guide, keyword-map record, title/H1/meta/body-copy edit, canonical, robots, Sitemap, locale URL, structured-data, or internal-link registry change. S1–S12 and S1′ editorial freezes remain active.

The work improves the correctness of an existing user task and aligns with Google's people-first helpful-content principle; it does not claim ranking, indexing, traffic or revenue impact. No traffic, Search Console, analytics, ranking, ad-performance or revenue data is required or accessed.

No new dependency, paid service, ad placement, consent/CMP, AdSense, DNS, Cloudflare, Pages, Worker or Production setting change.

## Validation requirements

- Service tests cover signed 64-bit boundaries, values beyond those boundaries, nested arrays, and quoted large identifiers.
- Chromium tests verify exact output and an actionable rejection with no partial output.
- The serializer may use legal underscores between digits for readability; test normalization removes only digit separators and preserves meaningful underscores in TOML keys.
- The existing Main Verify command already selects `src/tools/yaml-to-toml/yaml-to-toml.e2e.spec.ts`; keep the existing workflow lane and ownership inventory rather than creating a parallel workflow.
- Exact-head CI, independent Verify, and relevant CoderKit Preview must reach terminal success before merge.
- Record post-merge Main validation separately. Preview/CI are not Production deployment or fresh Production crawl evidence.
