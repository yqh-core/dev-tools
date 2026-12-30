# DigDevBox Main privacy/source continuation — 2026-12-30 11:45 +08

## Exact baseline and scope
- Read-only source review at application baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Scope: DigDevBox Main only; no sister-site changes.
- Detailed issue evidence: [Issue #787 comment 8208891522](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8208891522).

## Source-confirmed findings
- Shared `src/ui/c-input-text/c-input-text.vue` uses `value = ''` for the clear affordance; it does not explicitly remove a localStorage key. A cleared field is not proof that persisted storage was deleted.
- API Debugger persists method, URL, headers, body, environment, history, saved requests, assertions and collection scripts under `api-debugger:*`. Some fields may contain credentials or sensitive payloads. Existing Clear controls are scoped to assertions/history/data-file state; no single all-persistence deletion action was found in the reviewed route component. Its footer describes transient relay and browser-held credentials but does not explain the broader local persistence.
- JSON Workspace Reset assigns `defaultPipeline()` to the persisted pipeline state; it does not explicitly remove the key. Its one-time API Debugger handoff is explicitly removed after consumption. The visible notice says the workflow is stored in browser localStorage and is not cloud-synced or encrypted.
- WHOIS's `whois-lookup:domain` uses shared `clearable`; the separate result Clear calls `useToolFetch.clear()`, which is request-state clearing, not persisted-domain deletion.
- Blob identities and exact paths are recorded in Issue #787 comment 8208891522. Findings are source-level only; no browser runtime or owner-side provider-retention test was performed.

## UX/privacy interpretation
Treat field clear, reset-to-default, result-state clear and storage-key deletion as distinct operations. Do not claim that Clear/Reset removes persisted data unless the key is actually removed and regression-tested. API Debugger is the highest-priority disclosure/clear UX candidate because request headers, body and environment may contain credentials or sensitive payloads.

## Release and copy boundary
- Issue #730 remains OPEN / fail-closed; no product-code batch or Production mutation is authorized by this read-only review.
- Issue #787 remains OPEN. A future implementation must be one coordinated source + point-of-use disclosure + EN/ZH policy + clear/reset UX + regression batch, after release acceptance and formal S1–S12 / S1′ review.
- No application source, public copy, policy, route, canonical, robots, sitemap, analytics, consent, ads, Cloudflare, DNS, billing, runner or partner setting changed.
- No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue data accessed.

## Next action
Continue the remaining bounded exact-key and shared-component review in #787 without repeating the full 121-route scan. Keep all unknown provider/platform retention claims UNKNOWN.