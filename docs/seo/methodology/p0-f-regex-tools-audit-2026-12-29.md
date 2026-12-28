# P0-F — Regex Tester / Regex Memo source and competitor audit

- **Date:** 2026-12-28
- **Scope:** DigDevBox Main only — `/regex-tester`, `/regex-memo`, existing `regex` workflow cluster.
- **Application baseline:** `3459c6b568acff439d5ed90b0e2fbc93f00ba9cd` (the later Main commit `b682438a83d03ab97f7ee9c9743ce983a74689f6` is documentation-only).
- **Decision:** Focused correctness fix; keep the existing JavaScript RegExp model. No new route or multi-engine expansion.

## 1. User task and intent

The two URLs have related but distinct tasks and should remain separate:
- `/regex-tester`: write/debug a JavaScript regular expression against sample text; inspect matches, capture groups, replacements and positive/negative test cases.
- `/regex-memo`: quickly look up JavaScript regular-expression syntax and examples.

The existing `regex` cluster correctly connects the tester, memo and Text Replacer as a workflow. Do not merge the two URLs or create extra dialect-specific pages without independent SERP/task evidence.

## 2. Verified DigDevBox implementation

### Regex Tester

Source reviewed:
- `src/tools/regex-tester/regex-tester.vue` — blob `32c13cc9e140b6b7b1ee06bbd0b3e60a6dedcb41`
- `src/tools/regex-tester/regex-tester.service.ts` — blob `10a1af81c419e78e0a83a98b24149c8fb63b72dc`
- `src/tools/regex-tester/regex-tester.worker.ts` — blob `c18e548993aee216ad3a6893101a4ab2b09fc937`
- `src/tools/regex-tester/regex-tester.service.test.ts` — blob `d4ef8b18f747b8f166f2177d2f5a153984f29e35`
- `src/tools/regex-tester/regex-tester.e2e.spec.ts` — blob `b9871adcbdaca8709866e23aa395708b483341a7`

Verified capabilities:
- Uses the browser's JavaScript `RegExp` engine rather than translating patterns between flavors.
- Global, case-insensitive, multiline, dotAll, Unicode and Unicode Sets options.
- Match/capture/named-capture values and source ranges using the `d` flag.
- JavaScript replacement preview, sample generation, best-effort token explanation and regex diagram.
- Named positive/negative test cases with per-case PASS/FAIL and aggregate counts.
- Evaluates in a dedicated Web Worker; the parent terminates evaluation after 300 ms and can recover on the next edit.
- Existing tests cover named groups, replacement, invalid-pattern recovery, catastrophic-backtracking timeout/recovery, presets, test cases and mobile width.

### Regex Memo

Source reviewed:
- `src/tools/regex-memo/regex-memo.vue` — blob `593abd6ed7431716328597166481020fcf263050`
- `src/tools/regex-memo/regex-memo.content.md` — blob `0f779401b24069a95886183d86357075210be004`
- `src/tools/regex-memo/regex-memo.e2e.spec.ts` — blob `ed7a827fe598ffb561a6a323552eb33abff525cd`

The memo is a static Markdown reference covering common characters, whitespace, character sets, escaping, quantifiers, boundaries, matching and capturing. It links to MDN and RegExplained and has 320px/390px no-page-overflow browser checks. It is not a complete JavaScript RegExp reference or a searchable/filterable reference UI.

## 3. Competitor evidence and user feedback

Research date: 2026-12-28. These are product-page/documentation observations and community anecdotes, not Google ranking, search-volume, traffic or market-share claims.

| Competitor | Verified public capabilities | User need / lesson |
|---|---|---|
| [regex101](https://regex101.com/) and [Regex Editor docs](https://support.regex101.com/application/) | Multiple flavors (JavaScript, PCRE2, Python, Go, Java, .NET, Rust and POSIX variants); match/substitution/extraction/unit-test modes; match/capture inspection; export; quick reference; optional Pro debugger/explanation/converter/benchmark features. | Users need to know which engine they are testing, understand captures and replacements, and validate both matching and non-matching examples. |
| [regex101 Unit Tests](https://support.regex101.com/editor/unit-tests/) | Documentation explicitly says unit tests run locally in the browser and compare matching/non-matching expectations. | Positive and negative examples are core workflow, not a decorative feature. DigDevBox already supports named local test cases. |
| [RegExr](https://regexr.com/) and [gskinner/regexr](https://github.com/gskinner/regexr/) | JavaScript and PHP/PCRE; real-time results; hover explanations; tests; reference/help; replace/list/details/explain tools; save/share and community patterns. | Visual syntax explanations and quick reference help learners; sharing/community are differentiators but introduce persistence and public-sharing concerns. |
| [ExtendsClass Regex Tester](https://extendsclass.com/regex-tester.html) | JavaScript, Python, Ruby, Java, PHP and MySQL modes; flags; generated strings; save/share, with an explicit warning that saved patterns are public. | Flavor selection matters; saving/sharing must clearly disclose whether user patterns become public. Do not copy a public-save workflow into a privacy-first tool by default. |

Community observations (anecdotal, not representative research):
- [r/learnprogramming: regex learning recommendations](https://www.reddit.com/r/learnprogramming/comments/111nzzk/) praises regex101 for immediate feedback and continued usefulness while writing patterns.
- [r/learnpython: learning regex](https://www.reddit.com/r/learnpython/comments/vodq4w/) distinguishes regex101's broad engine support from RegExr's interactive practice.
- [r/AskProgramming: learning RegEx](https://www.reddit.com/r/AskProgramming/comments/1jyfbdr) includes feedback that regex101 is a useful starting point but cannot replace deeper engine-specific documentation.
- [r/regex: RegExr availability discussion](https://www.reddit.com/r/regex/comments/1k60oxp/) shows that reliance on saved expressions can make service availability and portability important.

Interpretation: prioritize predictable JavaScript semantics, local execution, clear flag behavior and a reliable quick reference. Do not infer broad customer demand or build a multi-engine debugger, cloud accounts, public sharing or paid tiers from isolated comments.

## 4. Confirmed correctness findings

### F1 — Validation ignores active flags (FIX)

The component's input validator previously called `new RegExp(value)` without flags, while actual evaluation used computed flags (default includes `u`). A valid Unicode property pattern such as `\\p{L}+` can therefore be rejected by validation despite being valid in the active JavaScript runtime. Validation also needs to rerun when flags change, not only when the pattern text changes.

### F2 — Unicode `u` and Unicode Sets `v` controls are not mutually exclusive (FIX)

The flags computation chooses `u` whenever the Unicode checkbox is true and only chooses `v` when Unicode is false. Since Unicode is enabled by default, checking Unicode Sets alone does not switch the actual runtime to `v`. The UI must make these modes mutually exclusive and the active-flags explanation must match the Worker runtime.

### F3 — Public guide wording needs editorial clearance (DO NOT CHANGE IN THIS BATCH)

The existing EN/ZH Regex Tester guide says input length is limited. The reviewed component exposes no `maxlength` or explicit input-length cap; it instead terminates a Worker evaluation after 300 ms. This is a source/content mismatch. S1′ remains frozen, so do not edit the public About/FAQ/guide copy or invent an arbitrary input limit. Record it for a future explicit editorial clearance decision.

## 5. Approved implementation slice

- Validate with the exact active flags.
- Re-run validation when the pattern or active flags change.
- Make `u` and `v` mutually exclusive in both directions.
- Add E2E regressions for Unicode property escapes under `u`, Unicode-set syntax under `v`, and toggling between the two.
- Preserve the existing Worker timeout, capture/range behavior, replacement semantics, test-case behavior and current preset behavior.
- No public copy, title, H1, meta, FAQ, About, route, schema, canonical, sitemap or indexability changes.

## 6. SEO and product decision

- Keep the existing canonical URL and one-task-per-page map. The tester remains the primary debug workflow; the memo remains the reference/lookup workflow.
- Do not create a separate PCRE/Python/RE2 tester page: no evidence yet establishes a distinct DigDevBox product requirement or a safe multi-engine implementation scope.
- Do not add account-based save/share, community patterns or cloud sync; those features are not required to complete the current free, local-first workflow.
- The strongest defensible differentiation is JavaScript runtime parity, local execution, explicit timeout/recovery, named positive/negative tests, capture offsets and a linked reference page.
- Any public guide correction requires an explicit S1′ editorial clearance before changing public text.

## 7. Evidence boundary

No GSC, GA4, Bing performance, traffic, ranking, search-volume, ad-performance or revenue data was accessed. Competitor features were checked from public product pages/docs; Reddit comments are qualitative anecdotes. No sister-site work, production configuration, DNS, Cloudflare, Worker, billing, AdSense or consent changes were made.


## 8. Implementation history and current exact-head status — 2026-12-29

- The initial code-only candidate was tracked in stale PR #662 and subsequently consolidated into the current-Main PR #682. PR #662 and duplicate PR #681 are superseded; do not merge or reuse their checks.
- Current candidate branch: `fix/p0-f-regex-current-main-20261229`, PR [#682](https://github.com/yqh-core/dev-tools/pull/682). Its code-only head `319f5a59cac7fa132ab6d9fb5aee02a4e84685a0` was reconciled onto Main `74ac77b`; compare was 17 ahead / 0 behind.
- On that code-only head, exact CI #52339585901 and Verify #52339585869 completed SUCCESS. Verify Main validation and build passed; API Studio validation was correctly skipped. The separate CI product-build step is manual-only and skipped; the successful Verify build is the relevant build evidence.
- The implementation is limited to active-flag validation, mutual exclusion of `u` / `v`, empty-pattern replacement consistency and service/Playwright regressions. No public copy, route, keyword map, title/H1/meta, canonical, Sitemap, locale or Production configuration changes.
- The current PR's documentation reconciliation creates a new head, so the above checks are historical code-only evidence, not final acceptance of the updated combined head. Require fresh exact-head CI and Verify after documentation edits; keep Draft until those checks are terminal and successful and the diff is reviewed.
- No local WSL run is claimed. The connected `yqh-core` inventory does not expose the newly mentioned standalone WSL repository; DigImg's private runner is not a shared DevTools runner.

## 9. Follow-up review — empty-pattern semantics, competitor privacy and current Google guidance

### Additional confirmed product findings
- Empty pattern / replacement mismatch: matchRegex() treats an empty pattern as the UI's unset state and returns no matches, but evaluateRegex() previously still ran text.replace(new RegExp('', flags), replacement). With the default global flag, this inserts replacement text at every string boundary while the UI reports no match. The guard and service/browser regressions are now included in this P0-F PR: empty pattern returns no matches, the original input as replacement preview and an empty sample.
- Regex Memo dot semantics: the current dot entry omits U+2028 LINE SEPARATOR and U+2029 PARAGRAPH SEPARATOR from ECMAScript line terminators. The s flag changes dotAll behavior; the Tester defaults to s. Record a correction brief only; public content remains frozen.
- Input-length wording mismatch: the guide claims a length limit, but neither Regex Tester nor shared c-input-text exposes a max-length constraint; the 300ms Worker termination is a time limit, not an input-length cap. Do not invent a numeric cap. Measure in real browsers and seek editorial clearance before changing public text.
- Responsive test gap: Regex Memo has 320px / 390px E2E checks; Regex Tester currently has 390px coverage but no dedicated 320px check. Add the 320px assertion in a later focused test slice.

### Competitor correction — local execution is not unique
- regex101's official privacy documentation says matching, replacement, unit tests, debugging, benchmarks and file extraction run locally in the browser; fields are sent only for explicit save/publish or API/MCP actions. The website remains free; unit tests are available in Free, while its desktop offline app / local workspaces and advanced debugger features are Pro. Do not claim that local browser execution alone differentiates DigDevBox.
- Sources: https://support.regex101.com/application/privacy/ ; https://support.regex101.com/editor/unit-tests/ ; https://docs.regex101.com/application/desktop-tabs/ ; https://support.regex101.com/application/regex101-pro/regex-debugger/
- The 2026-12-17 Reddit launch thread has long-time users praising the website's daily debugging value and offline/local workspace/Git support. One commenter explicitly prefers not to create an account just to use a local tool. Treat this as qualitative evidence, not representative research: https://www.reddit.com/r/SideProject/comments/1yn4wn5/i_built_regex101_as_a_side_project_over_a_decade/ ; https://www.reddit.com/r/regex/comments/1yn4ket/
- DigDevBox's defensible difference is a smaller, fully free, no-account browser workflow with explicit JavaScript-only semantics, named positive/negative cases, captures/ranges, a hard Worker timeout and no cloud workspace requirement. Do not claim unverified no-upload guarantees without a separate network/privacy audit.

### Google Search Central / community update references
- 2026-12-07: Search Central refreshed older sitemap guidance, including W3C Datetime / timezone formatting for lastmod; only change lastmod for material page updates. https://developers.google.com/search/updates
- 2026-12-02: the AI optimization guide consolidated guidance; continue applying normal SEO foundations and focus on unique useful content. No AI-only schema or LLMs.txt work. https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Still-current 2025 guidance: 2025-12-17 JavaScript canonical consistency; 2025-12-15 avoid placing a potentially indexable page's noindex in initial HTML and expecting JS to remove it; 2025-12-09 smaller core updates. https://developers.google.com/search/updates
- 2026-12-22 Search Central Community case: blog pages were discovered while interactive tool pages were not; replies discuss distinct server-rendered content, page-specific value and contextual internal links. This is an anecdote, not a diagnosis or ranking rule: https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed?hl=en
- 2026-12-27 Search Central Community case: sitemap pending and manual indexing-request quota; the discussion reinforces that manual requests are not a bulk submission strategy. Prefer valid sitemaps and discoverable internal links; this is community advice, not a substitute for official docs: https://support.google.com/webmasters/thread/482916468/indexing-and-crawling?hl=en
- No GSC / GA4 / Bing / traffic / ranking / search-volume data for DigDevBox was queried or used.

### WSL / CI boundary clarification
- WSL2 runner details are recorded under yqh-core/digimg: Issues #79 / #114 / #128 and PR #143. The recorded environment is Ubuntu 24.04.5, Node 22.16.0 / npm 10.9.2, runner digimg-wsl2-01 / label digimg-wsl2. Latest Issue #79 snapshot: 6 queued, 0 running; inspected current PR #254 / #249 / #229 jobs remain queued. Do not create more DigImg CI jobs until the owner confirms WSL2 is online. Windows Runner #65 remains quarantined.
- yqh-core/digdevbox-design-system/ops/runner-fleet/README.md is a separate Windows runner fleet, not WSL; it documents a known Administrator-account execution deviation and must not be described as least-privilege hardened.
- yqh-core/dev-tools is public. GitHub's billing docs state standard hosted runners for public repositories are free; keep Main SEO CI on the existing public runner. Use WSL2 for private DigImg and local validation, not as a forced migration for the public Main repo. https://docs.github.com/en/billing/concepts/product-billing/github-actions

### Next focused tasks
1. Complete the final documentation reconciliation in PR #682, then require fresh exact-head CI / Verify and review before merge; the earlier code-only pass is not reusable for the new combined head.
2. After P0-F closes, proceed to P0-G Basic Auth Generator using its existing source/competitor review; keep it a separate single-batch change.
3. Reassess sticky y flag support under Issue #664 separately; do not combine it with P0-F or P0-G without a new decision.
4. Add 320px Regex Tester E2E and measure any input-size threshold only as separate evidence-backed tasks. Regex Memo wording remains blocked by S1′.

## Current-main reconciliation — 2026-12-29 00:25 JST

- Current Main at reconciliation: `0ffb3ea03267e23f57f14808f2b56432704b8f81`. The four source files reviewed on Main have the same base blob hashes as the old P0-F candidate; Main's 11 later commits are documentation/control-plane changes, not changes to the Regex Tester implementation.
- Production marker gate [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) is CLOSED after [Production Smoke #52335555227](https://github.com/yqh-core/dev-tools/actions/runs/52335555227): the fail-closed marker check passed across all 32 priority pages for Googlebot and normal-browser responses; Production homepage visual passed 8/8. The historical serving-layer root cause remains UNKNOWN.
- P0-F source changes were transplanted onto a new branch based exactly on current Main: `fix/p0-f-regex-current-main-20261229`. Current code changes are limited to `regex-tester.vue`, `regex-tester.service.ts`, `regex-tester.service.test.ts` and `regex-tester.e2e.spec.ts`. No old PR check is reused; new exact-head validation is required.
- The independent Main-only production crawl [#52335555095](https://github.com/yqh-core/dev-tools/actions/runs/52335555095) was still in progress at this checkpoint. It is tracked separately from marker acceptance.
- WSL2 evidence is repo-scoped: DigImg Issue #79 reports 6 queued / 0 running in its latest 2026-12-28 snapshot; DigImg PR #143 documents a service-level dynamic NAT gateway proxy but is unmerged and does not verify a full WSL restart. Do not route public `dev-tools` CI through the private DigImg runner. No local WSL run is claimed here.

### Reconciliation guardrails
- Preserve `/regex-tester` as JavaScript RegExp debugging and `/regex-memo` as lookup; no new route or engine selector.
- Preserve S1′ public-copy freeze; do not alter Regex Memo copy or the guide's input-limit wording until formal clearance and source evidence.
- Keep the 300 ms Worker termination and existing timeout/recovery behavior.
- Do not include sticky `y` UI work (Issue #664) in this P0-F batch.
