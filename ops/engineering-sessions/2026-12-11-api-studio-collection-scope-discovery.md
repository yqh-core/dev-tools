# Engineering session — 2026-12-11 API Studio collection-scope discovery

## 2026-12-11 live continuation — API Studio owner-reopened; Main 8f35f0186135

- Explicit owner instruction in the current execution request supersedes the 2026-12-03 API Studio FROZEN policy. API Studio is again the highest product priority; this does not reopen Relay/account/security gates or authorize hosted Vault, team sync, billing, Cloudflare, DNS, secrets, load testing or Production configuration changes.
- Main HEAD at inspection: 8f35f01861355c65fac28dd29799627dba6d07b5; exact Main CI #48598331303 and Verify #48598329333 are SUCCESS.
- The previous blocking code WIP, PR #504, is merged at 74916644d0273bbf7d86be7bd95383be92b92008. Its runtime scope was Main P2 tools, not API Studio. No API Studio code PR was opened in this run.
- API Studio's Postman Environment v2 import/export, backup v5, auth inheritance, response inspector, assertion re-evaluation and Collection Run History are already shipped. Do not duplicate them.
- Current source audit confirms a specific portability boundary: EnvStore.collection and its metadata are workspace-wide name/value maps; the workspace persists one root CollectionNode; importing a second Postman collection into a non-empty tree merges its items into that root. The Postman v2.1 matrix explicitly leaves Collection variable[] unsupported. This is not safely fixed by silently copying variables into the shared map: two imported collections can contain same-name, different-value variables, and merged requests would lose their original scope.
- Next candidate is a collection-aware import/variable-scope vertical slice, beginning with a data-model decision for preserving collection identity through import/merge, request execution, Runner, backup/restore and export. Acceptance must include two collections with colliding variable names and different values, nested folders, stable IDs, disabled/secret metadata, merge/replace conflict preview, safe export, legacy migration and no Relay calls during preview. Keep pm.collectionVariables bound to the current collection context; do not extend unsupported pm.* APIs.
- Competitor research checked 2026-12-11: Postman v12 documents separate collection/environment/global portability and explicit variable scopes; Bruno v4.4.0 highlights value-preserving OpenAPI sync, sensitive-field cues and context actions; JetBrains HTTP Client remains a strong editor/environment/run-configuration benchmark. These are workflow references, not parity requirements.
- Production and local test boundary: this run used GitHub source/API evidence only. No local checkout/runtime was available, no local tests were run, and no live Production browser journey or fresh API Studio smoke was executed. Existing production acceptance evidence remains historical; no new Production acceptance is claimed.
- One other docs-only PR #506 recorded the previous checkpoint against Main 974c97a; its content is stale because it still says PR #504 is active. It will be superseded by this current-Main handoff rather than merged as-is.
- Next action: after the current repository code WIP slot is clear, implement the collection identity/scope contract as one complete code + unit + browser + guide + backup/export batch; validate on one exact head and verify the independent API Studio Production journey after merge.

## Exact source evidence

- Main: 8f35f01861355c65fac28dd29799627dba6d07b5 (tree c8adff099d562c8c6c3c7330460a7590df4f67bc).
- src/tools/api-debugger/environments.ts: blob 2a349f53572c46e039e52aac5242e2546f7cf54; EnvStore.collection and variableMetadata.collection are flat workspace-wide maps.
- src/tools/api-debugger/collection-tree.ts: blob 98a66f9d4d8186e3a397832404351ae7624a9d36; one root CollectionNode contains nested folders/requests; mergeImportedTree merges incoming items into the existing root.
- src/tools/api-debugger/collection-tree.test.ts: blob 16710f619e6ea591a3f3246af0d9c3691ef7f205; tree round-trip, stable IDs, merge/replace and auth behavior have existing test anchors.
- src/api-studio-product/integrated-journey.site.e2e.spec.ts: blob 895eeee8415a171a398d8fb581d9bb48447eb557; current journey covers environment setup, nested ordered collection, explicit sends, diagnosis and repair at desktop/mobile. It does not prove two imported collection scopes remain isolated.
- docs/api-studio/PM_SUPPORT_MATRIX.md: blob 1d5d4bf6e65a3e42c85547be62d261b1f8f060da; unsupported APIs remain fail-closed; current Collection variables are documented as one shared scope.
- docs/api-studio/IMPORT_FIELD_MATRIX.md explicitly marks Postman Collection variable[] UNSUPPORTED.

## Validation and run records

- Main CI #48598331303: SUCCESS.
- Main Verify #48598329333: SUCCESS.
- PR #504 merged at 74916644d0273bbf7d86be7bd95383be92b92008; it is no longer an active WIP.
- PR #506 head c42a1a7a9365a28a15035003b702c3d9fc2115bd; CI #48572507142 and Verify #48572507535 were SUCCESS on that docs-only head, but its PR body is stale relative to current Main and #504 completion.
- API Studio Production: no new run/URL smoke was executed this session. Historical release acceptance is not re-labelled as current.
- Local lint/unit/typecheck/build/browser tests: NOT RUN (GitHub API only; no checkout/runtime).

## Competitor sources reviewed 2026-12-11

- Postman v12 export and collection/environment/global portability: https://learning.postman.com/latest-v-12/docs/getting-started/importing-and-exporting/exporting-data
- Postman v12 variable scopes: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables
- Bruno changelog v4.4.0 (2026-11-24): https://www.usebruno.com/changelog
- JetBrains HTTP Client reference: https://www.jetbrains.com/help/idea/http-client-reference.html

## Scope, security and acceptance contract

Do not implement a flat variable[] copy into the current workspace-wide map. A correct slice must preserve the collection identity for each request tree through import, merge/replace, request variable resolution, Runner, Postman export and backup/restore. Two collections with the same key and different values must resolve independently. Existing one-root backups and v1-v5 restore behavior must migrate deterministically without data loss or cross-collection credential bleed. Safe export redacts literal secrets by default. Passive import/preview must produce zero Relay/network calls. pm.* support must remain unchanged unless separately tested against the support matrix.

## Next action

Design and implement the smallest coherent collection identity/scope model with tests and user guidance, once the current code-WIP slot is clear. Do not create a speculative code PR from API-only inspection.
