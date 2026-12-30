# DigDevBox Main SEO continuation — Cloudflare retention evidence boundary
**Date:** 2026-12-30 20:02 +08  
**Scope:** Main only; privacy/trust evidence supporting #787.  
**Application baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`.

## New official provider-documentation review

This is a documentation review, not an inspection of the owner's Cloudflare account or a claim about current project settings.

1. **Cloudflare Pages Functions logs:** the official Pages Functions debugging documentation says Functions logs are real-time streams and are not stored persistently. They can expose request metadata (URL, method, headers, response status) and any custom `console.log` output while the stream is active. This does not prove that a separately invoked Worker, third-party service, or custom collector has the same behavior.
2. **Cloudflare Workers Logs:** the current Workers Logs documentation describes a separate persistent observability product, with a maximum retention period of seven days. Invocation logs can include request URL/query, method, headers, selected Cloudflare metadata and response status; request/response bodies are not included in invocation logs. Sensitive-value redaction is heuristic, and unmatched query values / client IP metadata may remain. The docs state new Workers have observability enabled by default; actual DigDevBox Worker configuration and log destinations remain unverified.
3. **Cloudflare HTTP request Logpull:** the Logpull retention documentation says retention is off by default and can be enabled/disabled with a zone-scoped setting. Its FAQ describes log availability of at least three and up to seven days. This dataset and setting are distinct from Workers Logs and Pages Functions live tailing.
4. **Do not conflate datasets:** account Audit Logs retention, HTTP request Logpull retention, Workers invocation logs, Pages Functions live tailing, custom application logs, and third-party collector retention are separate evidence surfaces. A public product document cannot establish which features are enabled on this account or whether any custom payload is logged.

## DigDevBox implications

- Keep owner-side Cloudflare configuration and provider/collector retention **UNKNOWN** until the exact Main Pages project, any bound Workers, observability settings, Logpush/Logpull destinations, custom logging statements and retention controls are inspected by an authorized account owner.
- Do not upgrade the current privacy claim from source inspection to a provider-retention guarantee. In particular, absence of request bodies in one Cloudflare invocation-log schema is not proof that no custom code or downstream system records bodies.
- The existing privacy remediation remains one coordinated source + UX + EN/ZH policy + regression batch after #730 closes and formal S1–S12 / S1′ clearance. Do not change protected public copy piecemeal.
- Add an explicit regression/design distinction between browser-local persistence, first-party query/relay processing, transient Pages Functions log streaming, persistent Workers observability, Logpull retention and external collectors.
- Keep all tools free/local-first. Never use tool inputs, code/JSON, credentials, files, API payloads or browser workspaces as affiliate/lead data. Partner outreach remains NOT SENT.

## Official sources checked 2026-12-30

- Cloudflare Pages Functions — Debugging and logging: https://developers.cloudflare.com/pages/functions/debugging-and-logging/
- Cloudflare Workers Logs: https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- Cloudflare Logpull retention controls: https://developers.cloudflare.com/logs/logpull/enabling-log-retention/
- Cloudflare Logpull FAQ: https://developers.cloudflare.com/logs/faq/logpull-api/

## Evidence status and next step

**VERIFIED:** the provider's published product-level distinctions and documented defaults/limits above.  
**UNKNOWN:** the account's current settings, the exact logging products enabled for each DigDevBox component, any configured export destination, custom log content, and provider-side deletion execution.  
**NOT DONE:** no Cloudflare dashboard/API access, config mutation, local WSL execution, live request test, public policy edit, production change, analytics/traffic inspection or partner outreach.

Next bounded action: obtain owner-side read-only evidence for the Main Pages project and any related Worker/collector configuration; record each product, enabled flag, destination, fields, retention and deletion route separately. If unavailable, keep UNKNOWN rather than infer from documentation.
