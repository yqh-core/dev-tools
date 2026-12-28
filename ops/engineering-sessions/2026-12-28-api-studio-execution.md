# API Studio Product Execution — 2026-12-28

## Decision and outcome

**API Studio remains the highest-priority product-quality workstream under the current owner instruction.** The older 2026-12-04 FROZEN snapshot in Issue #325 is superseded for task selection; the current owner direction and Issue #303's 2026-12-13 all-free/local-first decision govern. This does not reopen Relay/account/Cloudflare/security owner gates.

No product-code change was made in this run. The existing single product-code WIP slot is still occupied by PR #650. It has exact-head CI/Verify success and a successful CoderKit Preview, but no submitted review. It must receive its authorized review/merge-or-close disposition before a second product-code PR is opened.

## Live repository and exact evidence

- Repository: `yqh-core/dev-tools`, default branch `main`.
- Main HEAD: `5f116302848f15eaf2b25c00e9c0f8a58203365b` (latest commit returned by current repository commit search).
- Main push CI #50490985136: SUCCESS.
- Main push Verify #50490985194: SUCCESS.
- PR #650 `seo/p0-e-numeronym-generator-intent-20261219`, HEAD `4a7e24d546bde6dd5256026c9f9df0042f989364`, remains OPEN / Ready for review.
- PR #650 exact-head CI #50496860146 and Verify #50496860149: SUCCESS. Its Cloudflare CoderKit Preview comment #7868555215 reports successful deployment. Scope is an internal keyword-map change; no Production acceptance is claimed or required for that change.
- PR #650 review list is empty at this inspection. No merge authorization is inferred.
- Existing documentation PR #655 branch `docs/ux-qa-2026-12-23-api-studio-first-request`, prior HEAD `594bf865e7f55c86d813fa078d16eff722356d87`. Its CI #52125257707 and Verify #52125257795 are terminal SUCCESS; its CoderKit Preview comment #8010420798 reports successful deployment. This session note is added to that existing docs-only branch, not a new PR.

## Main source contract re-read

Current Main source blob identities:

- `docs/api-studio/PM_SUPPORT_MATRIX.md`: `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md`: `72eec0f511cd03394ce4ea25ad351178ffacad00`.
- `src/tools/api-debugger/environments.ts`: `2a349f53572c46e039e52aac5242e2546f7cf54f`.
- `src/tools/api-debugger/collection.ts`: `c639cdda89f9de10ab451331f8947f2fffd69989`.
- `src/tools/api-debugger/collection-tree.ts`: `98a66f9d4d8186e3a397832404351ae7624a9d36`.
- `src/tools/api-debugger/backup.ts`: `ff30380a62fda7557380bd2f95b13499fbad596b`.
- `src/tools/api-debugger/runner.ts`: `67c5eec40c1668b3f4a5d0774ce7925c6ac41e8e`.

Confirmed boundaries:

1. The environment model still represents Collection values and metadata as one workspace-wide name-keyed map. Metadata has enabled/type semantics; the existing resolver's precedence and disabled-shadowing behavior must not be casually changed.
2. The standard Collection tree preserves nested Collection/Folder/Request identity and stable node IDs, but the workspace's active persisted tree is a single root CollectionNode. A multi-Collection design must preserve independent root identities rather than merging trees and losing the owning Collection context.
3. Postman v2.1 tree import/export already preserves nested structure, node IDs, scripts and supported auth behavior. The field matrix still marks Collection `variable[]` unsupported. Do not silently copy those entries into the shared map.
4. The flat legacy `SavedRequest` import/export path is an explicit compatibility contract; do not rewrite its semantics as part of the tree change.
5. Runner's tree path derives executable requests from the supplied root tree and currently accepts one collection variable layer. Collection identity must be carried through request selection, Send, Runner, script snapshots/writes, reports and history consistently.
6. Backup v1–v5 compatibility is shipped. A future change must add a new version and preserve old restore behavior; do not reinterpret legacy shared Collection values as if their original per-Collection ownership were known.
7. `pm.collectionVariables` is already supported for the current execution context. All unlisted `pm.*` APIs remain explicitly fail-closed. No scripting expansion is part of this task.
8. Passive import/preview/edit/navigation must remain local and produce zero Relay calls. Only explicit Send/Run can cause network behavior.

## Competitor research — checked 2026-12-28

- Postman official docs: [variable scopes](https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables), [collection variables](https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/define-variables), and [script variable reference](https://learning.postman.com/latest-v-12/docs/tests-and-scripts/write-scripts/postman-sandbox-reference/pm-variables). Useful benchmark: collection variables belong to a particular collection and narrower scopes resolve ahead of broader scopes.
- Hoppscotch official docs: [variables](https://docs.hoppscotch.io/documentation/features/variables) and [collections](https://docs.hoppscotch.io/documentation/features/collections). Useful benchmark: collection variables and collection properties apply to descendants with clear precedence/override semantics.
- Bruno official docs: [variable overview](https://docs.usebruno.com/variables/overview), [collection variables](https://github.com/usebruno/bruno-docs/blob/main/v2/variables/collection-variables.mdx), and [getting started](https://docs.usebruno.com/introduction/getting-started). Useful benchmark: distinct collection/folder/request scopes and local/offline-first plain-text portability.

These are patterns, not a requirement to copy competitor precedence or introduce a Vault. API Studio remains all-free, no-account and browser-local; secret masking is not encryption at rest.

## Acceptance contract retained for the next product-code batch

- Two independent Collections can hold the same variable name with different values and resolve correctly for requests in each Collection.
- Nested Folder and Request selection retains its owning Collection identity; Collection Runner and script snapshots/writes use the same context.
- Existing Environment → Collection → Global resolver precedence and disabled-variable shadowing remain stable unless a deliberate compatibility migration is specified and tested.
- Postman v2.1 Collection `variable[]` import/export round-trips with validation before mutation and explicit create / merge / replace conflict choices.
- Variable enabled/type metadata (including secret) is scoped to the owning Collection; legacy v1–v5 backups migrate conservatively without inventing ownership.
- Backup receives a new explicit version; v1–v5 restore remains covered.
- Passive preview/import/edit/navigation yields zero Relay calls; explicit Send/Run remains the only request path.
- No unsupported `pm.*` API is added. Existing fail-closed support matrix remains authoritative.
- Add focused unit/contract tests and desktop/mobile end-to-end coverage; validate at 390×844 and 1440×900 (plus 320/360 where the workspace layout requires it).
- Include concise user guidance for Collection variable scope, import conflict decisions and local-storage/secret limitations.

## Runtime, automation and release boundary

- This execution had GitHub API access but no mounted `yqh-core/dev-tools` checkout. Container inspection found no repository worktree. No local lint, unit test, typecheck, build, Playwright or browser test was run.
- No API Studio Preview or Production interaction was executed in this run. Historical Production evidence is not re-labelled as a fresh acceptance.
- Current automation task ID: `6b07931a698c8191a5a948c912d627ba`; title and enabled state unchanged.
- Automation `last_run.id=f3b0d812-bc78-832b-af38-f42d6593bc11`, `recorded_status=in_progress`; surfaced `latest_result.run_id=be4e8cc0-fb00-8325-ae06-37aa2be4af3a` is the prior completed run. IDs differ, so its narrative is not attributed to this execution.
- No automation settings, Cloudflare account/project settings, Worker, Durable Object, WAF, DNS, billing, secrets, Relay policy, load test or cross-product activation were changed.
- Issue #221 remains open for account usage/spend/alerts, second-network/shared-state proof, bounded multi-IP test, four-lease/20-second expiry and canary/rollback decision. Do not use mocked E2E as capacity evidence.

## Single next action

Complete the authorized review/merge-or-close disposition for PR #650. Once the product-code WIP slot is clear, obtain a runnable fresh-Main checkout and implement the Collection-ID-scoped values + metadata, import/export, backup migration, tests, guide and handoff as one coherent batch. Do not open a second product-code PR before then.
