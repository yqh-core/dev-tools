# Existing-tool mobile accessibility checkpoint — 2026-12-14

**Repository:** `yqh-core/dev-tools`  
**Main baseline:** `0b5bbcdbae5d9d7e8433ceb024f4bcdffeaacef6`  
**Candidate:** [PR #556](https://github.com/yqh-core/dev-tools/pull/556), branch `seo/existing-tool-mobile-a11y-2026-12-14`  
**Scope:** existing canonical routes only: `/math-evaluator/`, `/numeronym-generator/`, `/text-statistics/` and `/eta-calculator/`.

## What changed

- Math Evaluator receives a visible, programmatically associated input label; its existing browser assertions now use the accessible name.
- Numeronym Generator receives an accessible textarea name, named reference/batch tables, column-header scopes and local horizontal scrolling.
- Text Statistics receives a native textarea label, a named top-terms table, scoped headers and local horizontal scrolling.
- ETA Calculator's optional pause input is constrained to the available width; browser acceptance covers the observed-pace, weekday-schedule and deadline state at 320px.
- No route, page title, H1, meta description, keyword ownership, guide content, canonical, robots, Sitemap, locale URL, structured data, public disclosure or monetization model is changed.

## Exact-head validation reconciliation

The initial PR head `c9ad16e014cb994ffd46585abe074cf3366cb5cc` produced:
- CI run [#49263650033](https://github.com/yqh-core/dev-tools/actions/runs/49263650033): **SUCCESS**.
- Independent Verify run [#49263650035](https://github.com/yqh-core/dev-tools/actions/runs/49263650035): **FAILURE**.
- Main validation completed dependency install, SEO prechecks, typecheck/build and Chromium setup. The Chromium cohort reported **540 passed / 1 failed**.
- The only failed test was the new Numeronym Generator 390px/320px batch-table column-scope assertion. The assertion passed a pending `evaluateAll()` Promise to synchronous `toBe(true)`, rather than awaiting the boolean result. The reference-table assertion in the same test already used the correct ordering.

The test-only correction now awaits `evaluateAll()` before asserting the returned boolean. No product runtime behavior was changed by this correction.

**Release state:** exact-head CI and Verify for the corrected branch are pending. The previous Verify failure is not a pass and must not be reused. Do not merge or publish until the corrected exact head is validated under the repository's normal gates. No manual workflow dispatch or duplicate rerun was initiated by this checkpoint.

## SEO and commercialization boundaries

- This is existing-page accessibility and responsive task usability work, not a new SEO subsystem or page-expansion batch.
- Preserve the English-first, single-URL indexation model and the S1′ public-copy freeze. Do not use this PR to rewrite protected titles, H1s, descriptions, FAQs, examples or About/FAQ/Privacy disclosures.
- All DigDevBox products and user-facing capabilities remain free. Organic Search is the planned discovery channel; AdSense is the intended publisher-revenue path only after the property's actual approval, policy and consent/CMP requirements are evidenced.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196). Current owner-side Sites approval and ads.txt status, Policy Center including Regulatory/TCF issues, and Privacy & Messaging / certified CMP configuration are not available in the repository. The analytics-only consent prompt is not an AdSense CMP.
- No ad placement, Auto ads, AdSense review request, account change, CMP/consent change, DNS/Cloudflare/Production setting or paid spend was made.
- No traffic, GSC, GA4 event data, Bing performance, rankings, ad metrics or revenue data was accessed.

## Next execution order

1. Complete the corrected exact-head validation for PR #556 without manual duplicate dispatch; retain the production-release boundary.
2. Continue the Issue #64 source-led transitive runtime/third-party dependency review to close the known gap in the 121-route data-flow inventory. Record unknown production flags, provider logging and retention as UNKNOWN until owner/platform evidence exists.
3. Continue Issue #195 only with exact Production response-origin and CSP consumer/browser-compatibility evidence. Do not weaken CSP or remove static Pages CORS headers by heuristic.
4. Continue Issue #259 only for current, route-attributed, actionable findings. Do not patch noindex legacy pages or unattributed crawler aggregates.
5. Keep AdSense owner evidence under Issue #196; do not treat public ads.txt or empty reporting rows as approval.

This checkpoint is source/repository evidence only. It does not claim a Production deployment, indexing, ranking, traffic or revenue outcome.


## Mainline reconciliation — 2026-12-14

The original PR #556 corrected head `3106d7667a7046e829902065648a4dbc2ac7a1b4` completed generic CI [#49294069645](https://github.com/yqh-core/dev-tools/actions/runs/49294069645) and independent Verify [#49294069792](https://github.com/yqh-core/dev-tools/actions/runs/49294069792) successfully. Cloudflare deployed the exact head to Preview, not Production. The old PR branch subsequently diverged from Main while #557, #558 and #559 merged; resolving the shared README alone did not make the old PR mergeable. 

The same four-route changes, locale labels, E2E additions and original checkpoint are preserved on clean Mainline branch `seo/existing-tool-mobile-a11y-mainline-2026-12-14`, based on Main `3a8f101938bbfcdcd6570ca25837d0add644bc42`. This successor must receive its own exact-head CI and Verify after the new PR is opened. The old PR #556 is historical / superseded; no Production release is claimed.