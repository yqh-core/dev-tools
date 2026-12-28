# P0-I Percentage Calculator review — 2026-12-29

## Decision

**KEEP the existing canonical tool and implementation. No new product-code change is justified by the evidence reviewed in this pass.**

Scope: DigDevBox Main only, existing route `/percentage-calculator/`. This is a source, UX-contract, competitor and community review. No GSC, GA4, traffic, ranking, search-volume, advertising-performance or revenue data was used.

## Verified product truth

The current implementation already supports seven distinct tasks:

1. Percent of a whole.
2. Part as a percentage of a whole.
3. Directional percentage change from an explicit old/baseline value to a new value.
4. Increase or decrease a value by a percentage.
5. Reverse the value before a percentage increase or decrease.
6. Symmetric percentage difference without assigning a baseline.
7. Percentage-point change between two rates.

The existing page also includes:

- Four first-screen worked examples and task-specific input labels.
- Live result explanations and substituted formulas.
- Explicit denominator guidance for directional percentage change, including negative-baseline behavior.
- Explicit separation of percentage points from relative percent change.
- An optional batch workflow with row labels, row-level error isolation, copy, CSV/TSV export and browser-local history.
- An optional sequential adjustment workflow, with intermediate values, reordering and a 20-step cap.
- A documented display precision of up to 12 significant digits; this is not currency-specific rounding.

Reviewed Main sources at `5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c`:

- [Percentage Calculator component](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/percentage-calculator/percentage-calculator.vue)
- [Arithmetic implementation](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/percentage-calculator/percentage-calculator.math.ts)
- [Batch implementation](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/percentage-calculator/percentage-calculator.batch.ts)
- [Sequential calculation implementation](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/percentage-calculator/percentage-calculator.sequential.ts)
- [Playwright acceptance](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/percentage-calculator/percentage-calculator.e2e.spec.ts)
- [English task guide](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/tools/guides.en.ts)
- [Existing math task cluster](https://github.com/yqh-core/dev-tools/blob/5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c/src/seo/clusters.ts)

## User-problem and competitor review

### User problems surfaced

Community discussions repeatedly illustrate two common sources of percentage mistakes:

- Choosing the wrong baseline/denominator when reversing the direction of a change.
- Confusing a relative percent change with an absolute percentage-point change.

These are qualitative, anecdotal examples, not representative user research or Google ranking evidence:

- [r/learnmath: percentage increase/decrease and switching the base value](https://www.reddit.com/r/learnmath/comments/1ldrnj8/)
- [r/maths: expressing changes in percentage metrics](https://www.reddit.com/r/maths/comments/1izn52k/)

### Competitor patterns observed

- [Omni Calculator's percentage calculator](https://www.omnicalculator.com/math/percentage) presents four core questions, supports reverse-solving by leaving a variable unknown, and links to dedicated calculators for percentage change, difference, discounts and percent-off. Its page also includes result feedback, share/reset controls, worked explanations and editorial attribution. Its [calculator documentation](https://www.omnicalculator.com/reports/documentation) explains its flexible input/output model and feedback features.
- [Calkoo's percentage calculator](https://www.calkoo.com/en/percentage-calculator) presents the common percentage tasks together, uses worked examples, and explains discounts, tips, taxes and percentage points in its FAQ.

These are observed product capabilities and page patterns, not verified competitor conversion rates or a representative sample of customer reviews.

## DigDevBox fit and differentiation

The current DigDevBox approach is deliberately task-oriented: seven explicit modes rather than one multi-variable form. The first screen already exposes common examples, while the optional batch and sequential workflows serve repeat calculations without forcing those advanced controls into the primary task.

The most important user confusions identified in community examples are already addressed by visible baseline guidance, percentage-point explanations, worked formulas and browser tests. The existing 320px keyboard-only E2E test also covers the seven modes and expanded panels. No reproduced task failure or accessibility defect was established by this source review.

The defensible differentiators to preserve are:

- Seven focused percentage tasks in one existing route.
- Batch calculations and export for repeated work.
- Step-by-step sequential adjustments for compounding changes.
- Local browser workflow and no account requirement.
- Clear explanation of calculation limits and display precision.

Do not clone Omni's broader variable-solving framework, add separate pages for each percentage variation, or add remote feedback/telemetry merely to imitate competitor UI. There is no evidence that these additions would improve this tool's task completion enough to justify the extra complexity or privacy cost.

## Technical and SEO boundaries

- Keep the existing canonical URL, route registry, keyword-map entry and math cluster.
- Keep the existing title lock `Percentage Calculator — 7 Modes`.
- Do not edit title, H1, description, public guide copy, FAQs, examples, locale architecture, canonical or sitemap under the S1–S12 / S1′ freeze.
- Do not create percentage-specific doorway pages or near-duplicate variants.
- Existing source and E2E tests cover the seven workflows, result explanations, batch and sequential calculations, negative baselines, undefined cases, CSV/TSV behavior, Chinese localization, 320px keyboard use and responsive screenshots.
- A direct live-page read was not available in the web reading surface during this review. Do not claim a fresh Production URL-variant, canonical or sitemap check from that failed read. The existing Mainline post-deploy smoke and crawl remain the authoritative pending checks.

Google guidance remains consistent with this KEEP decision: build for a real user task, keep pages crawlable and technically clear, and avoid producing near-duplicate pages for every query variation. A sitemap is a discovery hint, not an indexing guarantee.

Official references:

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)

## Current release boundary

- Current Main at review: `5aa2a0ca2befdb10b1e33734af0f4f3ee5f82c5c`; PR #716 is a documentation-only merge.
- Main push CI #52383804015 and Verify #52383803942: SUCCESS.
- P0-H implementation PR #712 is merged at `97407954a1c931e4ce309a97db806a9943548a5e`; its exact-head CI #52380914317 and Verify #52380914389 passed.
- Post-deploy Smoke #52383576549 and SEO production crawl #52383576636 were still IN_PROGRESS at the time of this review. The last accepted Production application marker remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`. Do not claim PR #712 is Production-accepted until those checks reach terminal success and the deployed marker is reconciled.
- No sibling-site implementation, Production configuration, DNS, Cloudflare, Worker, Runner, billing, secrets, AdSense or consent changes are included.

## Next action

After the P0-H post-deploy gates reach terminal state, close P0-I as KEEP and select one P1 existing-route task cluster for a fresh source/competitor/UX review. Do not start a second product-code batch before the current Mainline release gates are reconciled.
