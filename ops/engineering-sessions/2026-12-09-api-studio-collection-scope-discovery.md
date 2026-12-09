# Engineering session — 2026-12-09 API Studio collection-scope discovery

## Decision
Owner explicitly re-prioritized API Studio as the highest product priority, superseding the 2026-12-04 feature freeze for renewed evidence-led work. Selected next slice: per-collection variable isolation and safe Postman Collection `variable[]` interoperability.

## Exact source state
- Repository: `yqh-core/dev-tools`
- Main SHA: `d1bf588694b59a88704976b0568435b17e860536`
- Main tree: `9d7e0ad7b01312615d3e40b25392750d794d836a`
- `src/tools/api-debugger/environments.ts`: blob `2a349f53572c46e039e52aac5242e2546f7cf54f`
- `src/tools/api-debugger/environments.test.ts`: blob `65d68cb70fbd1710a7159af3c2fd88645a0cdc8b`
- `src/tools/api-debugger/backup.ts`: blob `ff30380a62fda7557380bd2f95b13499fbad596b`
- `docs/api-studio/PM_SUPPORT_MATRIX.md`: blob `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`

## Finding
The current `EnvStore` stores `collection?: Record<string,string>` and one `variableMetadata.collection` map. Resolver, CRUD, secret collection and backup validation consume that shared workspace-level map. There is no collection identity in those APIs. Two collections therefore cannot hold independent same-name collection variables. This is a concrete data model limitation and blocks safe Postman Collection `variable[]` interoperability.

## Competitor references checked 2026-12-09
- Postman v12 variable scopes: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables
- Postman pm variable scopes: https://learning.postman.com/latest-v-12/docs/tests-and-scripts/write-scripts/postman-sandbox-reference/pm-variables
- Postman collection variable authoring/export: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/define-variables
- Bruno OpenCollection: https://www.usebruno.com/opencollection
- JetBrains HTTP Client 2026.3: https://www.jetbrains.com/help/idea/http-client-in-product-code-editor.html

## Current PR/WIP constraint
Open product-code PRs at inspection: #478, #477, #463, #452, #451, #448, #443. Docs-only PRs #417 and #427 also remained open. No second product-code WIP was started. Exact PR heads and current checks must be re-read before implementation.

## Changed files in this discovery handoff
- `START_HERE.md`
- `DEVELOPER_HANDOFF.md`
- `strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md`
- `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md`
- `strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md`
- `ops/engineering-sessions/2026-12-09-api-studio-collection-scope-discovery.md`

## Validation and release evidence
- Source retrieval: GitHub API only; no local checkout or runtime was used.
- Unit/E2E/local lint/typecheck/build: NOT RUN.
- Workflow run IDs for this docs-only branch: pending at creation; must be read from exact candidate SHA.
- Preview: not yet observed; not Production acceptance.
- Production: unchanged; no deploy or live journey claimed.

## Security/privacy boundaries
No Relay, Cloudflare, Worker/DO/WAF, billing, DNS, secrets, account, or Production settings changed. No product code changed. Script support matrix was re-read; unsupported `pm.*` remains fail-closed. LocalStorage is plaintext at rest; masking is not encryption.

## Lesson
Do not treat a single shared Collection variable map as a harmless implementation detail: it makes same-key values collide across otherwise independent collections. Establish stable ownership and migration semantics before adding import/export UI.

## Next action
After the active code PR queue is reconciled, inspect the collection/request ID model and implement per-collection values+metadata with a conservative legacy fallback/migration. Then integrate resolver, script context, Runner, backup/restore, Postman import/export, unit/contract tests and focused browser acceptance in one PR.
