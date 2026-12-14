# Main-site browser acceptance coverage — current reconciliation (2026-12-14, after PR #549)

**Current Main:** `603dc60f62bbbf345c85b2abb4daebd583386237`  
**PR #548 Morse:** merged; exact PR CI/Verify and post-merge Main CI/Verify all **SUCCESS**.  
**PR #549 Token Generator:** merged; exact PR CI/Verify and post-merge Main CI/Verify all **SUCCESS**.  
**Scope:** existing DigDevBox Main routes only.

## Newly integrated and verified acceptance

- `/morse-code-converter/`: dedicated pure-model unit suite and Main Chromium suite cover supported mappings, unsupported CJK/emoji rejection, invalid Morse groups, no-partial-output behavior, recovery, pipe word separators and 320px overflow. PR #548 merged as `0396fc3`.
- `/token-generator/`: existing Main E2E suite retains title, alphabet, refresh, symbols and 320px assertions. PR #549 adds:
  - service unit coverage proving full uppercase/lowercase alphabets (including N/n);
  - enabled classes, symbol set, custom Unicode code points and invalid length boundaries;
  - direct Web Crypto use and absence of `Math.random()` in token generation;
  - a browser guard for an out-of-range `length=513` URL parameter.
- Shared `src/utils/secureRandom.ts` has unit coverage for unbiased rejection sampling, Web Crypto and invalid source/range values; Password Generator reuses the helper and is covered by the independent API Studio lane.
- PR #549 Verify included the Main Chromium cohort, Token Generator 320px screenshot, all required screenshot artifacts, API Studio independent build/browser verification and aggregate Build. Post-merge Main CI/Verify passed.

## Remaining historical source-review candidates

These are inventory candidates, not confirmed defects; inspect current implementation and user-task risk before changing code or adding coverage:

- `ascii-table`
- `ascii-text-drawer`
- `benchmark-builder`
- `bip39-generator`
- `chronometer`
- `device-information`
- `email-normalizer`
- `emoji-picker`
- `encryption`
- `fullwidth-converter`
- `keycode-info`
- `linux-commands`
- `lorem-ipsum-generator`
- `random-port-generator`
- `reaction-time-test`
- `roman-numeral-converter`
- `string-obfuscator`
- `text-to-nato-alphabet`
- `today-in-history`

Never add tests merely to raise a count. Missing local E2E coverage is not proof of a defect.

No route, URL, keyword map, title/H1/meta, guide, canonical, robots, Sitemap, locale, consent, AdSense, DNS, Cloudflare or Production setting changed in #548/#549. No traffic, GSC, GA4, Bing performance, ranking, ad or revenue data was accessed.


---

# Main-site browser acceptance coverage — current reconciliation (2026-12-14)

**Current Main:** `5875e67cfb371fcc990e3d4be1083c74538ae629`  
**Application source baseline:** `b62abd14bf49c4e0cc3466837a30442e9007a853`  
**Candidate:** [PR #548](https://github.com/yqh-core/dev-tools/pull/548), branch `seo/morse-code-data-loss-20261214`, based on Main above. Initial checks #49214227005 / #49214226979 were cancelled after branch documentation updates changed the head; only the current PR head's rerun is authoritative.  
**Scope:** Existing DigDevBox Main routes only.

## Reconciliation since the 2026-12-13 inventory

The list below that date was an inventory of source-review candidates, not a list of confirmed defects.

- PR #540 added direct browser acceptance for the indexable `/api-debugger/` tool route.
- PR #545 added direct browser acceptance for `/mac-address-lookup/`, including known vendor, genuine no-match, failed lazy chunk / reload recovery and 320px fit.
- PR #546 added direct browser acceptance for `/camera-recorder/` to validate explicit permission acquisition and the recording workflow.
- The current candidate adds direct browser acceptance for `/morse-code-converter/` together with a conversion-model unit suite. It addresses silent loss of unsupported text and unrecognized Morse sequences.
- The current candidate registers its E2E spec exactly once in Main Verify and the workflow ownership guard, and uploads a 320px screenshot under the new `morse-code-converter-responsive` artifact. It adds no runner, project or separate workflow.

After #540, #545 and #546, the other source-review candidates from the historical list remain:

- `ascii-table`
- `ascii-text-drawer`
- `benchmark-builder`
- `bip39-generator`
- `chronometer`
- `device-information`
- `email-normalizer`
- `emoji-picker`
- `encryption`
- `fullwidth-converter`
- `keycode-info`
- `linux-commands`
- `lorem-ipsum-generator`
- `random-port-generator`
- `reaction-time-test`
- `roman-numeral-converter`
- `string-obfuscator`
- `text-to-nato-alphabet`
- `today-in-history`

The Morse candidate is not a merged Main acceptance item until its exact-head CI and Verify pass and the PR is integrated. The 19 names above are inventory candidates only: inspect shared suites, implementation and user-task risk before adding coverage or changing code. Never add tests merely to raise a count.

No route inventory, public SEO copy, title/H1/meta, keyword map, canonical, robots, Sitemap, locale, consent, AdSense, Production setting, DNS or Cloudflare configuration changed in this reconciliation. No traffic, GSC, GA4, Bing performance, ranking, ad performance or revenue data was accessed.

---

# DigDevBox main-site browser coverage reconciliation — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Current documentation Main:** `34e79aa9a0bc5798ff81acce6602cd1b05c7f13a`  
**Application-code baseline:** `1becd75c34bcbbc935b31dc924233bbc4f1894e2` (PR #535; PRs #538 and #539 are documentation-only).  
**Scope:** Existing main-site routes only. No traffic, Search Console, GA4, Bing performance, rank tracking, or revenue data was accessed.

## Verified inventory

A recursive Main tree check on the PR base found **121 tool entry directories** and **95 local Playwright E2E spec files**. The current validation-ownership record and Main Verify command contain that 95-file baseline exactly once. This PR adds one direct browser spec for the API Debugger tool route; its candidate branch therefore contains 96 local specs, with 25 directories still lacking a same-folder spec.

Before this PR, there were **26 tool directories without a same-folder `*.e2e.spec.ts`**. Three PDF siblings are already covered by the shared `src/tools/pdf-merge/pdf-tools.e2e.spec.ts` suite. The base Main therefore had **23 source-review candidates** below; this PR addresses the P1 API Debugger candidate, leaving **22** after merge, not 23 confirmed defects:

- `api-debugger`
- `ascii-table`
- `ascii-text-drawer`
- `benchmark-builder`
- `bip39-generator`
- `camera-recorder`
- `chronometer`
- `device-information`
- `email-normalizer`
- `emoji-picker`
- `encryption`
- `fullwidth-converter`
- `keycode-info`
- `linux-commands`
- `lorem-ipsum-generator`
- `mac-address-lookup`
- `morse-code-converter`
- `random-port-generator`
- `reaction-time-test`
- `roman-numeral-converter`
- `string-obfuscator`
- `text-to-nato-alphabet`
- `today-in-history`

The shared PDF suite covers `/pdf-split/`, `/pdf-compress/` and `/pdf-watermark/`. After this PR's proposed API Debugger test, the 22 remaining non-PDF candidates are the 22 names below other than `api-debugger`. A missing same-folder spec is only an inventory signal: inspect shared coverage, implementation and real user-task risks before creating another test.

## Completed existing-route acceptance

- **PR #527** integrated the six previously queued existing-route browser suites: Color Converter, JSON to CSV, JSON to YAML, List Converter, Text to Binary and Text to Unicode. The exact-head Verify completed successfully; these routes must not be duplicated.
- **PR #534** integrated Hash Text, JSON Minify and JSON to XML acceptance plus XML-name handling. Exact candidate validation included 520/520 Chromium tests and responsive artifacts; the subsequent Main smoke and technical crawl are recorded in the SEO checkpoint.
- **PR #535** integrated JSON-to-Code reliability and its shared JSON Workspace Generate Types path. Exact candidate validation included 1,781/1,781 unit tests and 522/522 Chromium tests, with responsive artifact integrity. Generated Java, Go and C# snippets were not separately compiled; do not claim compiler validation.
- Current Main contains the Hash Text, JSON Minify, JSON to XML and JSON to Code E2E source files. The JSON-to-XML root-element and array-item naming controls are also present on Main. These are completed Main changes, not outstanding work on the older P2 WIP branch.

The 522 count is the complete Chromium test count from PR #535's exact Verify run; it is not the number of spec files or routes.

## First source-review target: API Debugger

The keyword map assigns `/api-debugger` the qualitative P1 intent hypothesis `api debug online` (landed title; medium qualitative competition). This is not a search-volume or traffic claim.

The route has meaningful product depth: cURL and OpenAPI/Postman import, query/header/body construction, request sending, structured assertions, local environment variables, saved requests, collections and response inspection. Source inspection shows that requests use the same-origin `/api/apiproxy` relay, while saved state is browser-local. Unit suites already cover the parsing, payload, auth-redaction and runtime helpers.

The existing `src/tools/api-debugger/api-studio.e2e.ts` is a large suite for the separate app-only `/api-studio` route; it does **not** navigate to or directly accept the indexable `/api-debugger/` tool page. Therefore the direct route is a justified browser-acceptance gap despite substantial shared unit coverage.

This batch adds `src/tools/api-debugger/api-debugger.e2e.spec.ts` to the existing Chromium cohort and ownership contract. The cases cover:
1. cURL import populates the request builder without sending a request;
2. a mocked successful request goes only through the same-origin relay, executes a status assertion and renders a response at 320px;
3. unresolved variables fail closed before the relay is called;
4. relay failures are surfaced without a false successful response.

The tests use a mocked first-party relay; they do not make live upstream API requests or record user credentials. The responsive screenshot is a test artifact only. No public copy, SEO metadata, route, title, H1, canonical, robots, sitemap, locale or consent behavior is changed.

## Stale branch and PR reconciliation

- `test/p2-hash-json-converters-mainline-20261213` is **not merge-ready**: GitHub compares it with current Main as 8 commits ahead / 6 behind. The current Main already contains the Hash Text, JSON Minify and JSON-to-XML test/component source files; the relevant blob SHAs match the fetched branch files. Do not merge or recreate the branch's duplicate acceptance work. Review any genuinely unique remaining paths separately before considering them.
- PR #452 (`seo/page-quality-mobile-a11y-2026-12-09`) is a Draft and non-mergeable; its branch is 12 ahead / 61 behind current Main and includes protected locale/page markup. Do not merge it as-is. Only port an independently reviewed, still-relevant fix onto current Main with exact-head validation and the applicable release gate.
- PR #530 remains security-held around the API Debugger Worker CSP. The direct API Debugger route acceptance in this batch does not approve or depend on its CSP proposal; Production CSP remains unchanged.

## Six-video methodology alignment

This inventory follows the six-video integrated method and SEO Growth Engineering Skill rather than counting pages or tests as the SEO objective:

- **Demand/SERP and intent:** use the existing keyword map as qualitative hypotheses; validate current SERP only for a concrete route decision. Never reinterpret priority as volume.
- **URL and content governance:** map each task to the existing canonical route; no new near-duplicate pages. Preserve the S1′ public-copy freeze.
- **Product/content quality:** verify a real user task, input/output, error handling, accessibility, data handling and honest limitations before drafting or changing claims.
- **On-Page and internal discovery:** retain the unified route, metadata and task-cluster sources; do not add arbitrary links or edit locked copy.
- **Technical SEO:** validate rendered pages, canonical/index directives, sitemap parity, links, mobile behavior and exact-release evidence.
- **Trust and iteration:** use source-backed privacy/security facts and useful original examples; never invent reviews, experience, backlinks or performance metrics. Use traffic/analytics only when the owner later authorizes a concrete diagnostic question.

Relevant sources: `docs/seo/methodology/six-video-integrated-methodology-v1.0.md`, `docs/seo/methodology/digdevbox-seo-operating-model-v1.1.md`, `docs/seo/skill/SKILL.md`, `docs/seo/PROFILE.md` and `docs/seo/CONSTRAINTS.md`.

## Validation and release status

The new API Debugger suite is source-authored and wired into the existing Main Verify Chromium command and ownership guard in this PR. Its exact-head CI/Verify results are **pending until the PR workflows finish**; do not treat source review or a passing docs-only Build as browser validation.

No new runner, Playwright project or workflow lane is introduced. Merge only after exact-head CI and independent Verify both finish successfully, GitHub reports the PR mergeable, and the current head SHA is rechecked. Production publication is a separate authorization gate.

No traffic, ranking or analytics data was inspected. No public SEO copy, metadata, routes, indexation policy, consent/CMP, AdSense account, DNS, Cloudflare/Pages setting, Production deployment or paid spend was changed.
