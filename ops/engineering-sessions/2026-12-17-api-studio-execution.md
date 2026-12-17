# API Studio execution checkpoint — 2026-12-17

## Live repository baseline

- Main before this checkpoint: `cbcec7d3765f1d8a13d86d250dbb90db3ef932d4`.
- Main CI: run `50072313335`, terminal SUCCESS.
- Main Verify: run `50072313216`, terminal SUCCESS.
- Main application/Production deployment reference in the current Mainline pointer: `9afef01cb8bcc0803a428f81919ef2ff628c07ed`; this is a separate deployed application revision from the docs/control commit above.
- Current Production crawl on `9afef01` is NOT accepted: Issue #617 records one first-party JavaScript asset 404. Do not treat this as an API Studio defect or as a reason to change API Studio.

## Automation reconciliation

- Product Execution automation ID: `6b07931a698c8191a5a948c912d627ba`.
- Current run ID `117befe2-ca08-8324-bddf-4488da7f40a4` is recorded `in_progress`; the latest published result belongs to the previous run `100f3777-a6a4-8332-a2a0-6433728cef9a`. The previous result is historical and was not attributed to this run.
- No automation settings were changed.

## Active repository work / release boundary

- PR #619 is the current unrelated Main production-test/workflow candidate for Issue #617. It is not API Studio product implementation.
- Candidate mentioned in the latest PR conversation: `276807dac43e8cfee4f93f24f93ce0dcbc0b6fd6`; a later Cloudflare Preview comment identifies commit `df541cec9035082025f0b12857dec445c2fa5d8f`.
- PR #619 Preview was reported successful at `df541ce`; this is Preview only.
- CI run `50074172977` for `276807d` failed in the existing post-deploy workflow contract test: `scripts/post-deploy-workflow.test.mjs` expected the production browser job to checkout `deploy_sha`, while the new design deliberately checks out `current_main_sha` for test-harness specs. 168 test files / 1,914 tests passed; one contract test failed. The exact failure was inspected once.
- Verify run `50074172727` was cancelled. Later candidate runs `50078620867` (CI) and `50078620832` (Verify) for `df541ce` were also cancelled. No exact-head terminal-success pair was established. Do not merge based on the Preview comment.
- PR #619 changes workflow/test/acceptance files, not API Studio application code. Keep it separate; do not open another shared workflow PR.

## API Studio source evidence at Main `cbcec7d`

- `src/tools/api-debugger/environments.ts`, blob `2a349f53572c46e039e52aac5242e2546f7cf54f`: collection values and metadata are still represented as one optional workspace-level `collection` map / metadata map. They are not keyed by Collection ID.
- `src/tools/api-debugger/collection.ts`, blob `c639cdda89f9de10ab451331f8947f2fffd69989`: tree import/export preserves nested folders and stable node IDs; flat legacy import/export remains a separate compatibility path.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md`, blob `72eec0f511cd03394ce4ea25ad351178ffacad00`: Postman Collection `variable[]` remains UNSUPPORTED pending collection identity.
- `docs/api-studio/PM_SUPPORT_MATRIX.md`, blob `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`: `pm.collectionVariables` is supported for the current collection layer; unlisted APIs remain fail-closed. This matrix was reread; no scripting changes were made.

## Decision and next action

The collection identity / scoped-variable correctness slice remains valid and unimplemented. Preserve the distinction between a Collection tree (already exists) and per-Collection variable values/metadata (still workspace-global). Do not silently merge colliding same-name variables.

Acceptance remains: same-name/different-value collision across two Collections; nested Folder ownership; shared resolver across explicit Send and ordered Runner; pm.collectionVariables bound to the active Collection without expanding unsupported pm.* APIs; Postman v2.1 variable import/export with explicit conflict behavior; backup v1-v5 migration; disabled/secret metadata and safe export; passive setup/import/preview/navigation with zero Relay calls; focused desktop/mobile browser coverage.

Execution limitation: GitHub source/API access was available, but no checkout/runtime was available to edit and run the complete implementation/test batch. No API Studio code was changed, no local tests were run, and no new API Studio Preview or Production acceptance is claimed.

**Single next action:** reconcile PR #619 to terminal exact-head CI/Verify/Preview and its Issue #617 production acceptance first; then obtain a runnable current-Main checkout and implement the complete Collection identity/scoped-variable vertical slice in one code/test/help/docs batch.