# Long-term roadmap and automation audit — 2026-11-30

**Repository:** `yqh-core/dev-tools`  
**Main baseline reviewed:** `b540ebbfb7368026a50e3d4cceb8a57d87b4d4cd`  
**PR #302:** merged at `b540ebbfb7368026a50e3d4cceb8a57d87b4d4cd`  
**Companion roadmap:** [DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md](../../strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md)  
**API Studio backlog:** [Issue #303](https://github.com/yqh-core/dev-tools/issues/303)

## 1. Portfolio facts revalidated

- API Studio is the tenth independent DigDevBox product, identity **API Studio — by DigDevBox**, Production host `https://apistudio.digdevbox.com`.
- The operator/account-side launch readback and route/browser/Relay tests are preserved in [#214 comment #7256670464](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464) and `2026-11-29-api-studio-production-evidence.md`. Issue #214 is CLOSED. The recorded acceptance included direct route refresh/HTTP 200 for the product routes, SEO metadata/robots/sitemap behavior, 1440×900 and 390×844 browser checks, a valid public HTTPS relay, loopback SSRF rejection, and the old Main route remaining available. These are operator-recorded historical measurements; this log does not claim a fresh retest in this run.
- Shared SQLite-backed Durable Object Relay is deployed and enabled on the independent `apistudio` Pages project. The separate Main `coderkit` project remains local mode.
- Issue #221 was CLOSED at `2026-11-29T16:24:15Z` even though its latest acceptance comments #7258418287 and #7258732763 still described incomplete cross-path, spend/capacity and deployed-lease evidence. On 2026-11-30 it was reopened with state reason `reopened`, and comment [#7259294762](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7259294762) preserves the remaining requirements. No Cloudflare setting was changed and no load test was run.
- Guide 04 manual cross-origin migration instructions merged in PR #301 at `d5f8497a0f9e0c468ea26503d8d4d821c5bd9f84`; exact feature-head CI #46283785032, Verify #46283784988 and Pages Preview passed on head `901e7eb9...`. Whether that exact guide revision is serving on independent Production was not separately re-read in this audit: UNKNOWN.
- API Studio core and the homepage guided demo are already substantial. Do not duplicate the four-stage sample-only walkthrough, request history, collection runner, OpenAPI safe refresh or backup/restore. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting scope; partial/unsupported APIs and the documented sandbox residual remain part of truthful support boundaries.

## 2. Main-site curated recommendation hierarchy verified in source

Source: `src/pages/Home.page.vue`, blob `8cd48ca013aa960e421ee8babcce7d38cc106e8f`.
- Five existing homepage featured task groups: API, JSON, JWT, Conversion, Network.
- API group: API Studio is primary; API Debugger remains a separate quick one-off entry.
- JSON primary: JSON Workspace, with formatter/diff/YAML/CSV routes.
- JWT primary: JWT Parser, with Base64 support.
- Conversion primary: Percentage Calculator, with ETA/URL/Base64/date/unit tools.
- Network primary: HTTP Status Checker, with HTTP headers/IPv4 subnet/WHOIS.
- Three actual browser-local demos: JSON formatting, JWT decoding and Regex matching. JWT sample output labels the signature as present but not verified.
- `src/pages/ToolsCatalog.vue` retains all tool links; the inspected source comments identify 101 links across ten categories and a separate API Studio flagship card.
- Decision: no new Popular/Featured section or broad homepage redesign. Keep the existing API Studio flagship hierarchy and five task groups. Maintain the complete catalogue/search/categories. Promote by task utility, reliability, demo clarity, responsive acceptance and honest privacy limits—not unmeasured traffic ranking.

## 3. Competitor research translated to product decisions

Official sources inspected 2026-11-30:
- Postman API Client: HTTP, GraphQL, gRPC, WebSocket and MQTT; configurable authentication and scripted workflows. https://www.postman.com/product/api-client/
- Hoppscotch v2026.11.0 (2026-11-23): personal REST/GraphQL/realtime testing remains in the Free Cloud tier; team shared workspaces/collaboration are Business/Enterprise; export/migration is documented. https://hoppscotch.com/releases/release-notes-v2026-11-0
- Bruno v4.4.0 (2026-11-24): link collections to OpenAPI specs, sync while preserving values, one-click sensitive-field marking and 1Password secret manager. https://www.usebruno.com/changelog
- Apidog: integrated API lifecycle covering visual design, validation, sequence orchestration, mock services and self-hosted runners. https://docs.apidog.com/introduce-apidog-643492m0

Product implication: preserve a focused no-account browser workflow. Keep safe local OpenAPI refresh and user-authored-value preservation as a differentiator; improve secret warning/redaction and task clarity only when backed by real usage. Defer broad protocols, team/hosted services, mock environments, enterprise governance and billing until measured demand and a real secure server-side operating model exist. This is a documentation-level competitor scan, not a hands-on load benchmark or pricing verification.

## 4. Scheduled automation inventory — exact run/result matching

### Weekday Product UX QA

- ID: `6b07931b2678819186ee54e818945c69`
- State: enabled; Monday–Friday flexible recurrence; timezone `America/Chicago`; scheduled target 15:00 local. No schedule, ID, timezone or enabled-state change.
- Latest actual run: `e7fcdae2-5814-8329-9901-01c6c9be6b2f`, recorded completed. Its start/finish were 2026-11-27T22:10:15Z / 22:30:43Z.
- The run's result ID matched the run ID. Scope was Main ETA Calculator #250 (then PR #260), not API Studio and not a complete ten-product audit.
- It recorded 1,416/1,416 unit tests, 167/167 Chromium E2E, Verify/Build 19/19 and a Pages Preview success on that historical checkpoint. It inspected mobile 390×844 and desktop 1440×900, found cookie/consent overlap with lower calculator controls and routed the issue to #257. Homepage first-fold was checked, with the existing search/task shortcuts/API Studio entry/JSON demo visible and no observed horizontal overflow. Those results are historical; they do not validate the current code or API Studio Production.

### API Studio Product Execution

- ID: `6b07931a698c8191a5a948c912d627ba`
- State: enabled; daily flexible recurrence; timezone `America/Chicago`; scheduled target 08:00 local. No schedule, ID, timezone or enabled-state change.
- Latest actual run: `87c53430-1df0-8330-9bf2-bc2b93c7624c`; recorded status `failed`, no chat reference, completed 2026-11-29T15:24:23Z. The matching latest result text was only: “There was a problem with your scheduled task.” There was no stack, task output, actionable diagnostic or deliverable. Root cause/partial work UNKNOWN; it is not a successful execution.
- An older Product Execution run `41bb4e78-aabc-8324-bc7e-71e431dbbc0f` also failed; its surfaced result `dc61c254-6270-8332-a315-da77675202f1` was a different stale result, containing unrelated Nov 26 DigImg content. Do not attribute that content to this run.
- Older run `b20049ed-ffc4-832a-9279-b7d663fbf534` was Nov 28 and predates later PRs; it is not current validation.

### Weekly SEO Growth Review

- The current live Automation peek did not list an automation by this name. Current existence and enabled state are UNKNOWN; do not recreate it or claim it is disabled.
- The historical design-system log `ops/automation-runs/2026-11-23-weekly-seo-growth-review-failure.md` documents run `ade0917c-4d2c-832a-a089-299479899fc3` as failed with the same generic scheduler message and no crawl/GSC/GA4 outputs, URLs or artifacts. No SEO analysis can be claimed for that run.
- The GitHub Actions `seo-production-crawl.yml` workflow is separate technical release automation; it must not be described as a successful Weekly SEO Growth Review.

## 5. Older scheduled-task history recovered from the historical automation register

The older entries below explain why current task cards must not be used to erase prior work. They are historical IDs/results, not evidence that those tasks are currently enabled.

### Weekday Site & Tool Test → Weekday Product UX QA

- Prior title: `Weekday Site & Tool Test`; same continuing ID `6b07931b2678819186ee54c912d627ba` (now titled Weekday Product UX QA).
- Actual older run: `3831f5e8-8a18-8323-8697-d84c8e89ed33`, 2026-11-26 21:17:42–21:26:00 UTC. It tested the API Studio single-request flow on PR #215 exact head `5f06924`.
- Reported 1,363/1,363 unit tests, typecheck, build, 132/132 Chromium E2E, Verify/Build and exact-head Pages Preview success. This was **Preview**, not Production; the browser request was intercepted/mocked, not a live external relay request.
- The useful finding was that password inputs masked visible values, but request-header values remained in origin-scoped browser `localStorage`; masking is not encryption. Current public Guide 04 / Guide 05 accurately state that workspace storage is not encrypted at rest and same-browser-profile users may inspect it. Do not claim encryption or absolute browser-profile isolation.
- Detailed original report: `ops/automation-runs/2026-11-26-api-studio-single-request-e2e.md` in the governance repo.

### Daily Product UX Execution → API Studio Product Execution

- Prior title: `Daily Product UX Execution`; same continuing ID `6b07931a698c8191a5a948c912d627ba` (now API Studio Product Execution).
- Matching completed historical run/result: `dc61c254-6270-8332-a315-da77675202f1`, 2026-11-26 14:15:05–14:25:23 UTC.
- Its actual content was a DigImg PR #41 security/CI/competitor audit—not an API Studio feature implementation. It left PR #41 open and did not execute PR-controlled code on the unsafe Windows Runner. Delivery/notification was UNKNOWN. Do not count the output as Studio work.
- The next Nov 27 run `41bb4e78-aabc-8324-bc7e-71e431dbbc0f` failed; its surfaced `latest_result.run_id` still pointed to the earlier `dc61...` result. A mismatched old result is not the outcome of the failed run.

### Earlier legacy automations no longer surfaced by the current scheduler

The 2026-11-29 historical register lists these former task identities as absent from the live peek. The current 2026-11-30 live peek returns only the two current tasks documented in §4; absence does not prove deletion.
- `DigDevBox 产品增长与研发`, ID `6b003542d89c8191821124b3db25c2a1`: last known completion 2026-11-24; CSP script-hash inventory was prepared, but Production CSP was not changed. It was operationally superseded by the newer Product Execution task.
- `工作日工具实测与内容包`, ID `6afb0e87fd0c81918c328b06fa4353cd`: last known completion 2026-11-25; DigImg homepage source-contract tests 13/13, but no actual browser/ZIP/mobile/Network acceptance. Earlier runs included IP Locator derived tests and a StreamPlay manifest audit. It was operationally superseded by the newer Weekday UX QA task.
- `Weekly SEO Growth Review`, former ID `6affb09dc9048191bd65fe0f50817158`: 2026-11-23 attempt failed with generic scheduler error; no crawl/GSC/GA4 report, artifact or diagnostic. Not present in current live task list. Do not revive or duplicate it without a new explicit request.

## 6. Automation prompt updates completed

On 2026-11-30 the saved prompts for the two live automations were updated with a new authoritative override:
- Product Execution prompt was replaced with a concise current execution contract; returned prompt length 5,855 characters. Same ID, enabled state, daily recurrence and `America/Chicago` timezone confirmed by the update result.
- Weekday Product UX QA prompt was replaced with a concise current QA contract; returned prompt length 5,160 characters. Same ID, enabled state, Mon–Fri recurrence and `America/Chicago` timezone confirmed.
- New instructions correct the API Studio Production status, #221 residual gate, Main featured group hierarchy, DigImg Runner hold, product-level investment restrictions, competitor findings, automation run/result reconciliation and GitHub long-term memory contract. Historical outcomes remain in this audit; obsolete 80–90 KB prompt history was not kept in active instructions.
- No manual runs were triggered; no schedule/timezone/ID/enabled-state changes; no replacement/duplicate automation was created.

## 7. GitHub memory and governance synchronization status

- PR #302 merged at `b540ebbfb7368026a50e3d4cceb8a57d87b4d4cd`. Its exact-head CI #46285204779 and Verify #46285204766 were terminal SUCCESS.
- Main merge-SHA Verify #46286409985 was SUCCESS at this checkpoint. Main merge-SHA CI #46286409998 was still IN_PROGRESS; post-deploy SEO smoke #46286793569 and production crawl #46286793497 were also IN_PROGRESS. Do not report all merge-SHA gates complete until re-polled.
- API Studio 90-day issue #303 created and open. Relay issue #221 reopened; residual gates attached in comment #7259294762.
- The governance repo's `README.md`, `START_HERE.md`, `ops/AUTOMATION_REGISTER.md` and issue #13 have old claims that are superseded by current dev-tools/#214/#221 source-of-truth. Its audit gate is blocked by C18/#25. No direct push or bypass was made. This run's product-repo memory update does not imply the governance entrypoints are already reconciled.
- PR #302's 2026-11-30 board/log remains on main; this roadmap and audit record add the longer-term plan and task run inventory.

## 8. One next action

Continue the API Studio task-based product evaluation under #303 while #221 account capacity/evidence is gathered; keep Main `coderkit` in local Relay mode. DigImg PR #41 remains frozen before branch write/dispatch until owner confirms Runner audit items A–D. Re-poll the merge-SHA main CI and post-deploy crawl/smoke runs before marking the post-#302 release checkpoint complete.


---

## 2026-12-01 latest-run reconciliation addendum

The current live automation inventory was re-read on 2026-12-01 and contains exactly two enabled tasks. The exact result/attribution record, run timestamps, final PR #371 checks and merge SHA, previous UX/Product Execution history, Main/Production evidence boundaries and ordered next steps are now maintained in [2026-12-01-execution-results-and-automation-reconciliation.md](2026-12-01-execution-results-and-automation-reconciliation.md). This addendum supersedes stale run-scope statements above where they conflict: the latest completed Weekday Product UX QA run is `81ac3d01-4118-8328-a735-03bab4bd105d` and tested API Studio Collection readiness; the older `e7fcdae2-5814-8329-9901-01c6c9be6b2f` was ETA Calculator #250. API Studio Product Execution `87c53430-1df0-8330-9bf2-bc2b93c7624c` is a generic failed run with no deliverable. The new live first-request Production acceptance in PR #371 merged as `ab3ffcf04f5eeea34f0a17822e23481085354b92`; its post-merge Production result remains UNKNOWN until the exact run is verified. No automation schedules/IDs/timezones were changed and no manual reruns were made.
