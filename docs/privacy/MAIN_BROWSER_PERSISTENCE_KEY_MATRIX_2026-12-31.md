# Main browser-persistence key matrix — 2026-12-31

**Status:** SOURCE-INVENTORY / DOCUMENTATION BASELINE — NOT RUNTIME-VERIFIED  
**Repository:** `yqh-core/dev-tools`  
**Application source baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`  
**Tracking issue:** [#787](https://github.com/yqh-core/dev-tools/issues/787)

## Purpose and boundaries

This matrix converts the 2026-12-31 source inventory into a key-by-key remediation aid. It is intended to prevent inaccurate privacy claims and to scope one integrated future implementation: storage inventory, clear/reset UX, point-of-use disclosure, EN/ZH policy alignment and regression coverage.

It is not proof of browser-runtime behavior, production deployment, server-side receipt, or data exfiltration. A browser-local key does not by itself mean data is transmitted to DigDevBox. Network-backed operations and user-initiated exports/shares are recorded separately.

The 58 tool keys below were reconciled against the source baseline, across 31 tool modules. The inventory is not a count of every shared application/API Studio/consent key. Shared paths and the one-time handoff are listed separately.

## Storage semantics used in this inventory

- The VueUse `useStorage` / `useLocalStorage` calls listed below use browser localStorage by default. The inspected call sites do not configure a general expiry/TTL.
- The Regex Tester uses `useQueryParamOrStorage`: the URL query parameter takes precedence; localStorage key `regex-tester:regex` is the fallback/persisted value.
- Percentage Calculator batch history writes directly to localStorage and retains at most 8 entries.
- API Debugger request history is capped at 50 entries and saved requests at 100 entries. The storage serializer validates/parses these structures; it does not encrypt them.
- JSON Workspace has an explicit Reset action. Its share link encodes current inputs/steps in a reversible Base64URL URL fragment, not encryption; exported state files also include inputs and step settings. The one-time large-response handoff is removed after Workspace consumes it.
- API Debugger stores raw request headers and environment values in plaintext localStorage. Secret masking is presentation only, not encryption.
- A tool's result-clearing action is not necessarily a persisted-key deletion. The acceptance batch must test the persisted value after each clear/reset action.

## 58 tool persistence keys

| # | Module / source | Exact key | Stored shape / purpose | Sensitivity class | Current clear/reset evidence |
|---:|---|---|---|---|---|
| 1 | ASCII Text Drawer — `src/tools/ascii-text-drawer/ascii-text-drawer.vue` | `ascii-text-drawer:font` | Font preset string | Preference | No module-wide clear action verified |
| 2 | ASCII Text Drawer | `ascii-text-drawer:width` | Width number | Preference | No module-wide clear action verified |
| 3 | Base64 String Converter — `src/tools/base64-string-converter/base64-string-converter.vue` | `base64-string-converter--encode-url-safe` | Encode URL-safe boolean | Preference | No module-wide clear action verified |
| 4 | Base64 String Converter | `base64-string-converter--decode-url-safe` | Decode URL-safe boolean | Preference | No module-wide clear action verified |
| 5 | Benchmark Builder — `src/tools/benchmark-builder/benchmark-builder.vue` | `benchmark-builder:suites` | Suite array / benchmark configuration | User-created configuration | UI exposes “Reset suites”; verify it clears the persisted key |
| 6 | Benchmark Builder | `benchmark-builder:unit` | Unit string | Preference | Reset-suites behavior for this separate key requires verification |
| 7 | Color Contrast Checker — `src/tools/color-contrast-checker/color-contrast-checker.vue` | `color-contrast-checker-fg` | Foreground color string | Preference | No module-wide clear action verified |
| 8 | Color Contrast Checker | `color-contrast-checker-bg` | Background color string | Preference | No module-wide clear action verified |
| 9 | CSV to JSON — `src/tools/csv-to-json/csv-to-json.vue` | `csv-to-json:input` | Raw CSV input string | User content | Input is persisted; a reliable persisted-key clear action is not verified |
| 10 | Fullwidth Converter — `src/tools/fullwidth-converter/fullwidth-converter.vue` | `fullwidth-converter:input` | Raw text input string | User content | Input is persisted; a reliable persisted-key clear action is not verified |
| 11 | HTML WYSIWYG Editor — `src/tools/html-wysiwyg-editor/html-wysiwyg-editor.vue` | `html-wysiwyg-editor--html` | HTML document/content string | User content; may contain private markup | No module-wide clear action verified |
| 12 | HTTP Status Checker — `src/tools/http-status-checker/http-status-checker.vue` | `http-status-checker:url` | URL/host target string | User-supplied target | UI `clear()` clears fetched result/error state; it is not evidence that the stored URL key is deleted |
| 13 | IPv4 Address Converter — `src/tools/ipv4-address-converter/ipv4-address-converter.vue` | `ipv4-converter:ip` | IP address string | User-supplied network target | No module-wide clear action verified |
| 14 | IPv4 Range Expander — `src/tools/ipv4-range-expander/ipv4-range-expander.vue` | `ipv4-range-expander:startAddress` | Start IP address string | User-supplied network target | Input clearability is not proof of key deletion |
| 15 | IPv4 Range Expander | `ipv4-range-expander:endAddress` | End IP address string | User-supplied network target | Input clearability is not proof of key deletion |
| 16 | IPv4 Subnet Calculator — `src/tools/ipv4-subnet-calculator/ipv4-subnet-calculator.vue` | `ipv4-subnet-calculator:ip` | IP/CIDR string | User-supplied network target | No module-wide clear action verified |
| 17 | JSON to Code — `src/tools/json-to-code/json-to-code.vue` | `json-to-code:input` | Raw JSON input string | User content | No module-wide clear action verified |
| 18 | JSON to Code | `json-to-code:rootName` | Generated root/type name string | Preference / output configuration | No module-wide clear action verified |
| 19 | JSON to GET Params — `src/tools/json-to-get-params/json-to-get-params.vue` | `json-to-get-params:input` | Raw JSON input string | User content | No module-wide clear action verified |
| 20 | JSON Formatter — `src/tools/json-viewer/json-viewer.vue` | `json-prettify:raw-json` | Raw JSON input string | User content | No module-wide clear-all action verified |
| 21 | JSON Formatter | `json-prettify:indent-size` | Indentation number | Preference | No module-wide clear-all action verified |
| 22 | JSON Formatter | `json-prettify:sort-keys` | Sort-keys boolean | Preference | No module-wide clear-all action verified |
| 23 | JSON Workspace — `src/tools/json-workspace/json-workspace.vue` | `json-workspace:pipeline-v1` | Pipeline nodes, pinned inputs and workflow settings | User content / workflow state | Explicit Reset action exists; verify it clears the stored key and all dependent state |
| 24 | List Converter — `src/tools/list-converter/list-converter.vue` | `list-converter:conversionConfig` | Conversion options object | Preference / workflow configuration | No module-wide clear action verified |
| 25 | MAC Address Generator — `src/tools/mac-address-generator/mac-address-generator.vue` | `mac-address-generator-amount` | Quantity number | Preference | No module-wide clear action verified |
| 26 | MAC Address Generator | `mac-address-generator-prefix` | MAC prefix string | User-supplied network/device value | No module-wide clear action verified |
| 27 | MAC Address Generator | `mac-address-generator-separator` | Separator enum/string | Preference | No module-wide clear action verified |
| 28 | MIME Types — `src/tools/mime-types/mime-types.vue` | `mime-types-show-all-rows` | Show-all-rows boolean | Preference | No module-wide clear action verified |
| 29 | Morse Code Converter — `src/tools/morse-code-converter/morse-code-converter.vue` | `morse-code-converter:input` | Raw text input string | User content | No module-wide clear action verified |
| 30 | Nano ID Generator — `src/tools/nanoid-generator/nanoid-generator.vue` | `nanoid-generator-size` | ID length number | Preference | No module-wide clear action verified |
| 31 | Nano ID Generator | `nanoid-generator-count` | Quantity number | Preference | No module-wide clear action verified |
| 32 | Nano ID Generator | `nanoid-generator-preset` | Alphabet preset string | Preference | No module-wide clear action verified |
| 33 | Nano ID Generator | `nanoid-generator-custom` | Custom alphabet string | User-supplied configuration | No module-wide clear action verified |
| 34 | Percentage Calculator — `src/tools/percentage-calculator/percentage-calculator.vue` | `digdevbox.percentage-calculator.batch-history.v1` | Batch history array (max 8 entries) | User content / calculation history | Explicit Clear history action removes the key; per-item removal also exists |
| 35 | PX/REM Converter — `src/tools/px-rem-converter/px-rem-converter.vue` | `px-rem-converter:input` | Raw numeric/text input string | User content | No module-wide clear action verified |
| 36 | RMB Uppercase — `src/tools/rmb-uppercase/rmb-uppercase.vue` | `rmb-uppercase:input` | Amount input string | User content | Input is clearable; verify whether clearing writes an empty value or removes the key |
| 37 | Text Replacer — `src/tools/text-replacer/text-replacer.vue` | `text-replacer:source` | Source text string | User content | No module-wide clear action verified |
| 38 | ULID Generator — `src/tools/ulid-generator/ulid-generator.vue` | `ulid-generator-amount` | Quantity number | Preference | No module-wide clear action verified |
| 39 | ULID Generator | `ulid-generator-format` | Format enum/string | Preference | No module-wide clear action verified |
| 40 | UUID Generator — `src/tools/uuid-generator/uuid-generator.vue` | `uuid-generator:version` | UUID version enum/string | Preference | No module-wide clear action verified |
| 41 | UUID Generator | `uuid-generator:quantity` | Quantity number | Preference | No module-wide clear action verified |
| 42 | WHOIS Lookup — `src/tools/whois-lookup/whois-lookup.vue` | `whois-lookup:domain` | Domain lookup target string | User-supplied target | UI `clear()` clears lookup result/error state; it is not evidence that the stored domain key is deleted |
| 43 | XML Formatter — `src/tools/xml-formatter/xml-formatter.vue` | `xml-formatter:indent-size` | Indentation number | Preference | No module-wide clear action verified |
| 44 | XML Formatter | `xml-formatter:collapse-content` | Collapse-content boolean | Preference | No module-wide clear action verified |
| 45 | XML Formatter | `xml-formatter:mode` | Format mode enum/string | Preference | No module-wide clear action verified |
| 46 | YAML Formatter — `src/tools/yaml-viewer/yaml-viewer.vue` | `yaml-prettify:raw-yaml` | Raw YAML input string | User content | No module-wide clear-all action verified |
| 47 | YAML Formatter | `yaml-prettify:indent-size` | Indentation number | Preference | No module-wide clear-all action verified |
| 48 | YAML Formatter | `yaml-prettify:sort-keys` | Sort-keys boolean | Preference | No module-wide clear-all action verified |
| 49 | Regex Tester — `src/tools/regex-tester/regex-tester.vue` | `regex-tester:regex` | Regex pattern string; query parameter takes precedence | User content / potentially sensitive expression | No module-wide clear action verified; inspect URL parameter and storage fallback together |
| 50 | API Debugger — `src/tools/api-debugger/api-debugger.vue` | `api-debugger:method` | HTTP method string/enum | Request configuration | No global clear-all action verified |
| 51 | API Debugger | `api-debugger:url` | Request URL string | User-supplied target; may contain identifiers | No global clear-all action verified |
| 52 | API Debugger | `api-debugger:headers` | Header key/value array | Potential credentials / personal or private request metadata | Raw header values persist in plaintext; no global clear-all action verified |
| 53 | API Debugger | `api-debugger:body` | Request body string | User content; may contain private data | No global clear-all action verified |
| 54 | API Debugger | `api-debugger:env` | Environment map with active environment and key/value variables | May contain credentials/secrets | Raw values persist in plaintext; masking is not encryption; no global clear-all action verified |
| 55 | API Debugger | `api-debugger:history` | Request history array (max 50 entries) | Request URLs, headers/body snapshots and result metadata | Clear-history action exists; verify it removes persisted key |
| 56 | API Debugger | `api-debugger:saved` | Saved request/collection array (max 100 entries) | Request URLs, headers, bodies, assertions and optional scripts | Individual saved items can be removed; no global clear-all action verified |
| 57 | API Debugger | `api-debugger:assertions` | Assertion definitions array | May contain target paths and expected values | Clear-assertions action exists; verify persisted key deletion |
| 58 | API Debugger | `api-debugger:collection-scripts` | Pre-request/test script object | User-authored executable script text | No global clear-all action verified |

## Shared application, API Studio and consent paths — outside the 58-key count

These paths must be included in the complete privacy/data-flow inventory, but are not added to the 58 tool-key total above:

- Shared UI/application state: `locale`, `api-studio:theme`, `menu-tool-option:collapsed-categories`, `isMenuCollapsed`, `digdevbox:guide-seen`, `favoriteToolsName`, `recentToolsName`, and the VueUse `useDark` preference. Exact owner modules and all key write/delete paths still need to be recorded in the implementation inventory.
- API Studio state: `api-studio:tree`, `api-studio:selected-environment`, `api-studio:request-history`, `api-studio:collection-run-history`. API Studio also reads shared API Debugger environment/saved/script keys during compatibility/migration; count shared keys once, not twice.
- One-time API-to-Workspace handoff: `digdevbox:ws-handoff`. API Debugger writes it; JSON Workspace reads it and removes it after consumption. It is transient-by-contract, not a general retention guarantee.
- Analytics consent: `public/analytics-consent.js` has a separate consent/cookie persistence path. It is analytics consent, not advertising consent and not proof of a Google-certified IAB TCF CMP.

## Network, URL, export and retention boundaries

1. Browser-local persistence is distinct from network transmission. Do not state that every stored value is uploaded to DigDevBox.
2. HTTP Status Checker and WHOIS are network-backed tasks. The persisted URL/domain target alone is not evidence of a request; separately verify the explicit lookup action and upstream destination.
3. API Debugger request URLs, headers and bodies cross the first-party relay only on explicit Send/Run paths. Passive editing/storage must not trigger Relay. Keep this separate from localStorage retention.
4. JSON Workspace share links include current input and step settings in a reversible Base64URL URL fragment. Exported state files include current input and step settings. Anyone receiving the link/file may read the included data; this is not encryption.
5. API Debugger saved-request export sanitizes request data; Collection export strips auth headers by the inspected source notice. Verify every export format and import path separately; do not infer all exports are equally redacted.
6. The generic `useStorage` calls have no explicit expiry in their call sites. Treat retention as “until overwritten, cleared by the tool/browser, or browser site data is removed” unless a specific cap/cleanup is verified. Percentage batch history (8), API Debugger history (50) and saved requests (100) are bounded counts, not time-based expiry.

## Required integrated acceptance work (not yet implemented)

- Build a source-linked inventory that covers every browser storage API and wrapper, including keys, serialized data shape, owning module, writes, reads, deletes, migration, caps/retention and clear/reset affordances.
- Add one understandable per-tool clear/reset path where persisted user content or credentials can remain. For API Debugger, provide an explicit clear-all that separately confirms the scope (request editor, environments, history, saved requests, assertions and scripts) and makes the result clear without accidentally sending requests.
- Keep result clearing distinct from deleting persisted input/target data. Verify behavior after reload, including storage-blocked/quota-failure behavior.
- Make API Debugger plaintext credential/environment retention warning adjacent to the affected fields; do not call masking encryption.
- Reconcile URL query parameters, fragments, exported files, imports and one-time handoffs. Ensure clear/reset also removes sensitive URL fragments or handoff state where appropriate without breaking intentional sharing.
- Preserve the explicit Send/Run boundary. Passive edit, reset, import preview and export preview must not invoke the API relay.
- Add source-driven regression tests that detect newly introduced or renamed storage keys and require each to have a declared data class, retention rule, user disclosure and clear/reset test.
- Only after #730's release gate and formal S1–S12 / S1′ clearance, update the English and Chinese privacy policy and point-of-use copy as one coordinated change.
- Keep analytics consent separate from advertising/CMP consent. No CMP or AdSense account changes are part of this source batch.

## Evidence limitations and next action

- The matrix is source-derived from application baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`, not from browser profile inspection or production request capture.
- Several “clear” controls currently clear only result state or an individual list; they must not be counted as persisted-key deletion until a reload/storage assertion proves it.
- This matrix intentionally records “not verified” rather than inventing delete paths or retention periods.
- Next action: review this matrix against the current Main source before implementation planning; then keep the integrated code + UX + regression + EN/ZH policy batch behind the existing #730 and formal copy-clearance gates.
