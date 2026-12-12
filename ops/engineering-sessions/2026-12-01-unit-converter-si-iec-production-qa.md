# 2026-12-01 UX QA — Unit Converter SI / IEC storage task

## Run identity and baseline

- Automation: Weekday Product UX QA `6b07931b2678819186ee54e818945c69`.
- At inspection, `last_run.id=60f06897-6cdc-832c-b16b-448ad7e1673f`, recorded `in_progress`; surfaced `latest_result.run_id=81ac3d01-4118-8328-a735-03bab4bd105d`. IDs did not match, and the surfaced result was the previous Collection-readiness QA. It was not attributed to this run.
- Current Main at inspection: `a1c25fb1c323da6ee11f15857c09be83c61ba854`. Its parent is `2853fadc4793f49cdac4f3ff2c3cdffceb45ddad`; the intervening Main commit is a documentation/handoff reconciliation, not a Unit Converter source change.
- Active product WIP: [PR #388](https://github.com/yqh-core/dev-tools/pull/388), exact observed head `536e706b64cee2e152ca49a0cbe386fc6b744537`, base snapshot `2853fadc...`. PR is open, non-draft and GitHub reports mergeable. No merge or release was performed.
- Production route: https://www.digdevbox.com/unit-converter/
- Production guide: https://www.digdevbox.com/guides/unit-converter/
- PR Preview: https://70c1e2c7.coderkit.pages.dev/unit-converter/ (Cloudflare Pages check `142840255953`, SUCCESS). The API Studio preview `142840918955` also passed but is not part of this task.

## Selected user task

Convert the same data-storage quantity using both decimal SI and binary IEC units, and understand why the results differ.

### Exact fixtures

1. English: Category `Data storage`; Value `1`; source `MB — megabyte (SI decimal)`; expected base-unit result `1,000,000 B`.
2. English: same category/value; source `MiB — mebibyte (IEC binary)`; expected `1,048,576 B`.
3. Chinese: category `数据存储`; Value `1`; source `MiB — 兆二进制字节（IEC）`; expected `1,048,576 B`.
4. Service reference factors: `1 GB = 1,000,000,000 B`; `1 GiB = 1,073,741,824 B`; `1 B = 8 bit`.

### Production observation — reproducible content defect

The public Production page and its guide still describe eleven categories. Both show the note “Data storage uses powers of 1024 (KB = 1024 bytes)” while the FAQ says “kB is decimal (1 kB = 1000 B); KiB is binary (1 KiB = 1024 B)”. This is an internally contradictory user-facing definition. The current Main service also uses 1024-based factors under `KB`, `MB`, `GB` and does not expose distinct IEC `KiB` / `MiB` / `GiB` symbols. The component exposes raw English labels rather than the EN/ZH category and unit names.

- **OBSERVED:** Production page text and guide text at the URLs above.
- **SOURCE-VERIFIED:** Main files `src/tools/unit-converter/unit-converter.service.ts`, `src/tools/unit-converter/unit-converter.vue`, `src/tools/guides.en.ts`.
- **INFERENCE:** Users can reasonably interpret MB and MiB as interchangeable, and the contradictory note/FAQ can produce a wrong mental model even before the numeric result is checked.
- **UNKNOWN:** I could not interact with the Production form or inspect its live Network panel in this run. The page reader exposed rendered text only; direct browser/network access was unavailable. No Production conversion result is claimed.

PR #388 directly addresses this baseline: fourteen localized categories and unit names; distinct SI decimal and IEC binary factors; byte/bit relationship; Mass vs Force; affine temperature; bilingual instructions and responsive acceptance. No duplicate issue or second product PR was opened.

## Exact-head automated evidence (Preview/build validation, not Production)

- CI run [#46701759139](https://github.com/yqh-core/dev-tools/actions/runs/46701759139): SUCCESS. GitHub-hosted runner `2.338.2`; Node `22.16.0`; pnpm `9.11.0`. Lint completed with 0 errors and 837 warnings; Relay/DO lint and bundle passed; unit suite passed **1,598 tests across 141 files**, including **12 Unit Converter service tests**. Typecheck passed. The manual-only Main build step was skipped in CI because Verify owns the Cloudflare-compatible Main build.
- Verify run [#46701759067](https://github.com/yqh-core/dev-tools/actions/runs/46701759067): SUCCESS; build/SEO gate and Chromium setup passed. Main Chromium suite: **195 passed** in 5.5 minutes. Independent API Studio suite: **40 passed** in 52.4 seconds. API Studio output-contract check: **58 passed**.
- The Unit Converter E2E cases are:
  - `English Unit Converter distinguishes SI decimal and IEC binary storage units`
  - `Chinese Unit Converter localizes category/unit names and keeps symbols intact`
- The E2E spec asserts the MB and MiB base-byte results, distinct Mass/Force selections, visible labelled controls, no document horizontal overflow at 320 / 360 / 390 / 1440, a focusable inner result-table scroll region with an explicit hint at 320 / 360, a fitted table at 390 / 1440, and zero calls to `/api/apiproxy` during conversion.
- Unit service tests cover SI decimal factors, IEC binary factors, MB/MiB difference and round-trip precision, non-finite input, all fourteen categories, Chinese customary units, Mass/Force separation and affine temperature.
- Exact-head Cloudflare Pages checks: CoderKit `142840255953` SUCCESS, Preview `70c1e2c7.coderkit.pages.dev`; API Studio `142840918955` SUCCESS, Preview `fe661aa7.apistudio-7a6.pages.dev`.
- No Actions were manually dispatched and no workflow was rerun for this QA.

### Screenshot review

Artifact [#15515399461](https://github.com/yqh-core/dev-tools/actions/runs/46701759067/artifacts/15515399461) contains eight EN/ZH screenshots at 320, 360, 390 and 1440 CSS pixels. I inspected EN 320 / 390 / 1440 and ZH 390.

- At 320 / 360, the result table is intentionally scrollable inside its named, focusable region; the hint explains why numeric values are not shortened. The page itself has no horizontal overflow according to the exact-head E2E assertions.
- At 390 / 1440, the table fits the available work surface.
- The screenshots are captured after the E2E switches the category to Force, so they are responsive geometry evidence, not visual evidence of the MB/MiB values. Those values are covered by assertions.
- The 390px screenshot shows the consent panel occupying part of the first viewport. The inspected screenshot did not show it covering the converter inputs; this run did not re-audit consent behavior.

## Competitor and standards comparison — reviewed 2026-12-01

- **Direct reference — OpenUnitConverter:** https://openunitconverter.com/methodology/. Its methodology page explains a one-reference-unit conversion model and gives the matching worked result `1 GB = 0.931323 GiB`; it also describes browser-local arithmetic. This is a useful same-task comparison, not an accuracy benchmark or user study.
- **Adjacent standards reference — NIST binary prefixes:** https://pml.nist.gov/cuu/Units/binary.html. NIST distinguishes IEC binary prefixes from SI decimal prefixes and lists `1 MiB = 1,048,576 B`, `1 MB = 1,000,000 B`, `1 GiB = 1,073,741,824 B`, and `1 GB = 1,000,000,000 B`.
- The PR's all-unit result table is a different interaction from a pair-only converter. No feature-count parity claim is made.

## UX / trust boundary

- **OBSERVED in Production:** page and guide copy are stale and internally contradictory.
- **MEASURED in Preview CI:** the exact MB/MiB values, EN/ZH selection, Mass/Force separation, zero Relay calls and responsive overflow assertions passed on PR head `536e706`.
- **SOURCE-VERIFIED:** conversions are browser-local in the tested component; the E2E watches the API relay path and records no calls.
- **UNKNOWN:** actual Production interactive calculation after deployment; actual Production 390 / 1440 browser layout; keyboard operation of the scroll region (the test asserts `tabindex=0`, not key-driven scrolling); screen-reader announcement quality; any browser storage behavior outside the inspected source.
- Local arithmetic has no network loading state. Non-finite values produce no result rows in the service test; a full rendered invalid-input recovery journey was not part of this run. No live external service or Relay request was sent.
- No secrets or personal data were used in screenshots or fixtures.

## Production evidence and release boundary

On Main `a1c25fb`, the latest available Main post-deploy smoke `#46688461804`, API Studio Production smoke `#46688460752`, and technical crawl `#46688460725` were SUCCESS. These generic release checks do not establish the Unit Converter's interactive Production arithmetic. The public Production page remains on the old user-facing copy at inspection. Preview is not Production.

No PR was merged, no Production deployment was initiated, and no DNS / Cloudflare / Worker / Durable Object / WAF / billing / secrets / Relay policy / Windows Runner setting was changed.

## One next action

Finish PR #388 release on its exact tested head (or a newly validated head if the branch must be synchronized), then separately verify the deployed Production route and the MB / MiB / GB / GiB fixture. After that, continue with the separate CI architecture review in Issue #386 before selecting the next Main UX slice.
