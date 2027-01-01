# JSON Formatter competitor and task-gap review

> Date: 2027-01-01 18:57 +08  
> Scope: DigDevBox Main only. Research/preparation; no application, public-copy, route, metadata, Production, consent, ads, tracking or partner changes. No traffic, GSC, GA4, ranking, search-volume or revenue data accessed.

## Decision

Do not add a new JSON route or copy competitor feature lists. The highest-value differentiation is **predictable behavior + transparent data handling + fast completion of the common format/validate/copy task**, with deeper inspection delegated through existing JSON Workspace / Diff destinations.

This is a research brief, not implementation acceptance. The integrated #787 source-to-UX/privacy/regression gate and formal S1–S12 / S1′ copy clearance still apply before any related public copy or persistence behavior changes.

## DigDevBox source facts (current Main)

Source: src/tools/json-viewer/json-viewer.vue (blob 67ce4ea21daf69e0b786e4131aa28aebd8a63a74).

- The parser uses JSON5, not strict RFC JSON parsing alone.
- The output is produced by the existing formatter and is presented as a copyable JSON result.
- Key sorting is enabled by default (sortKeys = true); indentation defaults to 3.
- Raw input, indentation and sort preference persist through browser localStorage keys json-prettify:raw-json, json-prettify:indent-size and json-prettify:sort-keys.
- The UI labels the input “Your raw JSON” and the output “Prettified version of your JSON”. These labels alone do not explain JSON5 acceptance, output normalization, sorting semantics or persistence.
- This confirms the #787 privacy/persistence work is a prerequisite, not a cosmetic follow-up.

Do not assume that a browser-local operation means no data is stored: localStorage persistence and server transmission are separate behaviors. Do not describe key sorting as a neutral formatting-only change when it changes key order.

## Competitor evidence

### Directly verified competitor product claims

1. **JSONLint** publishes browser-side format/validate/minify workflows, keyboard shortcuts, optional key sorting, line/column diagnostics, multi-error feedback, tree viewing, JSONPath and comparison as adjacent tools. Its editor page also advertises interactive tree editing, search, file import/export and client-side processing.  
   Sources: [JSONLint formatter](https://jsonlint.com/json-formatter), [JSONLint editor](https://jsonlint.com/json-editor), [JSONLint validator](https://jsonlint.com/).

2. **Code Beautify** publishes a broader JSON viewer workflow: beautify, tree view, minify, validate, XML/CSV conversion, file upload, download and Save & Share. Its own page documents loading a JSON URL and an optional big-number mode.  
   Source: [Code Beautify JSON Viewer](https://cdn-2.codebeautify.org/jsonviewer).

3. Feature breadth is not automatically better UX. A comparison article describes the trade-off between JSON Editor Online's deep tree editing and a simpler paste/validate flow; treat this as third-party commentary, not independent usability testing.  
   Source: [DevPlaybook comparison](https://devplaybook.cc/blog/best-json-validators-online-free-comparison-2026/).

### Community signals (low confidence; do not generalize)

- A November 2026 Reddit post by a competing tool author describes testing eight formatters and argues that the main privacy risk can arise in Save/Share features and third-party page dependencies rather than the Format button itself. A commenter recommends testing input-time/autosave requests as well as button-triggered requests, and distinguishing offline capability from privacy-policy claims. The author has a commercial interest and the test is not an independent audit of every tool.  
  Source: [Reddit: tested eight JSON formatters](https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/).

- A March 2026 Reddit thread lists user-requested attributes such as fast formatting, precise malformed-input feedback, readable deep tree navigation, local processing and low-friction use. It is a small self-selected discussion, not representative survey data.  
  Source: [Reddit: JSON formatter workflow preferences](https://www.reddit.com/r/SideProject/comments/1rtb0g6).

### Repeated task-level needs supported by the above evidence

- **Find and fix errors quickly:** actionable location (line/column), understandable error text, and no silent rewrite of invalid input.
- **Preserve user intent:** strict JSON vs JSON5 input must be explicit; output normalization and key sorting must be predictable and controllable.
- **Trust the data boundary:** state what stays in memory, what persists locally, and what (if anything) is sent over the network; make clearing persistent data easy.
- **Handle real developer workflows:** fast format/minify/copy first; tree/search/diff/schema/query as optional deeper workflows.
- **Avoid friction:** clear primary actions, keyboard access, mobile-safe controls, and useful behavior on large/deep documents.

These are hypotheses to validate against the existing product and test fixtures, not claims about market-wide user preference.

## Recommended implementation sequence (existing routes only)

### Gate 0 — complete #787 as one integrated batch

- Finish the complete source inventory of local persistence, network relays and one-time handoffs.
- Provide obvious clear/reset controls for the formatter's persisted input and preferences, without deleting unrelated site state.
- Align EN/ZH policy and point-of-use disclosures with actual behavior only after formal copy clearance.
- Add regression tests that fail on persistence-key drift and verify clear/reset behavior.
- Keep plaintext/local browser storage distinct from server transmission; never claim encryption where none exists.

### Gate 1 — JSON Formatter product-truth and task completion

After Gate 0 and its release/copy approvals:

- Add a concise, accurate input-mode hint: JSON5-compatible input acceptance and standard JSON output, only if the current parser/output behavior remains verified.
- Make sorting behavior explicit and user-controlled; default changes require compatibility review because current default is enabled.
- Improve parse diagnostics only where source/tests demonstrate a gap; preserve exact line/column evidence and do not promise multi-error recovery if the parser cannot provide it.
- Keep the quick path visually dominant: input → format/validate → copy/download. Do not add competing panels that slow the common task.
- Link to existing JSON Workspace for tree/query/schema/transform and existing JSON Diff for comparisons; do not clone those features into a new route.
- Add focused tests for JSON5 edge cases, unsafe numeric precision, sorting, output normalization, keyboard operation, mobile layout and large/deep inputs. Benchmark locally before setting any size/performance promise.

### Gate 2 — trust and quality proof

- Verify input-time, idle, format, copy, download and reset network behavior with a synthetic marker; never use real secrets as test data.
- Document the exact privacy boundary in source-linked tests and UI copy after clearance.
- Capture repeatable local WSL2 build/test evidence using the Main runbook. Owner-local execution must not be represented as a GitHub status check or API-quota bypass.

## SEO implications

- Keep the existing canonical route and keyword mapping; no new keyword-variant pages.
- Strengthen the existing page only when the product behavior and acceptance tests genuinely improve.
- Ensure the static rendered explanation accurately describes the live tool and contains crawlable links to the related existing workflows.
- Do not add unsupported FAQ/schema, llms.txt, arbitrary freshness dates, or keyword-density copy.
- The page's differentiator should be evidenced by the actual workflow and transparent behavior, not comparative superlatives.

## Evidence and confidence

| Finding | Evidence type | Confidence | Use |
|---|---|---:|---|
| Current parser accepts JSON5; three localStorage keys persist input/settings; sorting defaults on | Main source code | High | Must be addressed by #787 / tests |
| JSONLint offers diagnostics, editor/tree and adjacent tools | Competitor's own published pages | High for advertised features; not independent quality proof | Benchmark task coverage |
| Code Beautify offers tree, conversion, file and Save/Share workflows | Competitor's own published page | High for advertised features | Benchmark task coverage |
| Privacy, ads, third-party dependencies and idle/autosave behavior concern users | Small Reddit discussions, including competitor authors | Low–medium | Hypothesis only; verify locally |
| Faster, clearer, local-first formatter can differentiate DigDevBox | Synthesis | Medium | Product direction, not a measured outcome |

## Sources

- Google sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google crawling/indexing FAQ: https://developers.google.com/search/help/crawling-index-faq
- JSONLint: https://jsonlint.com/json-formatter ; https://jsonlint.com/json-editor
- Code Beautify: https://cdn-2.codebeautify.org/jsonviewer
- Reddit community threads: https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/ ; https://www.reddit.com/r/SideProject/comments/1rtb0g6

## Explicit non-changes

No application code, tests, public/legal copy, SEO metadata, route, canonical, robots, sitemap, Production, Cloudflare, consent, AdSense, affiliate application, tracking link, lead form, partner outreach or user-data transfer changed in this research checkpoint.
