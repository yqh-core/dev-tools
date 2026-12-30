# DigDevBox Main browser-persistence inventory — 2026-12-31

## Scope and evidence boundary

- Repository: `yqh-core/dev-tools`; application-source baseline: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Read-only source pass: all 134 `src/tools/**/*.vue` files, all 282 non-test `src/tools/**/*.{ts,js}` files, and all 148 non-tool `src/**/*.{vue,ts,js}` files were inspected for VueUse storage helpers and browser persistence primitives. Relevant policy, API Studio, consent and tool files were fetched directly.
- This is source-level inventory, not a browser-runtime or Production verification. It does not prove every code path executes or that the listed stores are the only storage mechanisms in all dependencies.
- No GSC, GA4, traffic, ranking, ad-performance or revenue data was accessed. No tool input was submitted or transmitted during this review.

## Findings

### Tool-level persistence

The source pass found **58 distinct tool storage keys across 31 tool modules**. The stores include both preferences and user-provided content; they must not be described collectively as harmless interface preferences.

Affected modules:

1. API Debugger
2. ASCII Text Drawer
3. Base64 String Converter
4. Benchmark Builder
5. Color Contrast Checker
6. CSV to JSON
7. Fullwidth Converter
8. HTML WYSIWYG Editor
9. HTTP Status Checker
10. IPv4 Address Converter
11. IPv4 Range Expander
12. IPv4 Subnet Calculator
13. JSON to Code
14. JSON to GET Params
15. JSON Formatter
16. JSON Workspace
17. List Converter
18. MAC Address Generator
19. MIME Types
20. Morse Code Converter
21. Nano ID Generator
22. Percentage Calculator
23. PX/REM Converter
24. RMB Uppercase
25. Text Replacer
26. ULID Generator
27. UUID Generator
28. WHOIS Lookup
29. XML Formatter
30. YAML Viewer
31. Regex Tester

Examples of persisted user content include JSON/YAML/CSV/text/HTML/regex input, request URLs and bodies, HTTP/WHOIS targets, environment values, request headers, saved requests and history. Percentage Calculator persists batch-history input under `digdevbox.percentage-calculator.batch-history.v1`. Regex Tester uses `useQueryParamOrStorage` and persists its regex under `regex-tester:regex` when a non-default URL parameter is not present.

### API Debugger and API Studio

API Debugger has nine `useStorage` keys:

- `api-debugger:method`
- `api-debugger:url`
- `api-debugger:headers`
- `api-debugger:body`
- `api-debugger:env`
- `api-debugger:history`
- `api-debugger:saved`
- `api-debugger:assertions`
- `api-debugger:collection-scripts`

This includes request content and potentially reusable credentials. The source explicitly notes that raw credential headers can remain in browser localStorage in plaintext. UI masking of Secret values is not encryption. The current UI has clear-history and clear-assertions actions plus per-item deletion paths, but no single visible clear-all action for every persisted key.

API Studio adds these distinct keys:

- `api-studio:tree`
- `api-studio:selected-environment`
- `api-studio:request-history`
- `api-studio:collection-run-history`

It also reads shared API Debugger stores (`api-debugger:env`, `:saved`, and `:collection-scripts`) in compatibility/migration flows; do not count those shared stores twice. Request and collection-run history have their own retention/normalization logic.

### Shared application state

Other source-confirmed browser persistence includes:

- `locale` — saved language selection.
- `api-studio:theme` — API Studio theme preference.
- `menu-tool-option:collapsed-categories` — collapsed tool-menu categories.
- `isMenuCollapsed` — menu layout preference.
- `digdevbox:guide-seen` — guide expansion preference.
- `favoriteToolsName` and `recentToolsName` — tool favorites and recent-use paths.
- VueUse `useDark` preference — theme state managed through the library default.
- `digdevbox:guide-seen` and other UI preferences are distinct from tool input storage.

The API Debugger → JSON Workspace large-response handoff uses `digdevbox:ws-handoff`; it is written to localStorage and removed when JSON Workspace consumes it. This is a one-time handoff, not a durable workspace store.

### Analytics consent

`public/analytics-consent.js` maintains a separate analytics-consent state and related cookies. It is an analytics-only consent mechanism, not advertising consent and not evidence of a Google-certified IAB TCF CMP. Keep these concepts distinct in the policy and UI.

## Privacy-policy impact

The current bilingual privacy policy says tool input is not stored and describes only one saved interface preference. Those blanket statements do not match the source baseline above. Browser-local persistence, URL/share/export payloads, one-time handoff, first-party relay requests and third-party requests are different data paths and must be documented separately.

The public policy and shared footer are protected by S1–S12 / S1′. Do not edit them piecemeal. This inventory is evidence for one integrated remediation batch.

## Required integrated remediation after gates

1. Reconcile each key's data shape, sensitivity, retention, clear/reset path and whether it is a preference or user-provided content.
2. Distinguish transient in-memory processing, browser persistence, URL/share/export, one-time handoff, first-party relay and third-party network requests.
3. Provide an obvious clear/reset path for each persisted user-data family. API Debugger needs a visible clear-all action covering request state, environments, saved requests, history, assertions and scripts, with a safe confirmation and no accidental loss.
4. Add point-of-use disclosures for plaintext credentials and any other sensitive local persistence; do not imply that masking is encryption.
5. Add regression checks that detect new/renamed storage keys and keep the source inventory, UI disclosures and EN/ZH policy aligned.
6. Update bilingual policy and shared privacy disclosures as one formally reviewed batch, after the Main release gate and S1–S12 / S1′ copy clearance.
7. Verify exact-SHA CI/Verify/Preview and the affected production journeys separately; a docs build is not Production acceptance.

## Gates and non-goals

- Issue [#730](https://github.com/yqh-core/dev-tools/issues/730) remains OPEN / fail-closed for Production deployment-transition marker parity. Do not create a dummy deployment or weaken its assertion.
- Issue [#787](https://github.com/yqh-core/dev-tools/issues/787) remains OPEN until the complete data-flow inventory, UX, regression and formal bilingual policy gates are satisfied.
- Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and certified-CMP evidence.
- Do not add telemetry, cloud sync, account requirements, paid storage, new ad placements or partner data transfers.
- Never treat tool inputs, files, credentials, API payloads or saved workspaces as leads.

## Source map

- `src/tools/api-debugger/api-debugger.vue`
- `src/tools/api-debugger/store.ts`
- `src/tools/api-debugger/engine.ts`
- `src/tools/json-viewer/json-viewer.vue`
- `src/tools/json-workspace/json-workspace.vue`
- `src/tools/percentage-calculator/percentage-calculator.vue`
- `src/tools/regex-tester/regex-tester.vue`
- `src/pages/ApiStudio.page.vue`
- `src/tools/api-debugger/request-history.ts`
- `src/tools/api-debugger/collection-run-history.ts`
- `src/tools/tools.store.ts`
- `src/composable/queryParams.ts`
- `src/App.vue`
- `src/layouts/tool.layout.vue`
- `src/stores/style.store.ts`
- `src/components/CollapsibleToolMenu.vue`
- `public/analytics-consent.js`
- `src/content/legal/privacy.en.md`
- `src/content/legal/privacy.zh.md`
