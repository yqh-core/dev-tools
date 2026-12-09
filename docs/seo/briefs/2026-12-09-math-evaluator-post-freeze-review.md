# Math Evaluator — post-freeze product and page-quality review

Status: **PREPARED / NOT AUTHORIZED FOR PAGE-COPY EXECUTION**  
Prepared: 2026-12-09  
Main baseline: `778fc722db4968611a3d565f4d9b4cc14c65ce94`  
Existing canonical URL: https://www.digdevbox.com/math-evaluator/  
Decision: **KEEP THE EXISTING ROUTE; PRODUCT/INTENT VALIDATION FIRST; NO NEW URL**

This is a source-backed preparation record. It does not authorize edits to S1′ protected titles, H1s, descriptions, guide text, examples, FAQs, routes, canonical URLs, robots, Sitemap, application code or production settings.

## 1. Existing keyword-map state

Current keyword-map entry:
- Primary candidate: `math expression evaluator`.
- Candidates: `evaluate math expressions online`, `mathjs calculator`, `scientific expression evaluator`, `online expression calculator`.
- Intent: compute. Priority: P2. Competition: high. Mapping flag: `landed: false`.
- No locked title is stored for this route in the keyword map.

The `landed` field is repository planning state, not Google indexation status. The candidates have no fresh dated SERP, volume, CPC or KD evidence in this brief. Do not promote this P2 opportunity or add pages from lexical similarity alone. A fresh US-English SERP/task-format review is required before changing query ownership, title or page format.

Current English locale title is “Math evaluator”; description is “A calculator for evaluating mathematical expressions. You can use functions like sqrt, cos, sin, abs, etc.” No title change is proposed.

## 2. Verified current product behavior

Main component `src/tools/math-evaluator/math-evaluator.vue` uses `evaluate` from the installed `mathjs` dependency (package declaration `^11.9.1`):
- One multiline expression input.
- Automatic recalculation as the expression changes; there is no separate Evaluate button in the current component.
- Empty/whitespace input produces no result card and no error.
- Successful evaluation renders a Result card with the returned value as text.
- Exceptions produce a generic invalid-expression alert; a later valid expression restores the result.
- The UI shows the expression and final value, not a trace, derivation or graph.

The current guide example is `sqrt(16) + 3 * (2 + 4)`. PR #448's proposed tests also verify `sqrt(81) + abs(-3)` = 12, `sin(pi / 2)` = 1, fractional `2^-2` = 0.25, invalid-input recovery, empty reset and 320px overflow. Those tests are on the PR branch, not Main.

### Confirmed guide/UI mismatch

The current EN guide step says “The result updates live, or after you click evaluate.” The current component has no Evaluate button or click-to-evaluate path: the result updates from the expression value. After S1′ clearance, reconcile the guide with the actual live-computation interaction. Do not add a button just to preserve obsolete wording.

The guide's advice to verify long expressions separately does not mean the product shows intermediate steps. It returns only a final evaluated value.

### Precision and product boundaries

- The guide itself documents IEEE 754 floating-point behavior; for example, `0.1 + 0.2` may display as `0.30000000000000004`.
- Trigonometric functions use radians, consistent with the JavaScript/MathJS convention; the guide explains degree conversion.
- The UI does not implement symbolic simplification, equation solving, graph plotting or step-by-step derivation.
- Do not claim a spreadsheet, JavaScript REPL, CAS, graphing calculator, unit converter or broad scientific computing environment.
- Do not enumerate the entire MathJS function surface from package assumptions or keyword tags. Test any function list against the installed parser.

## 3. Existing guide, cluster and usability gaps

The current EN guide at `/guides/math-evaluator/` contains a short introduction, three steps, one worked expression and three FAQs (function availability, floating-point output, radians/degrees). It has no article-only long-form sections or separate related-notes link in the current guide entry.

The existing task cluster `math` contains `/math-evaluator` and `/percentage-calculator`. Preserve this relationship; do not add unrelated routes by quota.

Current Main usability gap:
- The expression CInputText has a placeholder but no explicit programmatic/native input label.
- The label and browser acceptance are proposed in PR #448 only; they are not Mainline features.

## 4. Intent ownership and NO_BUILD decisions

Keep one existing expression-evaluation URL for the implemented task. Do not create a second generic math calculator page, or graphing/scientific/symbolic-algebra/equation-solver pages without a separately built and tested product and fresh SERP evidence.

“Scientific expression evaluator” is only a candidate phrase in the current mapping; it does not prove that this lightweight expression runner satisfies a full scientific-calculator page format. Product differentiation should be decided before copy expansion.

Decision: product/UX validation first, SERP/task-format review second, content landing only after S1′ clearance. The current P2/high-competition mapping alone does not justify expanding copy or creating pages.

## 5. Post-clearance review questions

After an authoritative S1′ clearance record exists:
- Does the first screen explain that the result updates automatically?
- Is the expression field visibly and programmatically labeled, keyboard-operable and announced correctly by screen readers?
- Are empty input, invalid expression, recovery and fractional output states distinguishable?
- Are radians and floating-point representation explained accurately?
- Does the guide avoid promising a nonexistent Evaluate button or calculation trace?
- Is any function list based on tested parser support?
- Is the 320px layout usable without horizontal overflow?
- Does the page remain a single final-value expression evaluator, or has a separate product decision genuinely expanded the scope?

## 6. Release-held accessibility proposal

PR #448 (“a11y(math): add Math Evaluator browser acceptance”):
- Exact historical head: `c387eee2b7ce293052b0cbad8bda5a1900ccbc70`.
- Exact-head CI #48229053598: SUCCESS; Verify #48229053610: SUCCESS.
- Adds a visible/programmatic “Math expression” label and browser acceptance for common functions/constants, invalid feedback/recovery, fractional values, empty reset and 320px overflow.
- Changes rendered Vue markup and Verify workflow selection. Its base is `42f50f87698a7b4694f05a56aad3a5aea7650533`; it is now 2 commits ahead / 6 behind current Main and diverged. GitHub reports it non-mergeable.
- Treat it as **release-held / not integrated**. Reuse requires conflict-aware rebase, workflow-diff review, fresh exact-head CI/Verify and the separate rendered-markup/Production release decision.

## 7. Execution gate

1. Confirm authoritative S1′ clearance before editing protected copy.
2. Inspect the real rendered route and actual expression/error/result states.
3. Reconcile the “click evaluate” wording with live computation.
4. Validate accessibility label, focus, keyboard, error announcement and 320px layout; reuse PR #448 only after safe rebase and separate release approval.
5. Re-check the current SERP task/page format before changing keyword ownership or title.
6. Keep the single canonical route unless a genuinely distinct intent and separately implemented product are proven.
7. Re-run exact-head CI/Verify, browser E2E, generated HTML, canonical, robots, Sitemap and internal-link gates.
8. Keep merge and Production publication as separate decisions.

## 8. Source references

- Main baseline: `778fc722db4968611a3d565f4d9b4cc14c65ce94`.
- UI component: `src/tools/math-evaluator/math-evaluator.vue` — SHA `51327addbc41af8f5149e4fe46a4b2c4d21db49f`.
- Tool registration / function keyword tags: `src/tools/math-evaluator/index.ts` — SHA `eb4290ba42acd23d66ce3ffec0b3bac08c89c43e`.
- English locale: `locales/en.yml` — SHA `6913fbebbd94d0400c65af515bba82eff1facddf`.
- Guide data: `src/tools/guides.en.ts` — SHA `7a0440d8cf5dc2374a40fb072c4db27fc8e5dcc9`.
- Keyword map: `src/seo/keyword-map.ts` — SHA `e43eb2fca9b5e53dc1acfee557d7fdd104af1674`.
- Task clusters: `src/seo/clusters.ts` — SHA `ee18257ac6a863e76a4ae387e17a8dcbed81fd46`.
- Proposed browser tests: PR #448 file `src/tools/math-evaluator/math-evaluator.e2e.spec.ts`, branch-only SHA `f9ae499917c4019ef9d76c1d5eae710a40a74a03`.

No protected copy, title, keyword-map entry, cluster, route, canonical, robots, Sitemap, application code, analytics/consent or production setting changed.
