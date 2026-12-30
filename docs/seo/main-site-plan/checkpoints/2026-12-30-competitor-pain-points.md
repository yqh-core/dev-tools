# Competitor pain-point research — 2026-12-30

## Research boundary
Qualitative desk research only. Public developer-community discussions and open-source product documentation were reviewed. These are directional examples, not representative survey results, DigDevBox user feedback, proof of demand, or ranking evidence. No GSC/GA4, traffic, query-volume, click, impression, rank, advertising or revenue data was accessed.

## Evidence reviewed
- Reddit r/json: [Best JSON comparison tool](https://www.reddit.com/r/json/comments/1neycdc) — a developer describes repeated difficulty comparing large API payloads; requests dynamic editing, multi-file import, JSONPath context, next/previous diff navigation, performance on large inputs, keyboard shortcuts, ad-free use and client-side privacy.
- Reddit r/webdev: [API testing tool better than Postman?](https://www.reddit.com/r/webdev/comments/1oel5ab) — discussion repeatedly values lighter/local-first workflows, no forced account/cloud, open collections and lower friction; users also mention feature gaps and context/scroll restoration issues.
- Reddit r/devops: [Offline-first API alternatives](https://www.reddit.com/r/devops/comments/1mzksbo) — developers discuss local-first tools and text/Git-friendly collections as useful alternatives when cloud sync is unwanted.
- GitHub project docs: [svelte-jsoneditor](https://github.com/josdejong/svelte-jsoneditor) demonstrates a mature feature set around tree/table views, query/filter/transform, schema validation, repair, search/replace and large documents.
- GitHub project docs: [JSON Hero](https://github.com/jsonherodev/) positions browser-local formatting/search and makes explicit the opt-in nature and retention of share links.
- GitHub project docs: [JSON Explorer](https://github.com/IamYVJ/json-explorer) documents JSONPath, search navigation, precise diagnostics, tree interaction and large-file-oriented UX.
- Google Search Central Community thread (2026-12-28): [discussion on templated/scaled content and commodity guides](https://support.google.com/webmasters/thread/482982261/site-wide-drop-after-the-december-2026-core-update-pages-still-indexed-impressions-down-98?hl=en) — a Diamond Product Expert points site owners toward scaled-content spam guidance and non-commodity, useful content. This is community guidance, not an official ranking announcement.

## Actionable opportunity for DigDevBox
1. **Privacy clarity before privacy claims.** Issue #787 is a product-trust and policy-accuracy blocker. Make persistence, transient memory, network relay and deletion separate concepts. Do not claim "local-only" or "not stored" globally when any tool persists input in browser storage or relays a request.
2. **JSON workflow quality.** Prioritize reliable large-input handling, useful error location, tree search/navigation, explicit JSONPath context and structural comparison semantics where supported by actual source. Preserve array order when comparing JSON; normalize object key order only if comparison contract explicitly says so. Do not add feature claims until implemented and tested.
3. **API Debugger continuity.** Keep the free/local-first positioning. Evaluate safe restoration of request editor context, clear/reset scope and import/export reliability. Never persist credentials without clear disclosure and a usable deletion path; do not add cloud sync or telemetry to solve continuity.
4. **Mobile and accessibility.** Make keyboard navigation, touch controls, visible copy/download feedback and responsive editor behavior acceptance criteria rather than decorative polish.
5. **Content quality.** Publish no generic "best JSON tool" or templated keyword pages from this research. Improve existing tool pages only when they demonstrate unique workflows, edge-case behavior, reproducible examples and accurate data-handling explanations.

## Competitive positioning
Maintain the existing brand promise: **Fast, privacy-friendly developer tools for everyday workflows.** Differentiate through reliable task completion, transparent data handling, free access and coherent cross-tool workflows—not page-count claims, "ultimate toolbox" language or unsupported superlatives.

## Priority and sequencing
- P0: close #730 release marker-parity gate and #787 source/persistence/disclosure gate under their existing guardrails.
- P1: after release/copy gates, ship one product-quality batch based on an existing route: privacy clear/reset semantics plus regression coverage, then JSON large-input/search/diff usability based on current supported functionality.
- P2: validate any new content against the 30% guide novelty safeguard and existing keyword/route/cluster mapping. No new directory sites or parallel SEO architecture.
- Competitor research should be refreshed only when it changes a concrete product decision; avoid repetitive competitor roundups.

## Source limitations
Reddit posts can be self-promotional and are not independently verified. GitHub README feature claims describe project-maintained documentation, not comparative performance benchmarks. No competitor code was copied; no third-party asset/license or product behavior was adopted.


## Existing DigDevBox capability check (source baseline 63719cfc0c1caad17798a47f0c0edf954ee92c13)
Before proposing new features, inspected the existing JSON Diff implementation and tests:
- `src/tools/json-diff/json-diff.vue`: large comparisons move to a cancellable Web Worker at a 150,000-character combined-input threshold; worker timeout is 15 seconds; local file input limit is 5 MB; the UI supports change navigation, a capped 500-row initial change list, export and error handling.
- `src/tools/json-diff/json-diff.models.ts`: nested changes flatten into JSONPath-like locations; array comparison supports index, ignore-order and stable-ID modes (with safe fallback to index when IDs are invalid); JSON Pointer ignore paths are supported.
- `src/tools/json-diff/json-diff.models.test.ts`: existing tests cover nested paths, ignore-path validation, array-order behavior, duplicate multiplicity, stable-ID matching and invalid-ID fallback.
- Object-key order is not used as a semantic difference because object comparison builds a union of keys and compares values by key. Do not add a redundant “ignore object key order” feature or claim a gap here.

**Decision:** DigDevBox already has meaningful JSON comparison differentiation. The next step is to verify edge cases and user-facing explanation (including worker threshold, file-size limit, array semantics and fallback) against the actual UI/tests, not rebuild the feature. The 150k threshold and 5 MB limit are implementation facts, not performance claims. Any change to limits requires measured local benchmarks and memory-safety regression tests.


## 2026-12-30 — exact JSON Diff UI / algorithm source review

Reviewed the implementation and tests at application-source baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`; the current Main HEAD `32e0c6364788877205267db540209033f90c3252` is documentation-only.

### Confirmed UI and behavior
- Two JSON/JSON5 inputs and two local file imports; 5 MiB maximum per file.
- Combined input length at or above 150,000 characters is processed in a cancellable Web Worker with a 15-second timeout. Worker execution keeps parsing/comparison off the main UI thread; it is not a performance guarantee.
- Array modes: index comparison by default; ignore-order comparison preserving duplicate multiplicity; and object matching by a selected ID property. ID mode accepts only unique, non-empty string or finite numeric IDs and falls back to index mode when invalid or duplicated.
- Exact RFC 6901 JSON Pointer subtree exclusions; slash/tilde escaping; maximum 100 paths and 8 KiB; wildcards unsupported.
- Change counts, first-500 change rows with expand control, clickable JSON-path navigation into the diff tree, and JSON change-report download.
- The component keeps pasted inputs in in-memory refs; local file content is read in the current tab and the UI says it is not uploaded. This is distinct from the localStorage persistence routes tracked by #787.

### Algorithmic risk to benchmark, not a confirmed user-facing defect
The `ignore-order` implementation in `json-diff.models.ts` repeatedly scans the right-hand array with `findIndex` and recursive equality checks. Its worst-case matching cost can grow quadratically with array length and further with nested comparison work. The worker threshold does not remove this algorithmic cost; the 15-second timeout only bounds how long the UI waits before reporting failure. Default index mode and valid-ID mode have different matching behavior and should be benchmarked separately.

Do not optimize or publish speed claims based on static inspection alone. After #730's release gate and the formal privacy/copy gates, use the owner WSL environment (once its exact repository/entrypoint is identifiable) to benchmark exact SHAs with reordered arrays, duplicate values, nested objects, missing/duplicate IDs and each array mode. Record runtime and peak-memory observations, then add regression tests before changing the algorithm.

### SEO/product decision
This existing route already has meaningful differentiation; improve its explanation and examples rather than creating a generic JSON comparison keyword page. Accurately explain array semantics, JSON Pointer limits, 5 MiB file cap, worker threshold, cancellation, timeout and report export. Do not claim arbitrary large-file support, encryption, full offline capability or performance superiority. Preserve the 121-route / 26-cluster architecture and S1–S12 / S1′ public-copy freeze.

The source-review detail is also recorded in [Issue #64 comment](https://github.com/yqh-core/dev-tools/issues/64#issuecomment-8209109932).

No application code, public copy, route, policy, analytics, consent, Production, Cloudflare, DNS, runner, billing or partner setting changed. No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue data accessed.
