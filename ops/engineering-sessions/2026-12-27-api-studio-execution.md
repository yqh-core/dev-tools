# 2026-12-27 API Studio execution checkpoint

## Live repository and release state

Inspection: 2026-12-27 08:45 America/Chicago.

- Current Main resolves to `5f116302848f15eaf2b25c00e9c0f8a58203365b`.
- Main push CI [#50490985136](https://github.com/yqh-core/dev-tools/actions/runs/50490985136) and Verify [#50490985194](https://github.com/yqh-core/dev-tools/actions/runs/50490985194) were re-read for that exact SHA; both are terminal SUCCESS.
- Product-code WIP remains [PR #650](https://github.com/yqh-core/dev-tools/pull/650), exact head `4a7e24d546bde6dd5256026c9f9df0042f989364`. Exact-head CI [#50496860146](https://github.com/yqh-core/dev-tools/actions/runs/50496860146) and Verify [#50496860149](https://github.com/yqh-core/dev-tools/actions/runs/50496860149) are terminal SUCCESS. GitHub review submissions and review threads are both empty; PR is open / Ready for review. No merge was attempted.
- Existing docs QA PR [#655](https://github.com/yqh-core/dev-tools/pull/655) is the branch used for this session record; prior head `da4f89f41bba5626b505d22254a21e072ba1a68e`. Exact-head Verify [#51960900229](https://github.com/yqh-core/dev-tools/actions/runs/51960900229) and CI [#51960900254](https://github.com/yqh-core/dev-tools/actions/runs/51960900254) were re-read and are terminal SUCCESS. This record creates a new head, so those prior-head checks do not validate the new commit.
- Test-only PR [#652](https://github.com/yqh-core/dev-tools/pull/652) remains separate from the product-code WIP. No attempt was made to merge or modify it.

## Current product/source contract

Main source blobs re-read:

- `docs/api-studio/PM_SUPPORT_MATRIX.md`: `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`. Existing `pm.collectionVariables` support must remain bound to the owning collection execution context; unlisted `pm.*` APIs remain fail-closed. The documented resolver precedence is local > iterationData > environment > collection > globals.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md`: `72eec0f511cd03394ce4ea25ad351178ffacad00`. Postman v2.1 Collection `variable[]` remains unsupported pending stable per-Collection variable identity.
- `src/tools/api-debugger/environments.ts`: `2a349f53572c46e039e52aac5242e2546f7cf54f`. Collection values and metadata remain workspace-wide name-keyed maps, not Collection-ID keyed.
- `src/tools/api-debugger/collection.ts`: `c639cdda89f9de10ab451331f8947f2fffd69989`. Stable-ID nested Collection/Folder/Request tree import/export and a separate flat legacy compatibility path already exist; preserve both.

The response inspector is already shipped (Body / Headers / Tests, safe text handling, response search and content-aware display); no duplicate response-pane implementation is justified without a newly reproduced regression.

## Competitor research — reviewed 2026-12-27

- [Postman v12 variable scopes](https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables) documents collection scope independent of environments and narrower-scope precedence (global → collection → environment → data → local).
- [Postman script variable reference](https://learning.postman.com/latest-v-12/docs/tests-and-scripts/write-scripts/postman-sandbox-reference/pm-variables) documents `pm.collectionVariables` as the current collection's scope and `pm.variables` as the narrowest-scope resolver.
- [Hoppscotch variables](https://docs.hoppscotch.io/documentation/features/variables) describes Collection variables scoped to one collection and child folders, with request > collection > predefined > environment > global priority.
- [Hoppscotch collection properties](https://docs.hoppscotch.io/documentation/features/collections) says collection properties (authorization, headers, variables) inherit to nested folders/requests and may be overridden.
- [Bruno request variables](https://docs.usebruno.com/variables/request-variables) distinguishes request-only values from collection/folder/environment scopes; its API describes a scope-specific read path as well as a resolver across scopes.
- [Bruno OpenAPI Sync](https://github.com/usebruno/bruno-docs/blob/main/v3/open-api/openapi-sync.mdx) emphasizes reviewing detected changes and preserving local request logic during synchronization.

These are current vendor-documented patterns, not a requirement to copy their precedence or storage model. API Studio must preserve its established resolver semantics, browser-local ownership and explicit Send/Run boundary. No hosted Vault, cloud sync or encryption claim follows from competitor capabilities.

## Selected next vertical slice and acceptance

Collection identity + Collection-scoped variables remains the highest-value reproducible interoperability/correctness candidate, not a response-inspector redesign.

Acceptance before any product-code PR:
1. Two Collections can define the same variable name with different values and resolve independently.
2. Nested Folder/Request and Runner retain their owning Collection identity.
3. Existing resolver precedence and disabled-variable shadowing remain unchanged.
4. Postman v2.1 Collection `variable[]` import/export round-trips with explicit create/merge/replace conflict handling; no silent merge into the workspace-wide map.
5. Backup v1–v5 compatibility and disabled/secret/type metadata survive migration and round-trip.
6. Passive import preview, editing and navigation produce zero Relay calls; only explicit Send/Run may perform network work.
7. Existing `pm.collectionVariables` stays bound to the active Collection; no unsupported `pm.*` API is added.

## Execution boundary and evidence limits

This execution had GitHub API access but no mounted repository checkout or local browser runtime. No source implementation, local unit test, Playwright journey, fresh API Studio Preview or Production interaction was executed. The Main combined status endpoint returned no individual status entries; the explicit Main CI/Verify workflow-run records above are the evidence used. Production remains UNKNOWN for a fresh task journey; no outage inference is made.

Issue #325's top continuation still says DigImg is the active batch and API Studio is frozen (2026-12-04). That is older than the current owner-directed execution priority and must not override the present API Studio-first instruction. The current ten-product investment gates remain: DigImg blocked on owner security audit A–D; HOLD/FROZEN products are not reactivated.

Issue #221 remains owner-gated. No usage/spend/alert review, real-IP or multi-IP test, lease/cost/quota experiment, load test, Relay policy change, Cloudflare Worker/DO/WAF/billing/DNS/secret mutation, or cross-product activation was performed.

## Automation reconciliation

- Current automation `last_run.id=be4e8cc0-fb00-8325-ae06-37aa2be4af3a`, `recorded_status=in_progress`.
- `latest_result.run_id=1b64dde7-5c38-8333-a168-36198d934b4d` is the previous completed result. The IDs differ; its deliverable was not attributed to this run.
- Automation ID, title, schedule, timezone, recurrence, timing mode and enabled state were not changed.

## One next action

After PR #650 receives its authorized review/merge disposition, obtain a runnable checkout at fresh Main and implement the Collection-ID-scoped values + metadata slice in one complete code, migration, unit/contract, import/export, backup and desktop/mobile browser batch. Do not open a second product-code PR while #650 remains the active code WIP.
