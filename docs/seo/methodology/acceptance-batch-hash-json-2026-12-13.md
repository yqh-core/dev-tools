# P2 existing-route browser acceptance batch — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Main base:** `3a052e4112a25a618e6054203cc86f748bdcb3f6`  
**Working branch:** `test/p2-hash-json-converter-acceptance-20261213`  
**Code/test wiring commit:** `fcf63d8221c53f3fdd5a4a20374a0674e9ad2a53` (later commits on this branch add only the SEO continuity records)  
**Status:** source/test changes committed on a working branch; not opened as a PR, not merged, not validated by CI or a browser run.

## Scope

Add a cohesive acceptance batch for three existing canonical tools only:

- `/hash-text/`
- `/json-minify/`
- `/json-to-xml/`

No route, page, guide, keyword-map record, title, description, H1, example copy, canonical, robots, Sitemap, locale-indexation or consent change is included.

## Changes staged on the branch

### Hash Text

- Added stable `data-test-id` selectors to the existing per-algorithm digest fields (`hash-text-md5`, `hash-text-sha256`, etc.). The existing MD5 (16) selector remains unchanged.
- Added four browser tests: known MD5/SHA-256 vectors for `abc`; Hex case switching and the established MD5 (16) slice; Base64/Base64url output and hiding Hex-only controls; 128-bit Binary output and 320px no-overflow screenshot.
- The test uses only the fixed public reference string `abc`; the responsive screenshot can display that fixture and its deterministic digest. No user-provided content or personal data is captured or uploaded.

### JSON Minify

- Added four browser tests: JSON5 syntax to compact strict JSON; malformed-input feedback and recovery; empty-input output cleanup; registered `minified.json` download; and 320px fit.
- The existing parser and UI are unchanged.

### JSON to XML

- Added five browser tests: nested element conversion; XML attribute/text escaping; repeated array item serialization; invalid JSON feedback and recovery; registered `converted.xml` download; and 320px fit.
- The existing converter implementation and protected public wording are unchanged.
- **SEO copy/product mismatch recorded, not edited:** English locale description claims root-element and array-item naming controls and a preview. Current `json-to-xml.vue` only delegates to the generic `FormatTransformer` and does not expose those naming controls. The S1′ freeze remains active, so the description is not changed in this batch; schedule a separately approved full product/copy correction rather than leaving this claim undocumented.

### Existing validation integration

- Added all three spec paths exactly once to the existing Main Verify Chromium command.
- Added all three paths exactly once to `mainSpecs` in `scripts/workflow-validation-ownership.check.mjs`, so the current validation-ownership contract checks that these tests stay in the Main lane and execute once.
- Added one grouped responsive artifact `hash-json-converters-responsive` and its three named screenshot paths; registered the artifact in `mainArtifacts` and the ownership checks.
- No workflow, job, runner, Playwright project or validation lane was added.

## Static source reconciliation

A read-only branch fetch confirmed:

- Each new spec path appears exactly once in `.github/workflows/verify.yml`.
- Each new spec path appears exactly once in `mainSpecs`.
- The grouped artifact name appears in both Verify and `mainArtifacts`.
- All three expected screenshot paths are present in the Verify upload block.
- The branch contains no edits to SEO route inventory, keyword map, public localization copy, canonical/robots/Sitemap or CSP/consent settings.

These are source-level wiring checks, **not** test execution or validation success.

## Validation and billing boundary

- No unit tests, lint, typecheck, build or Playwright run was executed for this batch.
- The last owner-reported Actions billing snapshot remains the one recorded in the main execution checkpoint: included compute at $12/$12, five $0 “Usage blocked” budgets and a job-start message about recent payment failure or spending-limit requirements. No owner confirmation that this account/billing block has been resolved has been received in this conversation.
- Do not dispatch, rerun or poll CI/Verify merely to check billing. Keep this branch as a prepared WIP; open the PR and run one consolidated exact-head validation after the owner confirms the billing block is resolved.
- Do not describe these three specs as passing or merged. Main remains `3a052e4112a25a618e6054203cc86f748bdcb3f6` until an independently validated change is integrated.

## Commercialization decision

No monetization behavior changes in this batch. JSON Workspace remains entirely free, local-first and no-account; API Studio team packaging is still deferred; AdSense remains BLOCKED/UNKNOWN pending owner-side Sites, ads.txt, Policy Center and Privacy & Messaging / certified TCF CMP evidence. No price, paywall, account, remote storage, payment, partner or revenue claim is introduced.
