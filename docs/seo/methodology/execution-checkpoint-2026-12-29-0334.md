# DigDevBox Main SEO execution checkpoint — 2026-12-29 03:34 +08

## Scope and evidence boundary

- Scope remains the DigDevBox main site only: `yqh-core/dev-tools` / `https://www.digdevbox.com/`.
- Current Main at checkpoint creation: `8d8bde0edb730d03e424866c0b17846da24ae4c0`.
- P0-G Basic Auth Generator is integrated by PR #704 at product merge SHA `764aa41ef1290418c2751561dbf3d3df1b588a33`; the latest Main commit is a subsequent SEO documentation sync. Exact-head CI #52366874811 and Verify #52366874850 succeeded on PR #704 head `b3b0e1e903d8043b7b9d4b8a7148384178baed50`.
- PR #708 is closed, unmerged and redundant; it duplicates the already-integrated P0-G patch. Do not reuse its checks or reopen it.
- P0-F Regex Tester is merged. Batch 0 / Issue #622 remains closed within its documented technical acceptance scope.
- The accepted Production application marker previously recorded in the operating docs remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`. No deployment or Google Search impact is inferred from the P0-G merge or documentation commits.

## P0-H Safe Links — source review and decision

Reviewed the current Main implementation:
- `src/tools/safelink-decoder/safelink-decoder.service.ts`
- `src/tools/safelink-decoder/safelink-decoder.service.test.ts`
- `src/tools/safelink-decoder/safelink-decoder.vue`
- `src/tools/safelink-decoder/safelink-decoder.e2e.spec.ts`

Verified current strengths:
- Strict Outlook Safe Links host suffix validation, HTTPS wrapper enforcement, HTTP(S)-only destinations and a five-wrapper nesting limit.
- Existing one-wrapper-per-line batch mode, original line numbers, row-level failure isolation, destination scheme/host/depth context, successful-only copy.
- Browser-local decoding; existing E2E asserts wrapper and destination URLs are never requested, and decoded URLs are not rendered as links.
- Explicit user-facing disclosure that decoding does not fetch, open, scan or certify a destination and does not replace/bypass Microsoft Safe Links protection.

Observed user-task gap:
- The existing batch workflow requires users to manually extract links from copied email bodies or raw message source.
- Public competitor examples (The Hacker Room and beamzer/safelinks) demonstrate whole-message extraction. This is evidence of a workflow pattern, not proof of ratings or broad user demand.
- The relevant user problem is reducing manual extraction while retaining safe, local-only decoding.

Decision: **DIFFERENTIATE — proceed with a narrowly bounded whole-message text extraction feature after the acceptance tests below are implemented.** Keep the existing line-based workflow and single-link workflow unchanged.

Implementation contract:
1. Treat pasted plain text and pasted HTML source strictly as inert text. Never parse or render active HTML, load images/scripts, resolve redirects, navigate, fetch any wrapper or destination, or send content to an external service.
2. Extract only candidate URLs whose parsed hostname is an actual Outlook Safe Links host under `*.safelinks.protection.outlook.com`; feed each candidate through the existing decoder and its existing validation.
3. Preserve source order, duplicates, source line, column and source offset. Do not silently deduplicate.
4. Keep invalid extracted rows visible and isolated. Do not turn decoded destinations into clickable links.
5. Bound input size, candidate URL length and result count to avoid pathological pasted messages; disclose limits in the UI.
6. Preserve existing warnings verbatim in meaning: a decoded URL is not a safety verdict and does not disable or bypass Safe Links.
7. No new route, no new paid feature, no telemetry, no account, no upload, no server API, no generic URL-expansion claims.

Required tests before merge:
- Plain text and pasted HTML source with Safe Links in href attributes (source remains inert).
- Quoted/forwarded messages, multiple links on one line, mixed line endings, punctuation and balanced/unbalanced trailing brackets.
- HTML-escaped `&amp;`, URL-encoded query ampersands, nested wrappers, duplicates and stable source positions.
- Malformed, over-limit and non-Outlook URLs; HTTP wrapper rejection; invalid destination rejection; row-level isolation.
- E2E network interception proving no wrapper/destination request, no navigation and no active HTML execution.
- Keyboard and screen-reader labels/status, 320px and 390px layouts, successful-only copy and stale-result invalidation.
- Focused unit/E2E checks and exact-head repository CI/Verify must pass before merge. Do not claim validation until observed.

## Google Search guidance reviewed 2026-12-29

- Official Search Central update log: https://developers.google.com/search/updates
- 2026-12-07 sitemap guidance migration reiterates that `lastmod` must be accurate and reflect significant page changes; a timestamp containing time needs a timezone offset. Keep the current no-`lastmod` generator until a verifiable significant-change timestamp exists.
- 2026-11-27 404 guidance warns against redirecting unrelated missing URLs to the homepage. Preserve intentional 404/410 behavior and sitemap cleanup for removed URLs.
- 2026-12-02 AI documentation consolidation does not justify a parallel AI-only SEO system. No `llms.txt` deliverable is warranted.
- The Dec 22 Search Central Community discussion on templated tool pages is anecdotal, but reinforces a useful product test: each route must solve a distinct task with demonstrable correctness, examples, edge cases and workflow value. Do not expand pages or add copy to hit word counts.
- Preserve S1–S12 / S1′ freezes, current route architecture, canonical rules and sitemap policy. Do not change titles, H1, metadata, FAQs, URLs, locales or keyword maps in this batch.

## WSL and execution constraints

- The connected `yqh-core` repository inventory and owner-scoped WSL repository search did not identify the separately described open-source WSL repository. Exact repository URL is still required before inspection or use.
- The private `yqh-core/digimg` runner is DigImg-scoped and must not be reused for DigDevBox.
- WSL local validation cannot create GitHub-hosted required checks or bypass GitHub API/secondary limits, artifact quotas or service restrictions. No runner/workflow migration or local WSL execution is claimed.
- Do not repeat previously blocked Actions validations or dispatch duplicate runs. Any new product batch remains subject to exact-head acceptance.

## Commercialization and privacy

- All user-facing tools remain free and browser-local where currently designed; organic search remains the acquisition strategy.
- Future affiliate/referral/qualified-lead programs must be relevant, clearly disclosed, optional and user-initiated. Any lead form must state recipient, purpose and fields. Never sell or forward text, credentials, URLs or other inputs pasted into free tools.
- AdSense remains blocked/unknown under its existing owner-evidence gate; no review request or ad/consent change is authorized here.

## Not accessed

No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue data was accessed.
