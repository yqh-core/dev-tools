# Parallel CI benchmark and portfolio backlog scan — 2026-12-02

**Repository:** `yqh-core/dev-tools`  
**Main at session start:** `597f6e129f95ff7fdd57e7874101ac8308b1d6b3`  
**Main after workflow merge:** `9e323f58036c6d139a433bee4097262533f15ef3`

## 1. Exact PR #392 result

- PR: https://github.com/yqh-core/dev-tools/pull/392
- Exact tested head: `47ba84980a17e272e4c24d6bd31554fb58af0928`
- Squash merge: `9e323f58036c6d139a433bee4097262533f15ef3`
- CI #46792914845 SUCCESS.
- Verify #46792914871 SUCCESS: Main lane, API Studio lane and final fail-closed aggregate SUCCESS.
- CoderKit Pages Preview and API Studio Pages Preview SUCCESS.
- Main lane retained all 23 E2E entries and 11 diagnostic artifact groups. API Studio retained independent build/E2E/artifacts.
- Job-level event guard avoids Production detector allocation for PR / failed/non-Main Verify; successful Main push and manual dispatch remain supported, with downstream release gates intact.

## 2. CI measurement

- CI classifier 7s + CI 166s.
- Verify classifier 5s + API Studio 123s + Main 380s + aggregate 5s.
- Combined runner time: **686 runner-seconds**.
- CI/Verify path: **396s** from 02:09:41Z to 02:16:17Z.
- Cloudflare Previews finished at 02:18:07Z; provider readiness is separate from runner compute.
- Queue wait observed: 0s.

Historical PR #388: CI 168s + Verify 679s = **847 runner-seconds**, ~725s path, queue wait near 0. Directional delta: 161 fewer runner-seconds (~19%), 329s shorter CI/Verify path (~45%). One sample each; no p50/p95 claim.

## 3. Merge checks

- Main merge SHA `9e323f58036c6d139a433bee4097262533f15ef3`.
- CI #46794089072 reused exact PR tree and skipped duplicate heavy validation.
- Verify #46794089112 reused the tree, skipped product lanes and passed the aggregate.
- At last check, Main wait-for-deploy / production smoke and API Studio Pages merge check remained in progress. No new application Production release is claimed from this workflow-only merge.

## 4. Product / portfolio queue

### API Studio (#303)
Shipped: request editor, Collections/Folders, Environments, auth, scripts/assertions, ordered Runner, imports/exports, safe OpenAPI refresh, history/backup, Body / Headers / Tests inspector and guides. Remaining acceptance path joins environment/base URL setup → nested ordered requests → Runner → FAIL / NOT SENT comprehension → repair and deliberate rerun. Subflows are separately tested; no bug is claimed until the joined fixture reproduces friction. Preserve local-first, explicit-run-only, redaction and Relay gates.

### Main HTTP Status Checker (#393)
Current function: HEAD first, GET only when HEAD fetch throws, up to three followed redirects, target revalidation on every hop. Only final response exposed; Set-Cookie omitted, headers capped at 60. Existing tests cover 404, GET fallback, 405, relative redirect, private redirect rejection, cap, partial result and transport error. Competitor translation: single-URL redirect trace + truthful Edge check time, not bulk scanning/page-load measurement/monitoring. Preserve SSRF and method semantics.

### Homepage
Five groups API / JSON / JWT / Conversion / Network are E2E locked. API Studio full-workspace flagship; API Debugger quick one request. Keep /tools; no duplicate Popular.

### Forge Notes
Main `69a4b7f25b5257209d3010c8d004f5edf96a8133`. PR #36 and #37 both from `d0c28114982020adde47c30fbae1b747989ea37c`, four commits behind. Reconcile their homepage dates/reading-time and promise/metadata changes on one fresh branch; verify standalone VitePress and embedded package.

### Other repositories
- DigImg `2cb0721d`: #38 open; #40/#41/#42 drafts; Windows Runner A–D gate.
- StreamPlay `012676b4`: #1 HLS/DASH workbench open; selective only.
- IP Locator `a6b9974e`: no open PR observed.
- ImageForge `a3b9cc18`: #16 diagnostics only (HOLD).
- DigTTSReader `27dfabd6`: #23/#1 open (HOLD).
- Geek Typing `a307018a`: FROZEN.
- Fangdai / Draw identifiers unresolved in this scan; preserve MAINTAIN ONLY / HOLD.

## 5. Automations

- API Studio Product Execution `34aa1ebb-ace0-8327-8207-1fa04e665fa2` completed Dec 1; PR #385 waiting status is historical.
- Weekday Product UX QA `60f06897-6cdc-832c-b16b-448ad7e1673f` completed Dec 1; tested Unit Converter SI/IEC, not all ten sites; defect later closed by #46780828643.
- Both saved schedules remain enabled and unchanged. No extra run triggered for this handoff.

## 6. Method lessons

- Both CI/Verify sample pairs started immediately; queue saturation is unsupported by these samples.
- Parallel independent lanes reduced path and total runner seconds in this comparison.
- Exact-tree Main merge reuse avoids duplicative heavy checks.
- Freeze source/tests/docs before final-head validation. PR #392's initial head was cancelled after a handoff commit changed the head; the frozen final head passed.
- Keep one product-code WIP. Separate queue, compute, artifacts and deployment readiness.

**Next action:** API Studio integrated task acceptance (#303), then Main HTTP Status Checker (#393). Maintain all product gates.
