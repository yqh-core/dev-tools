# CSV-to-JSON and SQL Formatter — browser acceptance record

Date: 2026-12-09  
Baseline Main: `2204d907b94e6216294b9ea072ebc26480f00c42`  
Routes: `/csv-to-json/`, `/sql-prettify/`  
Status: CORRECTION REQUIRED / initial workflow ownership self-check exposed one outdated action reference count

## Source behavior verified

### CSV-to-JSON

- Optional first-row header mode. When disabled, the first row remains data and fields are named `column_1`, `column_2`, etc.
- Quoted commas, quoted line breaks, doubled quotes, BOM and CRLF are handled by the shared CSV parser.
- Duplicate header names are renamed in order (`a`, `a__2`); none are discarded.
- Short rows receive empty-string cells and a warning; extra cells are retained under `__extra_N` keys with a warning.
- Unterminated quoted fields stop conversion and provide the start line. No partial JSON is rendered.
- The preview is derived from the same parsed headers/rows as JSON. Preview is capped at five rows and eight columns; full JSON remains separately visible.
- Download uses `TextareaCopyable` with `downloadable`, language `json`, and filename base `converted`; expected output filename is `converted.json`.

### SQL Formatter

- Current inputs are formatted by `sql-formatter` using the selected dialect, keyword case and indent style.
- The minifier formats first, then collapses whitespace with a token-aware pass.
- Single/double-quoted strings, backtick identifiers and block comments are preserved as tokens. Line comments are converted to block comments before line whitespace is folded.
- This tool does not claim to validate SQL grammar. Browser tests verify output and preservation behavior, not the validity of arbitrary statements against a database.

## Follow-up CI lint finding — import member order

The first lint correction removed the three double-quoted string violations. The next exact-head Lint then found two remaining errors: the `Page` type member was still sorted after lowercase value imports in both new specs. The case-sensitive rule expects uppercase `Page` before `expect` and `test`.

Both spec imports now use `import { type Page, expect, test } from '@playwright/test';`. This is a style-only change.

## First corrected-head CI lint finding

After the action-reference count was updated, the ownership self-check passed. CI Lint then reported four formatting errors in the new SQL E2E spec:
- Import member ordering for `Page`.
- Three double-quoted string literals, contrary to the repository's single-quote rule.

The SQL test file now follows the required import ordering and quote style. No product source/runtime changes are needed. Fresh exact-head CI and Verify must pass before merge.

## First browser validation — locator mismatches

On corrected head `aa7e166294d52a522815fd712963ef4ff9e8536e`, exact-head CI succeeded, but Verify reported four failures confined to the new tests:
- Two CSV preview cases timed out on `getByText('Data preview', { exact: true })`. In the real template the heading contains a nested span for row/column counts, so exact matching the standalone text cannot match the parent element. The locator now uses a regex for the heading text.
- Two SQL selector cases timed out because the document-level `.c-select` collection includes the site's locale selector before the three SQL Formatter controls. The helper now finds the control by its visible `Dialect` / `Keyword case` label, then selects the nested option. The component template confirms the options are descendants of the labeled wrapper.
- No CSV conversion or SQL minification output assertion failure was reported. Product runtime remains unchanged.

## First exact-head validation and correction

Initial PR head `8291fa380bb5d67ced404e7494c8d166c2343736`:
- CI and Verify path classification reached the shared workflow ownership self-check.
- The only reported classifier failure was the exact reference count for `actions/upload-artifact@v7.0.0`: the workflow now contains 24 references after adding the combined screenshot artifact, while `scripts/workflow-action-runtime.node-check.mjs` still expected 23.
- The corrective change updates the expected count to 24 only. The approved action version remains `v7.0.0`; no lane, job, permission or required gate is removed.
- Fresh exact-head CI and Verify must complete after this correction. Any initial-head results are historical and do not validate the corrected commit.

## Second browser validation — stale page-global selector assertion

On the corrected PR head `ca222439406e481b708055bcb0e2b3d42a2b645f`, exact-head CI [#48292806222](https://github.com/yqh-core/dev-tools/actions/runs/48292806222) succeeded. Verify [#48292806201](https://github.com/yqh-core/dev-tools/actions/runs/48292806201) completed build/typecheck and SEO prechecks, then ran the selected Chromium suite with **299 passed / 1 failed**.

The only remaining failure was the SQL dialect scenario's final assertion using the page-global `.c-select` first element. That element is the site's locale selector (displaying `English`), not the SQL Formatter's Dialect control. The preceding `chooseSqlOption(page, 'Dialect', 'MySQL')` helper had already located the labelled Dialect component, selected MySQL within its own dropdown, and asserted the nested value. The final page-global assertion was therefore stale and redundant, not evidence of a converter/runtime defect.

Correction: remove that global `.nth(0)` assertion. Keep the helper's label-scoped selected-value assertion and the formatted/minified output assertions. No application source or production output is changed. Fresh exact-head CI and Verify are required.

## Browser acceptance

| Page | Workflow | Assertion |
|---|---|---|
| CSV-to-JSON | Header mode | Object keys follow first row; preview and output agree |
| CSV-to-JSON | Headerless | First row remains data with `column_N` keys |
| CSV-to-JSON | Duplicate / uneven rows | Duplicate headers renamed; extra values retained; short rows filled; all warnings shown |
| CSV-to-JSON | Malformed CSV | Line-specific parse error; no JSON output or download control |
| CSV-to-JSON | Download | JSON download is named `converted.json` |
| CSV-to-JSON | Mobile | Preview/output fit 320px viewport without document overflow; screenshot captured |
| SQL Formatter | Basic output | Formatted and minified versions exist for the same default query |
| SQL Formatter | Keyword case | Accessible selector changes output to lowercase |
| SQL Formatter | Dialect | MySQL can be selected and remains formatted |
| SQL Formatter | Quoted string | Repeated whitespace and `--` inside a string remain literal |
| SQL Formatter | Line comment | Comment becomes a block comment and following SQL remains present |
| SQL Formatter | Mobile | Both outputs remain usable at 320px; screenshot captured |

## Workflow integration

- Register both specs once in the current Main Chromium Verify invocation.
- Add both paths to the exact Main/API Studio ownership guard.
- Reuse the current Main build and Chromium suite; add only one combined responsive screenshot artifact upload.
- Do not add a new CI job/workflow or launch another independent Playwright suite.
- Exact-head CI and Verify are required before merge. Post-merge Main CI and Verify remain required.

## Scope and limits

Test, existing Verify selection, ownership guard, screenshot artifact and SEO engineering documentation only. No runtime component, public copy, title/H1/meta description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production configuration change. No production deployment, AdSense action, paid service or spend is included.
