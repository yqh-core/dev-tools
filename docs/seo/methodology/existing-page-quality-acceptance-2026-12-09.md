# Existing canonical-page mobile and accessibility acceptance — 2026-12-09

Baseline: Main `b12fea2dd0916070698ac6fe6eed1a8d965e8a61`. The implementation is proposed on branch `seo/page-quality-mobile-a11y-2026-12-09`; exact-head status results are to be read from the active PR/Issue #64.

## Scope correction

The 2026-12-08 P0 browser-test inventory in Issue #64 comment `7522249080` is superseded. PR [#444](https://github.com/yqh-core/dev-tools/pull/444) was merged, and current Main contains and runs browser acceptance for JSON Prettify, Password Generator, UUID Generator and Regex Memo. Do not duplicate those tests.

Also already integrated:
- PR #425: task-cluster related-tool relevance.
- Current Main test `src/seo/page-meta.test.ts`: static-route EN/ZH metadata completeness and uniqueness.
- PR #450: static server-rendered internal-link discovery.

## Source findings and implementation

### Numeronym Generator
Main source showed the primary textarea had no accessible name; the reference and batch tables had no accessible names or scoped column headers; the tables had no locally bounded horizontal-overflow region; the existing E2E suite did not exercise keyboard-only quick examples or 320px/390px table states.

Changes: add localized native input naming through Naive UI `input-props`; add localized table names and `scope="col"`; bound table scrolling locally; test accessible names, column headers, keyboard-only examples and reference/batch states at 390px and 320px.

### Text Statistics
Main source showed the text field used a placeholder without a native label, although shared `CInputText` supports a real `label` prop. The mobile test covered 390px only, and the term table had no accessible name or local overflow boundary.

Changes: add localized native `CInputText.label`; add accessible table name, scoped headers and a local overflow boundary; test keyboard input and 390px/320px long-token/Unicode states.

### ETA Calculator
Existing coverage already includes keyboard scenario controls, 390px/desktop, calculations, weekday scheduling, deadline comparisons and timezone behavior. The remaining combined state was not covered at 320px.

Changes:
- Add one 320px test for observed-pace inputs, weekday work windows, a live deadline result and document-width integrity. Preserve existing 390px, desktop, keyboard, date and DST cases.
- The first exact-head Verify run exposed one real mobile usability issue: at 320px, the additional-pause number input was not visible/editable because its help text shared the form-item content row as a sibling. The field and help text are now grouped in a full-width, min-width-zero vertical container, and the input itself receives full width.
- The browser helper now asserts each target input is visible before filling it, so future mobile failures report the specific field instead of only timing out.

Validation on superseded exact head `35687fd97743308108a91cffb86c15eee4a606c1`: CI #48238778811 SUCCESS; Verify #48238778810 FAILURE with 237/238 Chromium tests passing. The sole failure was the new ETA 320px input visibility case; build/typecheck and screenshot uploads passed. The correction is on the current branch and requires a fresh exact-head CI/Verify cycle.

### Percentage Calculator
Existing coverage includes all seven calculations, input labels, `aria-pressed`, localization, batch/sequential workflows, and 390px/desktop screenshots, but not keyboard Tab/Enter switching and page-width integrity at 320px across all seven modes and expanded panels.

Change: add 320px keyboard mode switching, all-mode document-width checks and expanded batch/sequential checks. Preserve all calculation, locale, screenshot and export tests.

## Boundaries

- Existing canonical URLs only; no new pages or directories.
- No title, H1, meta description, protected body/guide copy, keyword target, canonical, robots, Sitemap, locale URL or indexability changes.
- New locale entries are input/table accessible names only.
- No analytics/consent, production settings, Cloudflare/DNS, AdSense, paid service or spend.
- The Numeronym and Text Statistics Vue updates alter rendered markup for accessibility and local table scroll containment. Mark the PR **release-held**: CI/Verify and Preview cannot authorize Main merge or Production publication.

## Validation plan

All new browser cases are added to existing specs already selected by `.github/workflows/verify.yml`; no new workflow lane is created. Read exact-head CI, Verify and Preview results from the active PR. Main merge and Production publication remain separate gates.
