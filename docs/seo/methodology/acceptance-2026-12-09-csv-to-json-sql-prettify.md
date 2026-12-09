# CSV-to-JSON and SQL Formatter — browser acceptance record

Date: 2026-12-09  
Baseline Main: `2204d907b94e6216294b9ea072ebc26480f00c42`  
Routes: `/csv-to-json/`, `/sql-prettify/`  
Status: IN PROGRESS / test-only batch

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
