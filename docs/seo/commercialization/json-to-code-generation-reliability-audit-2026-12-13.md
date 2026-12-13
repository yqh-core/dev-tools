# JSON to Code generation reliability audit — 2026-12-13

> Status: **IMPLEMENTED / EXACT-HEAD VERIFIED / SQUASH-MERGED TO MAIN**. This is a product-correctness and task-trust audit for an existing tool, not a claim of an exploitable code-execution vulnerability, a compiler pass, a Production defect report or paid-demand validation.

## Why this belongs in the commercialization work

JSON Workspace's current differentiation is a connected local-first data workflow, and **Generate Types** is one of its nine registered operations. A user who formats, queries or transforms data and then generates model classes needs output that remains faithful to valid JSON property names and can be used in the selected language. Incorrect or syntactically malformed generated code undermines the entire workflow and the trust required for repeat use.

This is therefore a **P1 product-reliability candidate**, not a new paid feature. Keep the nine JSON Workspace operations free and local-first. No price, entitlement, cloud feature, account, storage or willingness-to-pay claim follows from this finding.

## Exact Main source inspected

Main baseline: `ffe88ccc54aeda6ba86d1077028b63f9a7242a85` (post-PR #534 squash merge).

| File | Blob SHA | Source-backed fact |
|---|---|---|
| `src/tools/json-to-code/json-to-code.models.ts` | `f80823b3424c2a6dd8c2569ba1442e8455d6af3c` | Shared inference and renderer for TypeScript, C#, Java and Go. |
| `src/tools/json-to-code/json-to-code.vue` | `b757b8c0ac9576e1ff5e5e331c09ed4923aaeeb6` | Existing `/json-to-code/` UI accepts editable root class name, target language and arbitrary valid JSON text. |
| `src/tools/json-to-code/json-to-code.test.ts` | `0cb8348a64b679beb9e24f8d690c3e6712ba303f` | Eight component-level tests cover flat/nested objects, object-array merge, null fields, invalid JSON, Java switching and basic Go slices. |
| `src/tools/json-workspace/pipeline.ts` | `569c825064ca917356df584902ed528c0f25aa28` | JSON Workspace's `types` operation calls the same `inferModels` and `renderCode`; this is a shared core, not a standalone-page-only issue. |
| `src/tools/json-workspace/pipeline-defs.ts` | `e25fdb4958d5d1dfd3a3cd25c1fbc03e107e8d8e` | `types` is one of the nine registered pipeline operations; supported targets are TS, C#, Java and Go. |
| `src/tools/json-workspace/pipeline.test.ts` | `ec2f9f8ce867f923f95b81d9f565f4990ee35f1d` | Existing shared-core coverage verifies basic TypeScript and Go output, but not hostile/edge property identifiers or full target-language behavior. |

The English route description is frozen and promises TypeScript, C#, Java and Go model classes with nested objects split into classes. No title, H1, description, keyword ownership or route change is proposed.

## Reproducible source-level risk classes

### P1 — JSON property strings are interpolated without target-language escaping

The C# renderer emits a raw `[JsonPropertyName("${f.key}")]` string literal. Go emits a raw struct-tag literal containing `json:"${f.key}"`.

Valid JSON property names may contain escaped quotes, backslashes and control characters. After JSON parsing, these are ordinary string values; direct interpolation does not encode them for the target syntax. A property name containing a quote can break the C# string literal. A property name containing a backtick can terminate Go's raw struct-tag literal. A line break/control character may also create malformed output. This is generated-source corruption, not evidence that the input is executed.

**Required behavior:** use target-language-correct string/tag escaping, or fail the conversion with a precise field-path diagnostic when a name cannot be represented safely. Preserve the exact original JSON property name in the serialization metadata.

### P1 — normalized identifiers can collide or remain reserved

The current normalizers are lossy:
- `pascal()` removes punctuation and joins tokens. Distinct keys such as `foo-bar` and `foo bar` both normalize to `FooBar`; `foo` and `Foo` also collide in C# and Go field names.
- `safeIdent()` replaces non-ASCII/non-identifier characters with underscores. Distinct keys can collapse to the same identifier; Java output also needs reserved-word handling, not only punctuation replacement.
- Root class names are normalized with `pascal()` but are not checked for a leading digit. A root such as `123 root` can still produce a declaration starting with a digit.
- Nested model names are formed by concatenating normalized property names. The model builder returns early when a model with the same name already exists, so a normalization collision can silently reuse/drop a different inferred shape rather than only producing a duplicate field.

**Required behavior:** generate deterministic, target-valid, collision-free identifiers; preserve original JSON names via language metadata; use stable suffixes or a fail-closed diagnostic when generated names collide; validate user-supplied root names and nested model names.

### P1 — heterogeneous arrays infer only the first element

For non-empty arrays that are not entirely arrays of plain objects, `infer()` derives the item type from `v[0]` and does not inspect later entries. A valid value such as `["x", 1]` therefore generates a string-array type even though a number is present; `[{"id":1}, "x"]` can similarly underrepresent the observed data. The internal type mapper already has a union branch, but this array inference path does not build a union from every element.

**Required behavior:** either infer a deterministic union across all array entries (including null/empty/nested cases) with language-appropriate mapping, or return a clear unsupported heterogeneous-array diagnostic. Never silently describe only the first element as the whole array's type.

## Acceptance batch prepared on the active P1 branch

Keep a **single shared generator change** used by both `/json-to-code/` and JSON Workspace; do not fork a second generator.

1. **String/tag escaping:** valid JSON keys containing quote, backslash, newline, tab and backtick; assert C# attributes and Go JSON tags preserve the exact key and do not break the generated source's string delimiters.
2. **Identifiers:** reserved words in Java/C#/Go/TypeScript contexts; root names beginning with digits; punctuation/Unicode normalization; deterministic suffixes for collisions (including `foo-bar` vs `foo bar`, and `foo` vs `Foo`).
3. **Model graph:** same-normalized nested model names with different shapes must not silently reuse/drop fields; deep nested arrays; repeated nested objects.
4. **Array inference:** homogeneous primitives, mixed primitive unions, object arrays with optional fields, null-containing arrays, mixed object/primitive arrays, empty arrays and nested arrays. Decide union vs fail-closed behavior explicitly.
5. **Regression:** preserve existing TypeScript/C#/Java/Go output for ordinary identifiers; invalid JSON recovery remains visible; ensure the JSON Workspace `types` step uses the exact same generator behavior.
6. **Browser acceptance:** one focused E2E spec for editable root name, four target languages, representative edge fixtures, error recovery, copy/output visibility and narrow viewport. Wire into the existing Chromium Verify and ownership guard; do not add a workflow, runner or Playwright project.
7. **Compiler evidence:** only claim compilation for languages whose real compiler is actually installed and run in the exact acceptance environment. If no compiler is available, report unit/structural/browser evidence accurately and explicitly mark compiler validation NOT RUN.

## Historical implementation candidate — merged PR #535

Branch `fix/p1-json-to-code-generator-reliability-20261213` was submitted as PR #535, exact candidate `ba04a2040443d8e5b97b167369d96a740caad432`, and squash-merged as Main `1becd75c34bcbbc935b31dc924233bbc4f1894e2`.

The candidate changes the shared core to a typed inference tree (`primitive`, `model`, `array`, `union`); allocates deterministic collision-free nested model and field identifiers; preserves source JSON names in TypeScript literal property keys, C# `JsonPropertyName`, Java Jackson `@JsonProperty`, and Go interpreted struct-tag strings; escapes quotes, backslashes and control characters at each output-language boundary; and inspects every array element rather than only the first. For C#, Java and Go, heterogeneous unions map to their broad object-like type (`object`, `Object`, `interface{}`); TypeScript keeps the explicit union. Empty arrays remain `any[]` / target equivalent. Top-level mixed arrays/scalars still fail closed because the current product contract generates a root class/object model.

The Java renderer now emits Jackson's `com.fasterxml.jackson.annotation.JsonProperty`; generated Java therefore requires Jackson on the consumer's classpath. This is an output dependency disclosure, not an application runtime dependency. The generator itself remains dependency-free. No Java/C#/Go/TypeScript compiler validation is claimed; actual compiler availability will be checked rather than inferred.

Candidate tests cover all four render targets, nested-model normalization collisions, field-name collisions, Java reserved word handling, root names beginning with digits, metadata escaping (quotes/backslash/newline/tab/backtick), mixed and nested arrays, object-array key merging, fail-closed top-level shapes, and the JSON Workspace `types` pipeline's reuse of the shared core. A focused Chromium spec exercises both the standalone route and Workspace integration and captures a fixed fixture at 320px. Exact-head validation completed: CI #49074506971 SUCCESS (158/158 test files; 1,781/1,781 unit tests); Verify #49074506978 SUCCESS (Main build, 522/522 Chromium tests, responsive artifacts, integrity validation and aggregate Build); exact CoderKit Preview deployed at `https://a501b821.coderkit.pages.dev`. The 320px JSON-to-Code screenshot artifact was downloaded and visually sampled.

## Sequencing / safeguards

- The prior Hash Text / JSON Minify / JSON to XML P2 batch is now merged as PR #534 at Main SHA `ffe88ccc54aeda6ba86d1077028b63f9a7242a85`; its exact-head CI/Verify evidence is recorded in `docs/seo/methodology/acceptance-batch-hash-json-2026-12-13.md`.
- The active P1 branch was created from that exact Main SHA. Use one consolidated final candidate head and do not reuse earlier-head CI results.
- CI/Verify have successfully run on subsequent exact Main commits; the historical billing error is not a reason to defer tests or retry jobs repeatedly.
- Keep S1′ page copy, metadata, keyword map, route, canonical, robots, Sitemap and locale policy unchanged.
- No new URL, paid entitlement, login, remote storage or telemetry is justified by this reliability finding.

## Evidence boundary

- **VERIFIED:** the source paths, SHAs and interpolation/inference behavior listed above, by source inspection.
- **VERIFIED:** browser behavior for the app route and Workspace integration under exact-head Chromium; responsive evidence and preview deployment.
- **NOT RUN:** separate compilation of generated Java/Go/C# consumer snippets. Java and Go compilers were present in the local inspection runtime but were not run against generated outputs; no C# compiler was available. Do not overstate app TypeScript typecheck as generated-language compilation.
- **PRODUCTION VERIFIED:** exact Main Cloudflare Git deployment, production smoke, homepage visual verification and technical SEO crawl/quality gate are **SUCCESS**. The separate main-site-technical-crawl-2026-12-13.md record preserves its scope and measurement caveats. No manual deploy was initiated.
- **NOT ESTABLISHED:** market demand, paid conversion, willingness to pay or revenue.
- Initial source audit did not run tests. The implementation and validation evidence are recorded above; target-language compiler checks remain NOT RUN.
