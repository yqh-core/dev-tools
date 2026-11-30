## LIVE ROADMAP UPDATE — 2026-11-30, response-inspection feature merged

- **Current Main:** `bf4102e8657c31e87827c93c6266088a88df0b6d`; [PR #319 MERGED](https://github.com/yqh-core/dev-tools/pull/319), [Issue #318 CLOSED](https://github.com/yqh-core/dev-tools/issues/318).
- **Feature-head evidence:** exact generic CI #46345561829 SUCCESS; standalone API Studio Verify #46345561821 SUCCESS, 29/29 browser E2E. CoderKit Preview succeeded for feature head `838e62f` (Preview only).
- **Production state:** prior Production baseline stays `8fc1ec7f643f7349a68400e1f3557dd129cef458` until merge-SHA CI #46346710339 and Verify #46346710370 pass, and API Studio custom-host Production smoke passes. At this checkpoint the two merge-SHA checks were IN PROGRESS.
- **Change:** reused tested response line-search/UTF-8-size helpers in API Studio; post-redaction display-only search, counts/no-match/clear, reset on response/request changes, full-body byte label not wire Content-Length. No schema, Relay/DO, Cloudflare configuration, secrets or theme redesign changed.
- **Memory PR:** old #317 is behind Main after #319. This clean-branch handoff update is based on current Main `bf4102e`, and will replace #317 after its own exact-head CI/Verify pass.
- **Next:** verify merge-SHA and production smoke → resume API Studio response/error clarity and task tutorials → one ACTIVE non-API site per scoped task. #221 Relay account cost/capacity and deployment gates remain owner-gated. Ten sites retain separate visual identity; small-sample GSC/AdSense remains monitor-only.

---
## Latest verified checkpoint — 2026-11-30

- Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458`, with API Studio keyboard tree navigation #316 fully merged and custom-host production verified.
- Current API Studio P2 WIP: [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319), exact feature head `838e62fab0d028c5eee25f605ba0bdf945d3b278`.
- Scope: reuses the tested shared `searchBody`, `utf8Bytes`, and `formatBytes` helpers; searches only the formatted, already-redacted response body; shows match line count/occurrences, no-match, clear-to-restore, and complete-body UTF-8 size labelled `full body`; it does not claim wire Content-Length.
- Tests cover 503 body search followed by retry to 200 (query reset), case-insensitive matching, counts, no-match, clear/full-body restore, and the selected-request lifecycle at desktop/mobile. Switching requests clears the old response panel; switching back does not send Relay; only explicit Send triggers the next attempt.
- Previous exact-head #319 Verify failure on `2c7151e` was a test assertion defect: the test expected the request editor draft to update when a tree node is renamed. Existing product behavior intentionally keeps editor draft separate; the correct assertion checks the renamed tree node. This was corrected in head `838e62fab0d028c5eee25f605ba0bdf945d3b278`; latest CI [#46345561829](https://github.com/yqh-core/dev-tools/actions/runs/46345561829) and Verify [#46345561821](https://github.com/yqh-core/dev-tools/actions/runs/46345561821) are running. Do not merge until both latest-head runs pass.
- PR #319 is not merged or production. The Production baseline stays `8fc1ec7` until exact-head checks, merge-SHA checks and API Studio custom-host Production smoke succeed.
- Documentation PR #317 has earlier exact-head CI [#46343758908](https://github.com/yqh-core/dev-tools/actions/runs/46343758908) and Verify [#46343758887](https://github.com/yqh-core/dev-tools/actions/runs/46343758887) SUCCESS, but this live checkpoint refresh creates new runs. Merge #317 only when the current docs head checks are green.
- Historical duplicate #305 was closed as duplicate of completed #306/#307. Product Execution automation last failed generically without a deliverable; weekday UX QA covered Main ETA #250 only; Weekly SEO Growth Review was absent from live automation inventory (state unknown). No manual reruns or schedule changes were made.
- Next sequence: complete #319 → merge/Production smoke → resume API Studio result/error comprehension and concise professional tutorials → choose one other ACTIVE product at a time. Keep #221 Relay spend/capacity and abuse controls owner-gated. Preserve ten distinct brands; no unified visual template; small-sample GSC/AdSense monitor-only.

---
## Current WIP — response inspection follow-up (2026-11-30)

- PR [#319](https://github.com/yqh-core/dev-tools/pull/319) / Issue [#318](https://github.com/yqh-core/dev-tools/issues/318) remains OPEN. Latest feature branch head at this checkpoint: `2c7151e3f18b3c973aba2ecb612771e31c5956f6`.
- Final implementation semantics: the label now says `full body` because the UTF-8 size is calculated over the complete formatted, redacted response, independent of line filtering; documentation explicitly says it is not wire Content-Length.
- Regression also covers the real selection lifecycle: switching request hides/clears the prior response panel; switching back alone does not send Relay traffic; only an explicit Send creates the new response, with an empty search query. This flow is covered at desktop/mobile.
- The most recent known CI/Verify runs were triggered on older heads (`c0ffce2` or earlier) before the latest size-label and lifecycle test refinements. Re-read Actions for this exact SHA and require new exact-head CI + standalone Verify success. Do not merge based on old run results.
- #319 has not been merged and is not Production. Current Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until post-merge checks and custom-host smoke pass.

---
## Latest response-inspection test checkpoint — 2026-11-30

- Active work: [Issue #318](https://github.com/yqh-core/dev-tools/issues/318), [PR #319](https://github.com/yqh-core/dev-tools/pull/319). Latest exact feature head: `c0ffce2622d336f35b0373b0d0ff8fe35a0ad2c3`.
- The response-search feature reuses shared, unit-tested `searchBody`, `utf8Bytes` and `formatBytes`; searches the formatted post-redaction body only; displays line/occurrence counts, no-match, clear and shown-body UTF-8 size. Query resets on response and selected-request changes.
- The selection-reset E2E was aligned with the existing app lifecycle: selecting another request clears the old response panel. It asserts the old panel disappears, switching back does not trigger Relay, and the next explicit Send displays an empty search query. This avoids asserting that an obsolete response remains visible.
- Latest exact-head runs #46343330087 (CI) and #46343330079 (API Studio Verify) were QUEUED immediately after push. Previous feature-head runs #46343191336/#46343191359 were on older SHA `3f81b6d` and do not verify `c0ffce2`.
- Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until #319 merges and its merge-SHA custom-host Production smoke passes. PR #319 remains OPEN.
- PR #317's checkpoint branch must be updated against this latest feature SHA and pass its own exact-head CI/Verify before merge.

---
## Latest exact-head update — 2026-11-30, expanded request-selection regression

- Active API Studio response-inspection work remains [Issue #318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319).
- The latest feature head is now `3f81b6d0388b28ee35d275969c7c0d9cb03892fa`. It adds an explicit E2E case for switching from the response-producing request to a different request and back, asserting the previous response-body search query is cleared and Relay attempt count remains unchanged.
- This closes the previously uncovered part of the acceptance: query reset is tested both on a new response (503 retry → 200) and on selected-request changes. The desktop/mobile first-request scenario runs at both widths.
- Earlier head `e4e3d14` standalone API Studio Verify [#46342683958](https://github.com/yqh-core/dev-tools/actions/runs/46342683958) SUCCESS; CI [#46342683952](https://github.com/yqh-core/dev-tools/actions/runs/46342683952) was still in progress at the last read. These do not verify the new `3f81b6d` commit. No run for the newest SHA was visible immediately after push; re-read Actions and require new exact-head CI + Verify green.
- PR #319 remains OPEN and not merged. Production baseline remains `8fc1ec7f643f7349a68400e1f3557dd129cef458` until the response-inspection slice merges and passes its custom-host Production smoke.
- PR #317's own new exact-head CI/Verify are also re-triggered by this checkpoint update. Re-read its branch SHA and checks before merging the long-term memory PR.

---
## Latest live plan update — 2026-11-30, API Studio response-inspection slice

- **Production Main SHA:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`, fully verified after #316 merge (Main CI/Verify + API Studio custom-host Production smoke).
- **Active P2:** [#318](https://github.com/yqh-core/dev-tools/issues/318) / [PR #319](https://github.com/yqh-core/dev-tools/pull/319), exact head `e4e3d14c185a51af34b91ba854a16b4260a6cb6d`. Searchable response-body viewer reuses tested shared helpers, filters only redacted display text, shows matched/total and occurrences, no-match and clear state, reset on response/request changes, and UTF-8 size labelled as shown. No wire Content-Length claim or Relay/storage change.
- **Checks:** CI #46342683952 and Verify #46342683958 were IN PROGRESS at last check; lint, relay checks, tests and typecheck passed; build and browser acceptance not final. Exact-head green and post-merge custom-host Production smoke are required.
- **Documentation:** API Studio first-request guide now explains response search and shown-byte-size semantics in one concise section. [PR #317](https://github.com/yqh-core/dev-tools/pull/317) maintains durable handoff/control board/roadmap; this latest status is being synchronized and its own CI/Verify will rerun.
- **Portfolio:** all ten products preserve their own visual identity; same reusable task UX/release method, not a single template. Main homepage broad redesign remains closed; #257 consent behavior and #258 task demo remain complete. Main 390/1440 visual geometry was production-verified.
- **Automation:** Product Execution failed generically/no deliverable; UX QA covered Main ETA #250 only; weekly SEO review absent from current live inventory/unknown. No manual runs/schedule changes. GSC/AdSense low sample monitor-only.
- **Next order:** finish #319 exact-head tests → merge and verify Production → continue API Studio #303 response/error recoverability and professional concise tutorials → select one other ACTIVE site at a time. Keep #221 Relay spend/capacity and abuse-control checks separate/owner-gated; do not bypass DigImg security gates or HOLD/FROZEN site states.

---

# DigDevBox long-term execution roadmap — 2026-11-30

## Live execution update — 2026-11-30 API Studio tree-navigation merge

- **Current Main:** `yqh-core/dev-tools@8fc1ec7f643f7349a68400e1f3557dd129cef458`; PR #316 MERGED, Issue #315 CLOSED.
- **Feature-head gates:** CI #46339864018 SUCCESS and API Studio standalone Verify #46339863956 SUCCESS; product browser suite 29/29. Merge-SHA general CI #46340923720 and Verify #46340923689 were IN PROGRESS at last read. Do not claim the new code is Production-verified until post-merge gates and the `apistudio` custom-host smoke pass.
- **Production-verified code baseline:** `8fc1ec7f643f7349a68400e1f3557dd129cef458`; merge-SHA CI #46340923720, Verify #46340923689 and API Studio custom-host Production smoke #46341367526 all SUCCESS. Main Post-deploy SEO smoke #46341367418 also SUCCESS.
- **Change:** keyboard navigation/accessibility for the existing Collection / Folder / Request tree; no data schema, Relay/Cloudflare settings or visual rebrand. Preview passed on feature head and is not Production.
- **Memory PR:** [PR #317](https://github.com/yqh-core/dev-tools/pull/317) contains current handoff, control board, roadmap and dated session log updates; re-read its checks and merge state.
- **Portfolio:** Main broad homepage redesign remains closed; five task groups/full catalogue and API Studio flagship remain. #257 consent fix and #258 task demo already merged. Ten products retain individual art direction. Production visual QA [#46341367418](https://github.com/yqh-core/dev-tools/actions/runs/46341367418) passed light/dark desktop and mobile captures at 1440px/390px; geometry confirms no horizontal overflow or cookie/preview/card overlap. Do not reopen a broad redesign based on this evidence; use the captures as a regression baseline.
- **Automation:** Product Execution latest run failed generically/no deliverable; UX QA covered Main ETA #250 only; Weekly SEO Growth Review absent from live listing with UNKNOWN state. No reruns/schedule changes. GSC/AdSense low-sample monitor-only.
- **Next:** API Studio #303 P2/P3 workflow reliability, request/response comprehension, error recovery and concise professional guides → next ACTIVE site one scoped task at a time. #221 Relay spend/capacity and cross-path/multi-IP acceptance remain owner-gated.

---

**Owner direction:** build a portfolio of task-focused, dependable products with a deliberate discovery surface, not ten simultaneous redesigns.  
**Source-of-truth product/code baseline:** `yqh-core/dev-tools@67e5f1f6321dba8028b603005ec4d63b13f12f84` (latest site code and production checks; API Studio custom-host smoke #46332596012 passed 15/15 and Issue #308 is closed).  
**Current repository main SHA:** `yqh-core/dev-tools@748316475dfd1debef05a29cc6dcda3c002209d8` (documentation-only PR #310 merge; no app/site code changed after the product baseline).  
**Current control board:** [strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md](DIGDEVBOX_EXECUTION_CONTROL_BOARD.md)  
**API Studio 90-day execution issue:** [dev-tools #303](https://github.com/yqh-core/dev-tools/issues/303)  
**Latest portfolio reconciliation:** [2026-11-30 run record](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md)

This plan supersedes outdated status claims in older handoffs, while preserving them as historical records. It is an execution plan, not a declaration that every release, user validation or commercial milestone is complete.

## 1. Product vision and measurable outcomes

Build DigDevBox into a focused family of developer products. Each product should make one important job easy to discover, complete, understand and repeat. Over the next 90 days the work should result in:

1. **A clear acquisition hierarchy:** Main promotes a small number of mature tasks, with API Studio as the independent flagship. Search, category navigation and the complete catalogue remain intact.
2. **Reliable core journeys:** first use, normal completion, output understanding, error recovery, data portability, responsive access and accurate privacy boundaries are verified task by task.
3. **An evidence-based roadmap:** competitor observations produce a concrete implementation, an explicit defer decision or a measured no-go—not a feature-count wishlist.
4. **Responsible product economics:** free personal workflows remain useful; server-side paid capabilities are considered only when demand, security, support and operating costs can be demonstrated.

Evidence stages stay distinct: proposed, implemented, tested, merged, deployed, production-verified, user-validated and commercially validated are not interchangeable.

## 2. Portfolio investment order

| Product | Investment posture | Core task and long-term objective | Execution boundary |
|---|---|---|---|
| DigImg | **ACTIVE · Tier A / first reliability WIP** | Reliable image optimization, target-size/batch exports, transparent format/metadata handling | PR #41 first; blocked on owner-side Windows Runner security A–D. No rebase/push/dispatch on that persistent host before verified remediation. |
| DigDevBox Main | **ACTIVE · Tier A / discovery and acquisition** | Help developers quickly find and complete a task; preserve quick API debugging and guide users to API Studio | Broad homepage redesign is closed. Keep the five existing task groups and full catalogue. Only fix reproducible discovery, task or responsive defects. |
| API Studio | **ACTIVE · independent tenth product** | No-account browser workflow: create/import → send → inspect → assert → save → reuse safely | Independent Production host is live. Product quality, adoption and remaining Relay acceptance now tracked in #303/#221, not in a repeated launch-preparation loop. |
| StreamPlay | Selective maintenance/growth | URL → play/analyze → diagnostics → recover | One measurable workbench/reliability issue at a time. |
| IP Locator | Selective maintenance/growth | Current IP / IPv4/IPv6 → source-attributed network report → CIDR/DNS tasks | Clearly describe data provenance and approximation; avoid unsupported precision claims. |
| Forge Notes | Supporting editorial asset | Original, reproducible technical tutorials that lead to useful product tasks | Editorial quality and meaningful internal links; no thin content volume. |
| ImageForge / Draw | **HOLD** | Preserve the editor/canvas product | Critical security, availability or compatibility fixes only. |
| DigTTSReader | **HOLD** | Preserve long-document reading desk | Critical reliability/security/compatibility only. |
| Fangdai | **MAINTAIN ONLY** | Preserve its Chinese-market mortgage calculator model | Critical calculation/security/availability only; do not relabel as a US mortgage calculator. |
| Geek Typing | **FROZEN** | Preserve the stable typing product | Critical security/availability/compatibility only; no redesign or feature expansion. |

The ten products share evidence and release standards, not a common visual system. Main remains light-first with neutral surfaces and violet actions; API Studio retains its own dark developer-workbench identity. Other sites keep their own brand and audience.

## 3. Main-site featured tool strategy — use what already exists

### Current implementation verified in source

`src/pages/Home.page.vue` already defines five flagship task groups:
- **API:** API Studio is the primary route; API Debugger remains a distinct quick one-off route.
- **JSON:** JSON Workspace is the primary route, with formatter, diff, YAML/CSV and CSV-to-JSON paths.
- **JWT:** JWT Parser is primary, with Base64 support nearby.
- **Conversion:** Percentage Calculator is primary, with ETA, URL, Base64, date and unit tools.
- **Network:** HTTP Status Checker is primary, with HTTP headers, IPv4 subnet and WHOIS tasks.

The same source contains three actual browser-local interactive demo tasks: JSON formatting, JWT decoding and Regex matching. The JWT demo explicitly reports that a signature is present but **not verified**. These are local sample transformations; do not present them as live network requests.

`src/pages/ToolsCatalog.vue` preserves the full directory—101 links across 10 categories in the inspected registry snapshot—and a dedicated API Studio flagship card. Keep that long-tail discovery surface.

### Recommendation decision

- Lead with **API Studio** as the flagship product recommendation, not a generic "most popular" claim.
- Keep **API Debugger** visible as the fast one-request option; avoid forcing every casual debugging visit into the larger Studio workspace.
- Keep the strongest task examples inside the five existing clusters: JSON Workspace, JWT Parser, Regex Tester demo, HTTP Status/Headers and the conversion tools.
- Keep the interactive demo truthful, local and immediately useful. An output should be reproducible, show relevant limits, and link to the real tool.
- Do not create duplicate "popular tools" rows or replace the existing five task groups. Do not remove search, categories, Browse All or any full catalogue links.
- No traffic ranking, "most used", conversion uplift or user popularity claim without trustworthy usage evidence. Select recommendations on task breadth, correctness/reliability, first-use clarity, responsive acceptance, privacy/data boundaries and maintainability.

**Next homepage work is evidence-led maintenance, not a new redesign.** Reopen the layout only for a reproduced mobile/desktop problem or a verified task-discovery gap. Keep Main's existing light-first neutral/violet styling; never apply API Studio's separate theme to Main or vice versa.

## 4. API Studio — 90-day execution path

The separate 90-day backlog is [Issue #303](https://github.com/yqh-core/dev-tools/issues/303). This roadmap gives its strategic sequence.

### P0 — prove the independent Relay operating envelope

The independent Pages project `apistudio` is Production deployed at `https://apistudio.digdevbox.com`. Its SQLite-backed Durable Object Relay is in shared mode. That is a measured milestone; it is not proof that the Main project can safely use the same mode.

Issue #221 was reopened because the issue had been closed while its own latest evidence still said several acceptance gates were open. Remaining work:
1. Capture actual Cloudflare account usage, spend ceiling, alert thresholds, existing account workloads, DO request/duration/SQLite write/storage usage and Worker CPU/subrequest budget.
2. Prove same-real-client-IP continuity across distinct execution paths without spoofing `cf-connecting-ip`. Capture privacy-safe identity evidence only.
3. Separately run a bounded second-network/multi-IP distribution test under an explicit request ceiling; report p50/p95/p99. It is not the same-IP cross-path test.
4. Assert four concurrent leases, release and 20-second expiry on the deployed Worker. Unit tests remain useful regression tests but are not Production proof.
5. Review whether cross-product shared quotas are desirable, then write a canary/rollback plan before considering Main `coderkit`.

**Decision:** Main `coderkit` stays local mode until every account, cross-path and operational gate is evidenced and the owner-side change is authorized. No load tests before cost limits and current usage are known.

### P1 — prove the user task before adding breadth

Run a small, consented task-based evaluation with API developers when participants are available (planning target: 5–10 participants over 90 days; this is a target, not a completed sample). Measure:
- first successful response and time-to-first-response;
- request import, collection save/reopen and backup/restore success;
- OpenAPI refresh conflict understanding and safe preservation of user-authored values;
- collection-run status/failure recovery comprehension;
- secret masking/storage boundary understanding;
- narrow mobile and desktop workbench usability.

Record participant count, task script, observed failure, severity and a regression test. Do not invent adoption, satisfaction, quote or conversion metrics.

### P2 — choose small improvements, one implementation WIP at a time

**Delivered 2026-11-30:** PR [#307](https://github.com/yqh-core/dev-tools/pull/307) merged the conservative JSON request-history redaction slice at `10ec572bc42e2341e86ca70fb57d005634dd0af6`. It masks common credential-like keys in valid JSON history snapshots only; outbound values remain unchanged. Exact feature-head CI #46288434705 and API Studio Verify #46288434714 passed. Merge-SHA CI and production deployment must be checked in `DEVELOPER_HANDOFF.md` before claiming post-deploy verification. Full scope/limitations are in [the dated execution record](../ops/engineering-sessions/2026-11-30-api-studio-request-history-privacy-delivery.md).

The product already has request editing/sending, response inspection, collections/folders, environments/variables, authorization, assertions/scripts, collection-run progress/cancel, Request History, Postman/OpenAPI import, conflict-aware local OpenAPI refresh, data backup/restore and five task guides. The marketing page already has an illustrative four-step walkthrough, clearly labelled as sample-only and non-sending.

Therefore prioritize defects from actual use: reliability, error messages/recovery, keyboard/touch accessibility, response-body inspection, import/restore safety and clear security boundaries. Before changing scripting, re-read `docs/api-studio/PM_SUPPORT_MATRIX.md`: some `pm.*` APIs are intentionally partial/unsupported and fail closed; the documented script runtime is not an absolute malicious-code security boundary.

Defer broad GraphQL/gRPC/WebSocket/MQTT expansion until sessions and support requests establish demand and the protocol/relay/security impact can be designed. No superficial Postman/Apidog parity.

### P3 — make growth truthful

Use Main as discovery, task-focused guides and the existing guided demo as proof. Do not claim sample UI sends a real request. Improve onboarding and troubleshooting from observed problems. Do not claim customer counts, traffic, uptime or revenue without verified measurements.

### P4 — commercialize delivered server-side value, not the basic task

Keep individual HTTP testing, collections and data portability useful without an account. Only evaluate team sync, shared workspaces, hosted secrets, shared environments, published docs and organization governance after real demand plus a secure server-side data/identity/retention/cost/support model exists.

## 5. Competitor review translated into product decisions (2026-11-30)

| Competitor | Current observed strength | What API Studio should learn | What to defer |
|---|---|---|---|
| Postman | Broad protocol coverage (HTTP, GraphQL, gRPC, WebSocket, MQTT), configurable auth and pre/post-request scripting; lifecycle and AI-assisted debugging direction | Clear request/response surface, predictable auth and repeatable test feedback | Entire protocol matrix, AI platform, cloud lifecycle breadth |
| Hoppscotch | Free personal API workflow; its 2026-11 release moves shared workspaces/collaboration to paid organization tiers and offers export/migration | Keep the individual no-account journey valuable; make export/migration and future team boundary explicit | Accounts and paid collaboration before a secure shared backend exists |
| Bruno | v4.4.0 adds collection-linked OpenAPI sync with value preservation, one-click secret marking and 1Password integration | Keep spec refresh conflict-safe; strengthen sensitive-field warnings/redaction and transparent secret handling | Git-native desktop/CLI model and external secret-manager integrations absent a clear user need |
| Apidog | Comprehensive team API lifecycle: visual design/specification, response validation, request orchestration, mocks and self-hosted runners | A future team offering would need complete lifecycle and admin story, not a superficial collaboration flag | Broad team platform, mocks, database connections and self-hosted runner in the current no-account personal slice |

Official primary sources:
- Postman API Client: https://www.postman.com/product/api-client/
- Hoppscotch v2026.11.0, 2026-11-23: https://hoppscotch.com/releases/release-notes-v2026-11-0
- Bruno changelog, v4.4.0 on 2026-11-24: https://www.usebruno.com/changelog
- Apidog introduction: https://docs.apidog.com/introduce-apidog-643492m0

This is public-documentation comparison, not hands-on load/accuracy benchmarking, paid plan verification or customer research. Recheck product tiers before any pricing/packaging decision.

## 6. Cross-portfolio execution sequencing

**Do now / independently:**
- API Studio: follow #303 and #221; task-based product evaluation and a bounded UX defect can advance without changing Main Relay.
- Main: preserve existing featured groups; improve only a verified tool journey or access defect.
- Main acquisition/product documentation and evidence can proceed in dev-tools PRs while the separate governance audit gate is blocked, provided no governance threshold or release bypass is attempted.

**After owner prerequisite:**
- DigImg: close Windows Runner audit A–D; only then full-worktree rebase/merge of PR #41, resolve all conflicts, clean `npm ci`, full tests/typecheck/build/verify, actual browser ZIP download and extraction, mobile delivery and Network/egress acceptance. Keep Draft until exact-head results are green.

**Selective and bounded:**
- StreamPlay and IP Locator: one task each only with a reproduced user problem.
- Forge Notes: publish original how-to/review material when it helps users finish a product task, not generic SEO volume.

**Protected holds:** no feature expansion for ImageForge, DigTTSReader, Fangdai or Geek Typing outside the boundaries in §2.

## 7. Release and evidence standard

Every implementation slice must record:
- exact repo, branch, base/head/merge commit and changed-file scope;
- exact CI, Verify, Preview and Production deployment IDs with terminal outcomes;
- unit/contract/type/build and real browser interaction results, screenshots at 390×844 and 1440×900 (plus narrower viewports when implicated);
- task path, empty/error/success/recovery states, keyboard/focus/contrast and EN/ZH copy as applicable;
- privacy/network/secret boundaries and what was not tested;
- post-merge checks and Production smoke separately;
- user-validation and commercial-validation evidence separately;
- one next action.

No bypassing branch protection, security runner controls, Relay spend boundaries, audit thresholds, or owner-side credentials/account controls. A scheduled task firing, Preview deployment, green PR check or issue closure is not proof of a different stage.

## 8. Analytics and automation cadence

- Current live automations: Product Execution (daily flexible, ID `6b07931a698c8191a5a948c912d627ba`) and Weekday Product UX QA (Mon–Fri flexible, ID `6b07931b2678819186ee54e818945c69`), enabled in America/Chicago. Prompt overrides were refreshed on 2026-11-30; IDs, enabled states, schedule and timezone unchanged.
- Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler error and no diagnostic payload. It is not a completed product review.
- UX QA latest completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250, not API Studio or the full portfolio.
- A separate Weekly SEO Growth Review was not present in the live automation list. Its existence/enabled state is UNKNOWN. The historical 2026-11-23 scheduled attempt failed generically with no crawl/GSC/GA4 output.
- GitHub's weekly technical crawl workflow is separate; do not call it a completed SEO Growth Review.
- Keep low-sample GSC/AdSense interpretation signal-driven and monitor-only. Keep technical crawl/canonical/sitemap and post-deploy smoke as release checks.

See [the dated automation audit](../ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md) for exact IDs and run/result reconciliation.

## 9. Governance source-of-truth boundary

The cross-project governance repository has stale README/START_HERE/automation register statements about the prior API Studio host and Relay state. These files cannot be directly pushed around the audit gate; governance issues #25 (queue) and #26 (C18 historical evidence) remain separate. This product-repository roadmap and issue #13 correction comment do not claim that the governance entrypoints have been reconciled or the audit gate has passed. Bundle those governance edits into a normal reviewed PR when the C18/#25 route is restored.
