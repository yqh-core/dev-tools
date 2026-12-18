> **Follow-up 2026-12-14 (relay abuse metadata):** the API Debugger Pages Function also reads cf-connecting-ip for per-IP abuse controls. Default local mode stores raw IP keys and recent request timestamps in an isolate Map; optional shared mode uses an HMAC-derived Durable Object identity and timestamp / short concurrency-lease state. The effective Production mode, binding/secret and edge log-retention settings are UNKNOWN. This metadata is distinct from API request/response-body storage. Full source boundary: [tool data-flow inventory](./tool-data-flow-inventory-2026-12-14.md), sections 5.4 and 8. Keep public copy held.

> **Follow-up 2026-12-14:** the first-pass main-site route-component inventory is now recorded in [tool-data-flow-inventory-2026-12-14.md](./tool-data-flow-inventory-2026-12-14.md). It identifies 30/121 tool routes with localStorage persistence, site-wide navigation / locale persistence, and the four request families described there. This advances the source mapping but does not close transitive dependency, Production tracker flag, Cloudflare/platform retention or third-party provider review. The previous audit's explicit "not exhaustive" boundary remains in force. Public copy remains held.

---

# Privacy, storage and request-path disclosure audit — 2026-12-13

> Status: **INITIAL SOURCE AUDIT + ROUTE-COMPONENT PASS COMPLETE / TRANSITIVE DEPENDENCY AND PLATFORM RETENTION REVIEW PENDING / PUBLIC COPY RELEASE HELD**. Findings below are source-backed repository observations, not a legal opinion, a live network capture, a full exhaustive inventory of every tool's runtime request behavior, or permission to change protected public copy.

## Executive result

The EN/ZH About page and site-level FAQ overstate the site's local-only / no-storage boundary and misdescribe the exception paths. A later product architecture introduced browser-local persistence and explicit server/relay request paths, but the top-level About wording was not reconciled. Separately, Privacy Policy's single-preference and "Google Analytics not deployed" statements are stale against the current Main source (covered by the prior [AdSense public-disclosure audit](adsense-public-disclosure-audit-2026-12-13.md)).

The work is **documentation-only**. Preserve S1′ and all protected page-copy locks. Do not patch About, FAQ, Privacy Policy, legal metadata, page descriptions or public routes until an explicit copy-clearance record authorizes the coordinated EN/ZH change.

## Verified material discrepancies

### 1. About page promises "never stored", but multiple existing tools deliberately persist user work in browser localStorage

Current EN and ZH About copy says:
- "Everything runs in your browser" and typed text/files/keys/passwords are "never uploaded or stored".
- "Every tool does its work in your browser" and the entered text/files/keys/passwords are "not uploaded and not stored".
- It says "We collect nothing about you" / "不收集你的信息".

Source: `locales/en.yml` blob `6913fbebbd94d0400c65af515bba82eff1facddf`, About section lines 163–183; `locales/zh.yml` blob `d6ce2915efcca77bacd925a41e09bba09f3e2097`, same section.

Direct counterexamples in Main source:

| Existing route / feature | Persisted value | Source evidence |
|---|---|---|
| JSON Workspace | The full pipeline node array, including step inputs and parameters, is persisted as `json-workspace:pipeline-v1` using VueUse `useStorage`. The page itself visibly says workflow steps and inputs are saved in this browser's localStorage, and are not cloud-synced or encrypted. | `src/tools/json-workspace/json-workspace.vue` blob `8d0379a12735b65222cd9031c4e69e1be820d563`, lines 14–16 and 303–306. |
| JSON Formatter (`/json-prettify`) | Raw JSON input, indentation size (default 3) and sort-key preference (default on) persist under the `json-prettify:*` keys via VueUse `useStorage`. This is browser-local persistence, not a server upload; it remains in localStorage until cleared / replaced and is not encrypted by the application. | `src/tools/json-viewer/json-viewer.vue` on Main: [lines 13–16](https://github.com/yqh-core/dev-tools/blob/main/src/tools/json-viewer/json-viewer.vue#L13-L16). The broader [tool-data-flow inventory](./tool-data-flow-inventory-2026-12-14.md), section 3, already classifies JSON Viewer as persisting raw JSON and formatting / sorting options. |
| HTTP Status Checker | The entered URL is bound to `useStorage('http-status-checker:url', '')`. | `src/tools/http-status-checker/http-status-checker.vue` blob `ca207c5a2b1d5509257dc2566030248fbc87fd79`, lines 26–27. |
| WHOIS Lookup | The entered domain is bound to `useStorage('whois-lookup:domain', '')`. | `src/tools/whois-lookup/whois-lookup.vue` blob `caf67522a63f1bf9913bf9138175ea058e9e0803` (see `domain` state and `/api/whois` resolver). |
| API Debugger | Current method, URL, headers, body, environment store, request history, saved requests, assertions and collection scripts use persistent browser `useStorage` state. | `src/tools/api-debugger/api-debugger.vue` blob `d142eb132f99d44fe1e70cd57069e2a0d86ce0ad`, lines 23–30 and 148–162. |

**Focused JSON Formatter confirmation — 2026-12-18:** The current English Privacy Policy says the site stores one interface preference (whether the tool guide is expanded), while the JSON Formatter source also persists raw JSON and formatting settings in browser localStorage. This is another source-backed example of the already-recorded policy mismatch; it does not establish an upload to DigDevBox servers.

The correct distinction is not "stored vs not stored" as a single binary:
- Browser-local persistence is still storage, even though it is not cloud sync and is not a copy on DigDevBox servers.
- The JSON Workspace explicitly warns this localStorage is not encrypted.
- API Debugger source describes its localStorage as plaintext and warns it does not protect against XSS or browser-profile exposure (`src/tools/api-debugger/store.ts`, blob `747e85b982c0dc7f3aee5e14d29e6828c91a3613`).
- Some tools persist only a convenience input; others intentionally retain workflow inputs/history. The public copy must avoid implying all local tools have identical persistence behavior.

### 2. "We collect nothing about you" conflicts with the deployed optional analytics path

The Main analytics script stores the user's choice under `digdevbox.analytics-consent.v1`; after explicit acceptance it loads GA4 and, after the GA script loads, emits path-only page views. Rejection prevents that load; the script supports revocation and GA-cookie cleanup.

Sources: `public/analytics-consent.js` blob `655c9aaff10a05287713982db4480736cc6f4b4a`; `src/analytics-consent.test.ts` blob `ac40f58e9de08fab7217161c0732845fce70898e` (tests inspected, not executed).

This proves the consent-gated code path exists; it does not prove how many visitors opted in or whether any particular browser currently has an analytics cookie. The copy should distinguish "no account/profile requirement" from "no data is ever processed". Do not say the analytics prompt is advertising consent.

### 3. About's "three exceptions" and its third-party wording conflate three different request paths

The About page labels WHOIS, HTTP Status and Today in History as exceptions, then says all three send "the value you typed" to a third-party service. The actual Main source shows different paths:

| Feature | Browser → first-party | Server-side / destination behavior | Disclosure implication |
|---|---|---|---|
| WHOIS Lookup | Sends the normalized entered domain to `/api/whois?domain=…`. | The Pages Function queries `https://rdap.org/domain/…` and can consult IANA's RDAP bootstrap file / authoritative RDAP base. | The domain leaves the browser, reaches DigDevBox's first-party function, and is then queried against public RDAP infrastructure. It is not accurate to describe it only as a direct browser-to-third-party request. |
| HTTP Status Checker | Sends the entered URL to `/api/webstatus?url=…`. | The Pages Function makes the HTTP request to the user-entered destination and returns status/redirect diagnostics. | The entered URL is processed by the first-party endpoint and the destination host receives the resulting request. |
| Today in History | The page automatically calls the first-party `/api/today` endpoint on mount; there is no user-entered value in the page. | The Pages Function uses its in-code curated dataset and returns events for the current date. | This is an automatic first-party data request, not a user-input upload and not a third-party API lookup. |

Sources:
- WHOIS page: `src/tools/whois-lookup/whois-lookup.vue`, blob `caf67522a63f1bf9913bf9138175ea058e9e0803`.
- WHOIS function: `functions/api/whois.js`, blob `4247619416c863bacd8219ce7a0ca878dd8040cb`, including RDAP / IANA fetches.
- HTTP Status page: `src/tools/http-status-checker/http-status-checker.vue`, blob `ca207c5a2b1d5509257dc2566030248fbc87fd79`.
- HTTP Status function: `functions/api/webstatus.js`, blob `7cb80d67ccfc8c692820e1172efc1b118dc31579`.
- Today in History page: `src/tools/today-in-history/today-in-history.vue`, blob `ec7a3cbf78777ed1777027e6ff20fbf50cc9fc77`.
- Today function: `functions/api/today.js`, blob `7cf79637567310bada6986ab7e93fea133202ffe`.

The Chinese and English About wording has the same core issue: it says the three typed values go to a third party, but Today has no typed value and is served from a first-party bundled dataset. The EN FAQ correctly says the browser request goes to the site's own service, but may still under-disclose that WHOIS's first-party function then fetches external RDAP data. The ZH FAQ similarly needs a precise account of the same handoff.

### 4. Site-wide FAQ still says inputs are never written to any site storage

In `src/seo/site-faqs.ts` blob `288a2cc51e1037d3dd9b357bd68ed194c85734a5`:
- ZH answer says input "does not leave the machine and is not written to any site storage", then names three network paths.
- EN answer says input "never leaves the machine and is never written to any storage we control", then names WHOIS, HTTP Status and On this day.
- The same answer says these browser requests go to the site's own service, not third parties. The WHOIS function's subsequent RDAP lookup means the full request chain is more nuanced than that sentence suggests.

This is a site-wide aggregated FAQ, so one blanket answer must not imply the same local persistence or request flow for every tool. Prefer explaining route-specific behavior with links to each tool's own disclosure rather than an over-broad universal guarantee.

## What is currently accurate / useful

- JSON Workspace has a visible, route-specific disclosure that workflow steps and inputs remain in browser localStorage, are not cloud-synced and are not encrypted.
- The current privacy policy has a separate API Debug request-relay section describing transient proxying and its safety constraints; keep that distinct from the ordinary local-only tools.
- The site FAQ is explicit that the product is free and does not require account or sign-up.
- Terms of Service states no warranty / "as is" and a single-maintainer service without an availability or response-time promise.
- The repository contains a GPL-3.0 `LICENSE`; Terms and About identify the upstream it-tools lineage and GPL-3.0. This is source-presence evidence, not a legal determination that all third-party notices or distribution obligations are complete.
- The Contact page gives issue categories, a response-information template and states no guaranteed response time. This is a useful support-boundary disclosure.

## Copy-reconciliation plan (not approved for public execution)

After formal S1′ copy clearance, prepare one coordinated EN/ZH batch across:
1. `locales/en.yml` / `locales/zh.yml` About section.
2. `src/seo/site-faqs.ts` site-level FAQ privacy answer.
3. `src/content/legal/privacy.en.md` / `privacy.zh.md` (also address the separate GA4 / localStorage mismatch in the prior audit).
4. Route-specific privacy notes only where the source behavior actually differs.

The approved draft should explicitly separate:
- **Browser-local processing** from **browser-local persistence** (localStorage is not cloud storage, but it is still storage and is not automatically encrypted).
- **Browser → DigDevBox Pages Function** from **Pages Function → external RDAP / user-selected destination**.
- **Automatic first-party dataset fetch** from a user-entered value leaving the browser.
- **Optional GA4 analytics** from **AdSense advertising consent / CMP**.
- **No-account / no-paywall** from claims such as "we collect nothing".

Do not claim the three listed routes are the exhaustive set of every network-capable tool until a separate source inventory of all tool network calls is completed. This audit did not exhaustively inspect all 121 tool directories or all third-party dependency behavior.

## Next bounded implementation after copy clearance

Add source-backed regression checks that make the public disclosure data-driven and resistant to drift:
- an exact policy assertion for the current analytics path and local-storage disclosure;
- a first-party route inventory for the known `/api/whois`, `/api/webstatus`, `/api/today` and `/api/apiproxy` flows;
- an explicit guard that Today-in-History is not described as forwarding a user-entered value;
- bilingual parity / required semantic marker coverage for About and site FAQ.
These should test the disclosure contract without freezing every sentence or weakening the existing S1′ copy-lock system.

## Unchanged scope

No About / FAQ / Privacy / Terms public copy, SEO title, H1, meta description, URL, keyword map, canonical, robots, Sitemap, locale/indexation policy, ad loader, analytics script, CMP, API endpoint, tool storage model, Production deploy, DNS or Cloudflare configuration changed. No AdSense review or account action occurred. No traffic, GA4/GSC/Bing performance, rankings, ad reports or revenue data was accessed. No tests, lint, typecheck, build, CI or live request experiment was executed in this audit.
