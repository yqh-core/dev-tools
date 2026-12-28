# JSON Workspace competitor and product review — 2026-12-29

## Scope and evidence boundary

- Product route: `https://www.digdevbox.com/json-workspace/`.
- Repository: `yqh-core/dev-tools`; source baseline: Main `f61e93c4bb36a7ad72758c55b462c0bc77d0665c`.
- This is a source review plus competitor public-page desk review. It is **not** a live Google SERP study, ranking report, user study, or hands-on competitor interaction test.
- No GSC, GA4, traffic, impressions, clicks, rankings, search volume, ad performance, or revenue data was accessed.
- Preserve the Main SEO title/keyword locks, S1–S12 / S1′ freeze, route architecture, free/local-first and privacy boundaries.

## DigDevBox capability verified in source

The current `src/tools/json-workspace/pipeline.ts`, `json-workspace.vue`, and `guides.en.ts` establish the following:

- Nine workflow operations: Format / Validate, Minify, Tree, JSONPath Query, Transform, Infer Schema, Generate Types, Diff, and Parse to JSON.
- Parse accepts YAML, CSV, XML, TOML and `.env`; Transform emits YAML, CSV, XML or TOML subject to documented shape constraints.
- JSONPath is a documented subset (`$`, property access, array indexes/slices, wildcards and recursive descent); filter/script expressions are explicitly unsupported.
- Schema inference produces a JSON Schema Draft 7 starting point, not a verified API contract.
- Type generation supports TypeScript, C#, Java and Go.
- Pipeline steps update automatically; a step consumes the previous output unless its input is pinned. Errors are isolated per step rather than clearing the whole pipeline.
- Local file import is capped at 5 MiB. The workflow is stored in browser localStorage, not cloud-synced and not encrypted.
- Exported state and share links include inputs/settings. Share-link payload is reversible Base64URL, not encryption, and the full URL is capped at 8,192 characters. The UI and guide warn users not to include credentials or private production data.
- Source describes a browser-tab processing path. Do not expand the privacy claim to every network request made by the overall website without separate runtime verification.

## Competitor public-page review

### JSON Crack

Public product pages describe:
- Interactive graph/tree visualization for JSON and related formats.
- JSON/YAML/CSV/XML conversion and formatting/validation.
- Schema generation, code generation, JSONPath / jq-style querying, and export of diagrams as PNG/JPEG/SVG.
- The product states that data processing is local.

Sources:
- https://jsoncrack.com/
- https://github.com/AykutSarac/jsoncrack.com

**Observed competitive strength:** visual understanding of complex structures and shareable diagram output. This is a distinct value proposition beyond plain text formatting.

### JSONLint

Public product pages describe:
- JSON formatting, validation and minification.
- Line/column diagnostics and error-code references.
- Multi-error diagnostics and a repair workflow.
- Related tree viewer, JSONPath, diff, schema and code-generation capabilities.
- The formatter page states that formatting runs in the browser.

Sources:
- https://jsonlint.com/
- https://jsonlint.com/json-formatter
- https://jsonlint.com/about

**Observed competitive strength:** fast recovery from malformed JSON, especially actionable diagnostics and line/column guidance.

## Competitive interpretation

DigDevBox should not copy a competitor's feature checklist or create another JSON route. Its existing differentiation candidate is a multi-step, editable processing workflow that combines parsing, inspection, query, transformation, schema inference, code generation and comparison, with explicit local persistence and share/export disclosures.

Potential gaps to validate before any code change:

1. **Error recovery:** compare whether malformed JSON gives a precise, actionable location and whether a user can recover without losing the current pipeline.
2. **Large/deep documents:** compare tree expansion, search/navigation, responsiveness and memory behavior using the same synthetic fixtures; record exact sizes and devices.
3. **Visual comprehension:** test whether a graph view or diagram export solves a real task not already served by the existing tree and pipeline. Do not add graph visualization merely for parity.
4. **Query clarity:** test whether the supported JSONPath subset is discoverable and whether unsupported filters fail with useful examples.
5. **Data portability and safety:** retain the explicit warning that share links/state files contain the user's data and are not encrypted. Never weaken that disclosure for conversion or sharing convenience.

## Decision and next gate

- **Do not change public titles, H1, descriptions, routes, keyword map or indexability.** Those are protected by the current editorial freeze and route architecture.
- **Do not implement a feature from this desk review alone.** The next product decision requires same-input interactive comparison and a bounded task hypothesis.
- The current Main production Smoke marker discrepancy remains a separate release gate. After that gate is resolved, select at most one narrow existing-route improvement, add a reproducible regression and mobile/keyboard acceptance, and pass exact-head CI / Verify / Preview plus separate Production acceptance.
- No new URL, no mass content expansion, no AI-generated filler, and no monetization or data-collection changes are proposed.

## Method and limitations

This review used repository source inspection and publicly available competitor product descriptions on 2026-12-29. Competitor feature descriptions are vendor-published claims, not independent validation. No Google SERP positions, keyword volumes, customer counts, conversion rates, or representative user feedback were established.
