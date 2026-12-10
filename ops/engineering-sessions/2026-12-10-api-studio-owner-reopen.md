# Engineering session — 2026-12-10 API Studio owner-directed continuation

## Decision and scope
The current owner execution instruction explicitly re-prioritizes API Studio as the highest product priority. This explicitly reopens the 2026-12-03 Main FROZEN decision. This session records authorization and sequencing only; it does not claim a product implementation or Production change.

## Exact repository state
- Repository: yqh-core/dev-tools
- Main SHA: 974c97a94450c6238d4ca02843e262a1fefa8ac6
- Current Main push CI: #48558669820 SUCCESS
- Current Main Verify: #48558669790 SUCCESS
- Active unrelated product-code WIP: PR #504, head e1502a97e390465426668dfc77d22725e84548cc; CI #48570117111 SUCCESS; Verify #48570117283 IN_PROGRESS at inspection.
- Prior API Studio docs PR #479: candidate 72a33a9a1c4e4f2422324cc2c733943f9a3f3356; CI #48325266636 SUCCESS; Verify #48325266704 SUCCESS; CoderKit Preview deployed. Compare against current Main: DIVERGED, ahead_by=1, behind_by=16, merge base d1bf588694b59a88704976b0568435b17e860536. Do not merge or reuse this stale tree.
- Automation: last_run.id 70a89a59-1240-8322-a35a-c934ece189fc, recorded_status IN_PROGRESS; latest_result.run_id 7cdf767b-1a40-832f-8675-bcaf0b422af8. IDs differ; latest_result is prior-run history, not a deliverable for this execution.

## Source evidence
- Current src/tools/api-debugger/environments.ts blob: 2a349f53572c46e039e52aac5242e2546f7cf54f.
- Current src/tools/api-debugger/backup.ts blob: ff30380a62fda7557380bd2f95b13499fbad596b.
- Current docs/api-studio/PM_SUPPORT_MATRIX.md blob: 1d5d4bf6e65a3e42c85547be62d261b1f8f060da.
- Confirmed model: Environment, Collection and Global resolution exists; variable enabled/type metadata is stored per scope/environment; however Collection value and metadata maps are still workspace-wide, not keyed by Collection ID. Postman Collection variable[] isolation is therefore not delivered. Do not overstate this as a defect in already-shipped Environment metadata.
- Backup format is v5 and explicitly supports v1–v4 restore. Any future storage migration must preserve old restore behavior and avoid duplicating old shared Collection values into every Collection.

## Release / safety boundaries
- No local checkout or Windows runtime was used; no local tests ran.
- No API Studio code, tests, Relay, Cloudflare, account, DNS, secrets or Production configuration changed.
- PR #504 must reach terminal Verify and be resolved before opening a second code WIP.
- After that, run a focused API Studio source/test/Production journey audit, select one reproducible task friction, and deliver one complete vertical slice. Preserve explicit-Send-only network behavior, local-first/no-account use, immutable response attempts, redaction, and fail-closed unsupported pm.* APIs.
- Issue #221 owner gates remain closed. No load testing, multi-IP tests, quota experiments or cross-product Relay activation.

## Lesson
A successful CI/Verify pair and Preview on a docs branch are not sufficient when that branch has diverged substantially from Main. Compare the exact base/head graph before any merge decision. Also distinguish per-variable metadata from per-Collection-ID isolation in technical descriptions.

## One next action
Finish PR #504's exact-head Verify and resolve that WIP; then resume the authorized API Studio audit from the latest Main SHA.
