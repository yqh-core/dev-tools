# Percentage Calculator, ETA Calculator and Text Statistics — post-freeze page-quality briefs

Status: **PREPARED / NOT AUTHORIZED FOR PAGE-COPY EXECUTION**  
Prepared: 2026-12-09  
Repository: `yqh-core/dev-tools`  
Decision: **REVIEW THE THREE EXISTING CANONICAL PAGES AFTER AUTHORITATIVE S1′ CLEARANCE; NO NEW URL**

This document is a source-backed preparation record. It does not authorize edits to protected page titles, H1s, descriptions, visible copy, FAQs, examples, routes, canonical URLs, robots directives, Sitemap entries or indexability. It does not claim fresh search demand, SERP position, traffic or CTR.

## 1. Scope and evidence rules

Only these three existing tool routes are in scope:

| Existing canonical URL | Current keyword-map primary | Mapped intent | Current priority | Locked title |
|---|---|---|---|---|
| https://www.digdevbox.com/percentage-calculator/ | percentage calculator | compute | P0 | Percentage Calculator — 7 Modes |
| https://www.digdevbox.com/eta-calculator/ | eta calculator | compute | P1 | ETA Calculator — Software Build & Task Completion |
| https://www.digdevbox.com/text-statistics/ | text statistics | compute | P1 | Text Statistics — Word & Character Counter |

Priority is the repository's existing work-priority label. It is not a demand, ranking or commercial-value measurement.

Evidence labels used below:
- **VERIFIED** — current Main source, unit test or browser test supports the product fact.
- **MAPPED** — a phrase already exists in the repository keyword map; it is a candidate to target, not proof of search volume or a current SERP.
- **TO_VERIFY** — requires a fresh, dated SERP check before changing keyword ownership, title or page structure.
- **BLOCKED** — protected editorial changes remain blocked by S1′ until an authoritative clearance record exists.

No new keyword mapping is proposed in this brief. The existing primary terms, candidate lists, URL ownership and locked titles are preserved.

## 2. Percentage Calculator

**Existing owner:** https://www.digdevbox.com/percentage-calculator/  
**Existing keyword map:** primary `percentage calculator`; candidates include `percent calculator`, `calculate percentage`, `percent of a number calculator`, `percentage change calculator`, `percent increase calculator`, `percent decrease calculator`, `percentage difference calculator`, `discount calculator`, `percent off calculator`, `sales tax calculator`, `reverse percentage calculator` and `percentage points calculator`.  
**Intent / priority / title:** compute / P0 / `Percentage Calculator — 7 Modes`.

### Verified product facts

Current Main implements seven separate calculation modes:
1. Percent of a whole.
2. Part-to-whole percentage.
3. Directional percentage change, using the signed starting value as the denominator.
4. Increase or decrease a base value by a rate.
5. Reverse a percentage increase or decrease to recover the original value.
6. Symmetric percentage difference, dividing the absolute gap by the average of the two absolute magnitudes.
7. Percentage-point change between two rates.

The page also contains:
- Live recalculation and substituted, human-readable formulas for the individual modes.
- Quick examples for the first four common modes; the other tasks remain selectable in the mode switcher.
- Batch calculations for all seven modes. Each non-empty line accepts two numeric columns separated by a tab, comma or whitespace; an optional leading text label is accepted for the labelled-row form. Each row returns its own formula/result or validation error.
- Row copy and CSV/TSV copy/download. The CSV/TSV exporter protects leading formula-like labels from spreadsheet formula interpretation.
- Browser-local batch history with restore, remove and clear actions (up to eight saved runs).
- An optional sequential adjustment workflow. Each step applies to the previous intermediate amount and exposes the intermediate values and effective total change. The current implementation permits up to 20 steps; rates are capped at 1,000%, and a decrease cannot exceed 100%. Display values are normalized to 12 significant digits.

The guide explains the denominator distinction, reverse-percentage calculation, percent change versus percentage points, stacked discounts, and why a 20% decrease followed by another 10% decrease is a 28% total reduction rather than 30%.

### User-task ownership and NO_BUILD decisions

Keep all seven existing calculation intents on this one canonical page. The mapped phrases for percent off, discount, sales tax, reverse percentage and percentage points are different questions within the same implemented arithmetic workbench; the current code does not justify new near-duplicate landing pages.

Do not claim:
- A currency converter, exchange-rate lookup, currency-specific rounding or financial/tax advice.
- Jurisdiction-specific VAT/sales-tax rules, exemptions or filing guidance. The tool applies a user-entered mathematical rate.
- That percentage change and percentage-point change are interchangeable.
- That stacked rates can be added together to obtain the final effective rate.

The existing guide links to the separate Forge Notes article “Percentage Change vs Percentage Points”. Retain that learning path only if it remains live and independently useful. The primary calculation task remains on the existing tool URL.

### Post-clearance review questions

- Does the first screen make the seven distinct tasks easy to identify without hiding the active calculation behind an unnecessary explanation?
- Are the denominator, signed-starting-value and reverse-percentage edge cases understandable at the point of use?
- Are the batch input format, row-level errors, CSV/TSV output and browser-local history described consistently with the actual controls?
- Does the optional sequential panel explain the intermediate amount and effective total without implying percentage rates are additive?
- Are all examples reproducible by the current calculation engine, including negative starting values and zero-denominator cases?
- Do the current quick examples adequately represent the remaining three modes, or should a genuine in-product path be added later? Do not add a new example button unless the behavior is implemented and tested.
- Are desktop, 390px and 320px first-fold states and expanded batch/sequential states usable by keyboard and screen reader?

## 3. ETA Calculator

**Existing owner:** https://www.digdevbox.com/eta-calculator/  
**Existing keyword map:** primary `eta calculator`; candidates include `task completion time calculator`, `processing time calculator`, `remaining time calculator`, `batch processing ETA`, `download time remaining`, `build time estimator`, `software build ETA`, `CI job ETA`, `data migration ETA`, `ETA with progress`, `buffered ETA calculator`, `ETA calculator working hours` and `weekday ETA calculator`.  
**Intent / priority / title:** compute / P1 / `ETA Calculator — Software Build & Task Completion`.

### Verified product facts

The tool estimates remaining completion time from total work, completed work and a consistent work unit (for example records, files, pages or requests). It supports:
- A known rate entered by the user, with a selected interval.
- An observed pace calculated from the completed amount and manually entered elapsed time.
- An optional percentage buffer applied to the remaining-work duration (0–100%).
- An additional planned-pause allowance.
- Continuous 24/7 calendar time, or a Monday–Friday work schedule with local opening/closing times.
- An optional deadline comparison that reports the required pace against the current pace and identifies invalid or infeasible windows.
- Separate output for remaining units, base processing time, buffer, planned pauses, scheduled duration and projected local completion time.
- Task scenario presets for build, migration, batch and conversion examples.

Weekday scheduling uses the browser/device timezone. It keeps configured local wall-clock hours across daylight-saving transitions; it does not offer a separate timezone selector or automatically exclude public holidays/company closure days. The work unit is a label only; the tool does not convert between units.

Observed pace is derived only from values the user enters. The tool does not monitor a live build, download, queue, migration, telemetry stream or external process.

### User-task ownership and NO_BUILD decisions

Keep build, CI, data migration, batch processing, download progress and other steady-throughput work on the existing task-completion calculator URL when the same total/completed/rate model applies.

Do not target travel ETA, route traffic, arrival-time prediction, mapping, Monte Carlo project scheduling or live observability. Those require different data and product capabilities and are explicitly outside this implementation. Do not create separate pages for each workload label (build, migration, batch, download) while the same calculator and formula serve the task.

### Post-clearance review questions

- Is the work-unit consistency rule clear beside total, completed and rate inputs?
- Can users distinguish known-rate mode from observed pace without assuming the page reads telemetry?
- Are base duration, buffer and planned pauses explained as separate quantities?
- Is 24/7 calendar mode clearly distinct from the optional weekday work-window schedule?
- Is the device-timezone and no-holiday-calendar limitation visible before a user relies on a deadline?
- Does the deadline result clearly distinguish current pace, required pace and an infeasible/too-short window?
- Are the build/migration/batch/conversion presets accurate and keyboard-operable?
- Do desktop, 390px and 320px states keep the pause input, work-window fields and deadline result visible and editable?

## 4. Text Statistics

**Existing owner:** https://www.digdevbox.com/text-statistics/  
**Existing keyword map:** primary `text statistics`; candidates include `word counter`, `character counter`, `word count online`, `character count online`, `text byte counter`, `line counter`, `keyword frequency counter`, `top word frequency`, `speaking time calculator` and `reading time calculator`.  
**Intent / priority / title:** compute / P1 / `Text Statistics — Word & Character Counter`.

### Verified product facts

The page analyzes text locally in the browser and reports:
- Visible grapheme clusters, Unicode code points, JavaScript UTF-16 code units and UTF-8 bytes.
- Words, unique words, sentences, paragraphs, lines, non-empty lines and longest line.
- A selectable segmentation locale for English, Chinese, Japanese, Spanish, French, German and Thai.
- A custom character budget measured in one of four units: graphemes, code points, UTF-16 code units or UTF-8 bytes.
- Adjustable reading and speaking estimates with separate user-selected words-per-minute rates. Current defaults are 200 WPM for reading and 150 WPM for speaking; durations are rounded up to whole minutes and are estimates, not measurements of a person.
- A top-term table of up to ten normalized terms, occurrence counts and shares against the displayed analyzed-token denominator.
- An optional English-only stop-word filter. It changes the top-term table denominator, not the headline word count or the input text.
- A copyable statistics summary.

When available, browser Intl.Segmenter handles grapheme, word and sentence segmentation for the selected locale. The fallback is Unicode-aware but approximate; it does not provide dictionary-based segmentation for Chinese, Japanese or Thai. Grapheme fallback uses code-point counts and can differ for joined emoji and combining sequences.

### User-task ownership and NO_BUILD decisions

Keep word count, character count, byte count, line count, custom character budget, top-term frequency and reading/speaking estimates as related jobs within the existing Text Statistics URL.

Do not claim:
- Search volume, keyword demand, keyword difficulty, Google ranking or SEO recommendation data. Top-term frequency only describes the text pasted by the user.
- Perfect dictionary-based CJK word segmentation in older browsers without Intl.Segmenter.
- A universal character count. Graphemes, code points, UTF-16 code units and UTF-8 bytes answer different questions.
- A precise reading/speaking duration or an individual's measured reading/speaking speed.
- Server-side storage or cloud processing; the verified path is browser-local.

Do not create separate word-counter, character-counter, reading-time or speaking-time pages without fresh SERP evidence showing a distinct task/page type. Candidate query phrases remain mapped to this one existing calculator until such evidence justifies a different decision.

### Post-clearance review questions

- Does the first screen explain the difference between visible characters, code points, UTF-16 units and bytes without overwhelming the input task?
- Can users choose the right segmentation language before interpreting word/sentence counts?
- Is the no-Intl.Segmenter fallback limitation understandable, especially for CJK and joined emoji?
- Is the custom character-limit unit visible alongside the measured count?
- Does the top-term table expose its denominator and clearly indicate that term frequency is descriptive, not SEO demand?
- Are English stop words only offered when English is selected and described as a table-only filter?
- Are reading/speaking times clearly marked as estimates with independently adjustable rates?
- Is the copy action and the full statistics summary usable on mobile and by keyboard/screen reader?

## 5. Shared intent, internal-link and cannibalization decisions

| Page | Existing relationship | Decision |
|---|---|---|
| Percentage Calculator | Math task cluster contains Math Evaluator and Percentage Calculator. The page guide points to the existing Forge Notes percentage/change explanation. | Preserve current cluster and one canonical tool URL. Do not create a second percentage/discount page by synonym. |
| ETA Calculator | Date/time cluster currently groups Date Converter, Unix Timestamp Converter, ETA Calculator and Chronometer. | Keep the current registry for now. Reassess any adjacent link for actual “time completion from throughput” relevance after SERP/page review; do not add generic links merely to fill a module. |
| Text Statistics | Text-transform cluster currently includes Case Converter, Fullwidth Converter, Text Replacer, List Converter, String Obfuscator and Text Statistics. | Preserve existing registry until task/SERP evidence supports a change. Check visible related links for genuine next-step value; do not add more links by quota. |

All three URLs already have one mapped primary term and a single existing canonical route. This brief adds no URL, no keyword-map entry and no cluster member. The repository's mapped terms are not evidence of search volume or current SERP composition. A fresh country/language/device SERP review is **TO_VERIFY** before any post-clearance change to keyword ownership, title, page format or link architecture.

## 6. Release-held implementation dependencies

A separate older PR #452 contains proposed Text Statistics native input-label and ETA Calculator 320px pause-input layout corrections, plus responsive/browser acceptance work. PR #452 remains open, based on superseded Main, and release-held because it changes rendered page markup. Its proposed changes are **not** Mainline facts and are not counted as completed here. Any reuse requires reconciliation with current Main, a separate release decision and fresh exact-head CI/Verify.

Current Main source checks for this brief:
- Text Statistics currently uses a multiline CInputText with a placeholder; the native accessible-label addition is in the unmerged/release-held #452 branch, not current Main.
- ETA Calculator's current additional-pause control and helper-text layout is the source state; the 320px correction is likewise only in the held branch.
- Do not claim those two fixes are deployed or merged.

## 7. Post-clearance execution and acceptance gate

Only after a repository-authoritative S1′ clearance record exists:

1. Inspect each real rendered canonical page at desktop, 390px and 320px before proposing copy changes. The pre-rendered SEO shell is not a substitute for the user-visible application.
2. Compare the actual first-screen task, input, output, example, help and related-link hierarchy against the verified product facts above.
3. Re-check US-English SERPs for each existing primary/candidate intent group and record date, device and result format. Split or re-map only when SERP task/page-type evidence demonstrates a distinct intent.
4. Preserve the current title locks by default. Any proposed title/H1/meta change needs a specific evidence-led reason and a separate content-release decision.
5. Keep formula examples numerically reproducible by the current engine. Add no unsupported calculator modes, API, upload, export, currency, tax, telemetry or SEO-analysis claims.
6. Verify native input labels, keyboard operation, table names/headers, focus/contrast, screen-reader announcement and error/result states.
7. Verify actual anchor links in generated HTML, contextual relevance and reciprocal guide→tool links; avoid link-count targets.
8. Re-run focused unit/E2E, exact-head CI/Verify, route/keyword/title lock, build inventory, structured data, canonical/robots/Sitemap and internal-link gates for the candidate head.
9. Keep merge and Production publication as distinct decisions. A green build or PR merge is not permission to deploy.

## 8. Source-of-truth references

Product/source inspection baseline: `4a0477f0fefd6c9892b94950881c5fd1f3ce2be6`. The subsequent Main commit `45cb8a71c3fe82e5eb227da2599c8d29441efcec` changed only README/backlog documentation; the application, EN guide, keyword map and task-cluster sources inspected for these briefs were unchanged.

- Skill: `docs/seo/skill/SKILL.md` (S0–S10, evidence ledger, page-type/SERP fit, exact-source generated-HTML safeguards).
- Constraints: `docs/seo/CONSTRAINTS.md` (S1′ freeze, no-new-URL, canonical/locale/release boundaries).
- Keyword map: `src/seo/keyword-map.ts` — SHA `e43eb2fca9b5e53dc1acfee557d7fdd104af1674`.
- Task clusters: `src/seo/clusters.ts` — SHA `ee18257ac6a863e76a4ae387e17a8dcbed81fd46`.
- EN guides: `src/tools/guides.en.ts` — SHA `7a0440d8cf5dc2374a40fb072c4db27fc8e5dcc9`.
- Percentage UI / modes / batch / sequential: `src/tools/percentage-calculator/percentage-calculator.vue`, `percentage-calculator.modes.ts`, `percentage-calculator.batch.ts`, `percentage-calculator.sequential.ts`.
- Percentage tests: `src/tools/percentage-calculator/percentage-calculator.sequential.test.ts` and `percentage-calculator.e2e.spec.ts` — current E2E SHA `1417a2bea3712e162ca07063ab70b9f0c6320d05`.
- ETA UI and service: `src/tools/eta-calculator/eta-calculator.vue`, `eta-calculator.service.ts`; service tests SHA `76136d072af305dca49750e4c591badfb9fa0bb8`; E2E SHA `8154ebede3ff2c8f46c08681d5560665c4235749`.
- Text Statistics UI / service / tests: `src/tools/text-statistics/text-statistics.vue`, `text-statistics.service.ts`; service tests SHA `0abda9f56202c1212ca165c447d5a3c488da4a0d`; E2E SHA `10f4968b309a47951066f0ceb7ea07e06a0844fa`.
- Related precedent: `docs/seo/briefs/2026-12-09-numeronym-generator-post-freeze-review.md`.

Prepared from current source and tests. No page content, title, metadata, route, Sitemap, application code or production setting was changed.
