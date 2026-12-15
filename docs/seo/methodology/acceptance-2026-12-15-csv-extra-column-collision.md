# CSV extra-column collision — acceptance contract — 2026-12-15

**Scope:** existing DigDevBox Main CSV conversion paths in `yqh-core/dev-tools`.
**Base Main:** `2ebf676b9a43985f26c88e9a8da380c9071b8023` (PR #588 TOML integer-fidelity merge).
**Status:** implementation and exact-head validation in progress on `seo/csv-extra-column-collision-2026-12-15`.
**Classification:** P1 existing-route data-integrity / task-trust fix. Not a new landing page, URL or paid feature.

## Reproducible defect

The shared `csvToObjects` projection preserves row cells beyond the source header under generated `__extra_N` object properties. The generated name was not checked against the source header names.

A minimal reproduction:

```csv
name,__extra_1
Ada,keep,overflow
```

The first two cells create `name = "Ada"` and the original source field `__extra_1 = "keep"`. The third cell is then assigned to that same object key by the overflow path, overwriting the source value. JavaScript object assignment silently discards the earlier value. The converter still returns valid-looking JSON and an extra-cell warning, so the user cannot identify the lost value from the output.

The shared utility is used by both the standalone `/csv-to-json/` converter and JSON Workspace's CSV Parse operation. One defect therefore affects both existing task paths.

## Implementation

- Allocate overflow column keys against the complete normalized source-header set.
- Generate stable collision-free names: `__extra_1`, then `__extra_1__2`, `__extra_1__3`, and so on when existing source headers occupy the earlier names.
- Determine the maximum number of surplus cells across the parsed body and add one stable output column per surplus position. Rows without a value for a generated column receive an empty string.
- Append generated columns to the returned headers so the CSV-to-JSON preview and JSON output expose the same complete output shape.
- Keep short-row detection based on the source-header width, not the extended output width. Keep extra-row warnings and 1-based data-row positions.
- Report the actual allocated extra-column names in the visible warning.
- Keep the existing parser, route, converter service and JSON Workspace pipeline shared; no new parser or dependency.

## Acceptance matrix

| Surface | Fixture / condition | Expected result |
|---|---|---|
| Shared CSV utility | ordinary long row `a,b / 1,2,3` | `a`, `b`, `__extra_1` all preserved |
| Shared CSV utility | source headers already contain `__extra_1` | surplus cell gets a distinct key; original header value unchanged |
| Shared CSV utility | source headers contain `__extra_1` and `__extra_1__2` | surplus cell uses `__extra_1__3` |
| Shared CSV utility | rows have different surplus widths | stable extra headers across all rows; missing extra values are empty strings |
| CSV-to-JSON service | collision case | JSON, headers, column count and warning name the same collision-free field |
| CSV-to-JSON browser | collision case | table preview displays source and generated columns; JSON retains all values |
| JSON Workspace | CSV Parse collision case | the shared parse operation retains every original and overflow field |
| Existing behavior | duplicate headers, short rows, headerless mode, quoted commas/newlines, malformed CSV | existing behavior and warnings remain intact |
| Responsive | existing 320px CSV acceptance | no document-level horizontal overflow |

## Release and SEO boundaries

- Existing routes only: `/csv-to-json/` and `/json-workspace/`.
- No new URL, keyword-map entry, guide, title, H1, meta description, FAQ, public copy, canonical, robots, Sitemap, locale, structured-data or internal-link change.
- S1–S12 and S1′ public-copy freeze remain active.
- No analytics, ad/CMP, AdSense, consent, DNS, Cloudflare, Pages, Worker or Production setting change.
- No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data is required or accessed.

## Validation requirements

- Unit coverage for collision-free key allocation, multiple source-header collisions and row-to-row surplus-width differences.
- Service coverage for the exact output fields and user-facing warning.
- Existing Main Chromium CSV-to-JSON spec extended with one browser-level collision scenario; existing JSON Workspace pipeline unit test covers its shared CSV Parse integration.
- Exact-head CI and independent Verify must be terminal SUCCESS, including selected Main Chromium, typecheck/build and artifact integrity. Exact-head CoderKit Preview must succeed.
- Merge only using the validated expected head SHA. Record post-merge Main CI/Verify separately.
- Preview/CI is not Production deployment or fresh Production crawl evidence.

No Production deploy, page-copy change, traffic/analytics query, paid spend or external account/platform mutation is part of this batch.
