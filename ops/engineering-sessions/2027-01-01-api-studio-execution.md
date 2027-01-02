# API Studio product execution — 2027-01-01

## Run and source of truth
- Current automation: `last_run.id=10dbd82a-4f0c-8330-9faf-a498a5c93ab8`, status `in_progress`; `latest_result.run_id=63c7b5d7-d4e0-832a-a63b-4a3b96326133` is the previous run. IDs differ.
- Repository: `yqh-core/dev-tools`.
- Main ref: `a948e7d8f5028765703edba8f74ad002c45a26ad`, verified through `refs/heads/main`.
- Repository files re-read: START_HERE.md, AGENTS.md, DEVELOPER_HANDOFF.md, execution control board, long-term roadmap, ten-site matrix, product UX method, engineering efficiency method, PM support matrix, Postman import matrix, environments.ts, backup.ts.
- Owner decision in Issue #303 (2026-12-13): API Studio remains all-free, no-account, browser-local, explicit Send/Run. Issue #325's 2026-12-04 freeze sequence is stale relative to the later API Studio owner direction. Issue #221's Relay/account operational gates remain closed.

## Selected user task and friction
A user imports or maintains two API collections that define the same variable key with different values. The current internal collection-variable store is workspace-wide and name-keyed, so the model cannot safely represent independent collection values. Postman v2.1 Collection `variable[]` is explicitly unsupported and must remain visibly warned until collection identity is carried through all consumers.

## Current source evidence
- `src/tools/api-debugger/environments.ts`, blob `2a349f53572c46e039e52aac5242e2546f7cf54f`: `EnvStore.collection` and collection metadata are workspace-wide records keyed by variable name, with no Collection ID.
- `src/tools/api-debugger/backup.ts`, blob `ff30380a62fda7557380bd2f95b13499fbad596b`: backup format v5 stores one collection tree and one EnvStore; preserve v1–v5 restore.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md`, blob `72eec0f511cd03394ce4ea25ad351178ffacad00`: Postman Collection `variable[]` is UNSUPPORTED; unknown/unsupported fields must warn, not silently drop. Tree path preserves nested folders/stable IDs; flat legacy path is distinct.
- `docs/api-studio/PM_SUPPORT_MATRIX.md`: scripting compatibility authority; `pm.collectionVariables` is the supported collection API and unlisted `pm.*` must remain fail-closed.
- Response inspector, Environment v2 interop, auth inheritance, assertion re-evaluation and Collection Run History are already shipped; no duplicate implementation.

## Scope and non-goals
- Scope: Collection-ID ownership; collection-scoped value and metadata model; request and Runner resolution; current-collection script context; Postman v2.1 collection-variable import/export; backup migration; merge/replace conflict preview; safe redacted export; concise help copy.
- Acceptance: two collections with the same key and different values remain isolated through nested folders, request Send, ordered Runner, script API, rename/move/merge/replace, import/export round-trip and backup restore; preserve enabled/type/secret metadata; legacy v1–v5 restores remain valid; passive preview/edit makes zero Relay calls.
- Preserve existing API Studio variable precedence and disabled-value shadowing. Do not copy Postman's precedence without an explicit product decision.
- Non-goals: hosted Vault, encryption-at-rest claims, team sync, login, billing, telemetry, new protocols, Relay policy or Cloudflare/account changes.

## Exact Main workflow evidence
- Main CI #53131030159: overall SUCCESS; classifier SUCCESS, actual `ci` job SKIPPED (docs-only).
- Main Verify #53131030198: overall SUCCESS; classifier/build SUCCESS, `main-validation` and `api-studio-validation` SKIPPED.
- API Studio production smoke #53131064364: overall SUCCESS; change detection SUCCESS, `production-smoke` SKIPPED. Not Production acceptance.
- Post-deploy SEO smoke #53131064396 and crawl audit #53131064403: SUCCESS, but not API Studio product acceptance.
- Production API Studio deployed SHA and current interactive journey: UNKNOWN.

## Competitor references checked 2027-01-01
- Postman v12 variable definition, collection search/export: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/define-variables
- Postman v12 scopes: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables
- Postman `pm.collectionVariables`: https://learning.postman.com/latest-v-12/docs/tests-and-scripts/write-scripts/postman-sandbox-reference/pm-variables
- Hoppscotch collections/inheritance: https://docs.hoppscotch.io/documentation/features/collections
- Hoppscotch variables: https://docs.hoppscotch.io/documentation/features/variables
- Bruno getting started/local-first: https://docs.usebruno.com/introduction/getting-started
- Bruno OpenAPI sync: https://docs.usebruno.com/open-api/openapi-sync

Decision: adopt collection-local isolation and reviewable value-preserving import/export. Do not adopt vendor cloud/Vault semantics or claim parity.

## Files changed in this documentation handoff
- START_HERE.md
- DEVELOPER_HANDOFF.md
- strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md
- strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md
- strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md
- strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md
- ops/engineering-sessions/2027-01-01-api-studio-execution.md

## Tests and delivery boundary
- GitHub source/API checks only; no local shell, Node, browser or checkout was exposed.
- No local unit, typecheck, lint, build or Playwright test ran.
- No product-code candidate head, Preview, Send/Run, Relay request or Production journey was created/executed.
- Main's docs-only classifier explains why its successful CI/Verify aggregate results did not run API Studio validation.
- Documentation PR validation, if run, is not product-code or Production acceptance.

## Lesson and next action
Repeated source-only checkpoints cannot close this product gap. Stop repeating the same scope audit; resume only when a runnable checkout and browser test runtime are available, then finish the full vertical slice in one candidate.
