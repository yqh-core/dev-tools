# API Studio live reconciliation — 2026-12-14

## 2026-12-14 live reconciliation — API Studio security disposition and next gate

**Main inspected:** `3a8f101938bbfcdcd6570ca25837d0add644bc42` (Main push CI #49296948465 SUCCESS; Main Verify #49296948400 SUCCESS). These checks validate the documentation-only Main checkpoint, not a new application deployment.

- Re-read the required project entry, agent rules, developer handoff, execution board, roadmap, ten-product matrix, UX method, engineering-efficiency method and `docs/api-studio/PM_SUPPORT_MATRIX.md` against the live Main checkpoint.
- API Studio remains free, no-account and browser-local, with explicit Send/Run network behavior. Shipped response inspector, Postman Environment import/export, auth inheritance, assertion re-evaluation and run history are not candidates for duplication.
- PR #530 (`af59c02636ecf6b13526f420a7b3ca2cd76c2ea6`) was closed without merge. Its successful CI/Verify/Preview evidence proves only the Preview experiment; it does not resolve prototype-chain constructor escape or configurable guard deletion/redefinition. The Preview-only Worker `unsafe-eval` policy is not a Production security fix. Keep Production CSP, CORS, DNS and Cloudflare settings unchanged.
- Collection portability remains the next correctness candidate: current collection variables are workspace-wide maps and the persisted collection tree is a single root; merging another imported tree cannot preserve same-name/different-value variables across collections. Do not silently copy collection variables into the shared map.
- Future acceptance: stable collection identity; isolated same-name/different-value variables across two collections; nested folder execution; consistent Request/Runner resolution; disabled and secret metadata preservation; Postman v2.1 import/export preview with explicit merge/replace/conflict decisions; backup migration and safe redacted export; no Relay/network calls during preview; legacy backup compatibility; desktop/mobile browser coverage.
- Script runtime changes must re-read the pm.* matrix and keep unsupported APIs fail-closed. A future security fix requires a capability-limited interpreter/AST design and negative tests for prototype/constructor escape, guard mutation, fetch/XHR/WebSocket/Worker/importScripts/beacon and module loading.
- Main source/API review only. No checkout/runtime was available; no local tests, new Preview, Production browser journey, deployment, or product implementation was run. No Production acceptance is claimed.
- Automation reconciliation: current `last_run.id=954b84bd-c704-8326-8a4c-253bf46b065f` was `in_progress`, while `latest_result.run_id=5211f167-bf04-8320-a6ad-903c0e455a92`; the prior result was not attributed to this run. Automation configuration was not changed.
- Issue #221 owner gates remain untouched. No Cloudflare/Worker/DO/WAF/DNS/billing/secrets/account, load-test or cross-product Relay mutation.

**Next action:** re-read live Main and all open repository code PRs before starting the single collection-identity/variable-scope code WIP; do not begin until a runnable checkout and full test batch are available.

