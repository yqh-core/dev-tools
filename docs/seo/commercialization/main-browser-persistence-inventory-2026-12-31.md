# DigDevBox Main browser-persistence inventory — 2026-12-31

## Scope and evidence boundary

- Repository: `yqh-core/dev-tools`; application-source baseline: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Recursive tree/path inventory at the source baseline enumerated 566 production-code candidate paths: 134 `src/tools/**/*.vue` files, 282 non-test `src/tools/**/*.{ts,js}` files, and 148 non-tool `src/**/*.{vue,ts,js}` files. This is path coverage, not proof that every candidate's contents were read. Content-level review was bounded to the exact source files listed in this document and its dated addenda; it did not inspect all 566 candidate contents. The 58 distinct tool keys below are confirmed findings, not an exhaustive proof that no additional persistence or network paths exist.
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


## 2027-01-02 addendum — API Studio and custom event beacon

**Read-back baseline:** `dev-tools/main` source commit `dc74c2f2dcd7650e5247e6ca5ad04fbffde9322c`. This addendum records source-level facts only. It is not runtime acceptance, a production configuration check, or a complete provider-retention assessment.

### API Studio persistence paths

Inspected source blobs:

- `src/pages/ApiStudio.page.vue` — `ccd6f01148cdefbe6ee30c53828d8bc1ea752109`
- `src/tools/api-debugger/request-history.ts` — `0dd41d5138f2249f68d03062ad258e41803a7947`
- `src/tools/api-debugger/collection-run-history.ts` — `9b2cca0c49ac54e792448ee3fd901c7696fa3312`

API Studio persists or reads the following origin-local data families:

- `api-studio:tree`: collection/folder/request tree.
- `api-studio:selected-environment`: selected environment name.
- `api-studio:request-history`: up to 50 request-history entries with a 30-day retention policy.
- `api-studio:collection-run-history`: up to 25 run summaries, up to 100 result rows per run, with a 30-day retention policy and a 512 KiB serialized-size cap.
- Shared legacy stores read during migration/compatibility: `api-debugger:env`, `api-debugger:saved`, and `api-debugger:collection-scripts`. These are shared with API Debugger and must not be counted twice.

The request-history implementation applies best-effort redaction to common credential-like header/query/body fields; its source explicitly describes the JSON field-name heuristic as bounded, so it is not comprehensive secret detection. Collection-run history is an allow-listed summary: it excludes raw URLs, headers, bodies, response data, raw errors, scripts and environment values; it retains labels and operational result metadata.

### Clear/reset coverage

The API Studio component has separate clear actions for request history and collection-run history. These actions rewrite their respective history keys. The inspected component does not establish a single user-facing action that clears the collection tree, selected environment, shared environment, legacy saved requests/scripts, and both histories together. Do not describe the two history buttons as a complete API Studio data wipe. Any future consolidated clear action must explain its scope, avoid deleting data unexpectedly, and verify persisted keys after confirmation.

### Custom Image Compress event beacon — consent boundary

The Image Compress callsite and shared analytics implementation were inspected:

- `src/tools/image-compress/image-compress.vue` — `e363adb7dbacf32aeb9d9e81ce4712891d70ae74`
- `src/lib/analytics.ts` — `73b44d43b210aa9a3245125ff1d44d9fa527eb0d`

The callsite queues anonymous tool/event/timestamp/session/sequence events and flushes them to `https://metrics.digdevbox.com/collect` through `navigator.sendBeacon()`. The inspected callsite does not consult the saved GA4 analytics-consent choice. The existing GA4 consent gate therefore cannot be treated as consent for this separate custom beacon. Source comments and payload shape do not establish whether the collector is deployed, what it stores, provider-side retention, or whether account-level logging is enabled.

**Required disposition:** keep this path within the integrated #787 privacy review. Do not claim that GA4 opt-out suppresses the custom beacon, do not equate this with collection of file contents, and do not publish new legal copy until the collector's actual deployment/configuration/retention and the intended consent basis are established. No event, tool input, file or credential was sent during this source review.

### Evidence boundary and next work

- This is a bounded source addendum, not the completion of #787's full inventory, clear/reset UX, regression coverage or runtime acceptance.
- Preserve S1–S12 / S1′ public-copy freeze, #730 Production marker-parity gate and #196 AdSense/CMP gate.
- No GSC, GA4 reports, traffic, ranking, ad-performance or revenue data were accessed.
- No product code, public policy, consent settings, collector configuration, deployment or partner integration was changed.


## 2027-01-02 scope clarification

The original scope wording above has been corrected to distinguish the complete recursive path inventory from semantic source-content inspection. The 566 count describes enumerated production-code paths only; it must not be represented as 566 files whose contents were all audited. The 58 tool storage keys and separately listed shared/API Studio/consent paths are confirmed source findings. Remaining helper, callsite, endpoint, configuration and runtime coverage stays open under Issue #787 until individually evidenced. This clarification does not change any product behavior, public privacy wording, consent configuration, deployment or commercial integration.
