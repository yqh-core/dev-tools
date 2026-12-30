# DigDevBox Main SEO continuation — 2026-12-30 11:28 +08

## Scope and source identities
- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Parent documentation Main HEAD: `a5213c60e47f4e5d806a5f3e129c4a8b73c52106` (PR #885 merge; exact merge-SHA CI #52670466996 and Verify #52670466990 SUCCESS).
- Application-source baseline reviewed: `63719cfc0c1caad17798a47f0c0edf954ee92c13`. This checkpoint is documentation-only and is not an application deployment or Production acceptance.
- Preserve 121 existing routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, English-first single-URL architecture, 30% guide novelty safeguard, existing route/keyword/cluster architecture and S1–S12 / S1′ public-copy freeze.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data accessed.

## New exact persistence findings — Issue #787
A bounded direct source review was added to [Issue #787 comment #8208682935](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8208682935):
- JSON Formatter persists `json-prettify:raw-json`, `json-prettify:indent-size`, and `json-prettify:sort-keys` through `useStorage`; raw user JSON is retained in browser localStorage.
- JSON Workspace persists `json-workspace:pipeline-v1`; its Reset handler replaces the value with `defaultPipeline()` rather than removing the localStorage key.
- API Debugger defines `HANDOFF_KEY = 'digdevbox:ws-handoff'`; its explicit large-response handoff stores the response body in same-origin localStorage, and JSON Workspace removes the key when consuming it once. This is a distinct same-origin handoff, not evidence of third-party transfer.
- WHOIS persists the submitted domain under `whois-lookup:domain`. The dedicated result Clear button calls `useToolFetch.clear()`, which resets request state only and does not clear the persisted domain; the input's own clearable control is separate.
- These are source facts at the recorded application-source baseline. Do not infer provider-side retention or claim the whole-repository inventory is complete.

## Release, privacy and commercialization gates
- Production Crawl last recorded PASS: 260/260 in-scope URLs HTTP 200; homepage visual #627 CLOSED 8/8; deployment-transition marker parity #730 OPEN / fail-closed.
- #730's only qualifying next diagnostic remains paired before/during/after probes at the next naturally occurring Main application deployment from Windows system-proxy and WSL2-direct paths, with deployment-specific Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.
- Privacy/data-flow #787 remains OPEN. Remaining acceptance: full key/call-site inventory; owner-side collector, Cloudflare and Plausible production configuration plus retention/deletion evidence; point-of-use disclosures; clear/reset UX; EN/ZH privacy-policy reconciliation; source-linked regression coverage. Keep unknown provider/platform retention explicitly UNKNOWN.
- Do not change protected public privacy copy or measurement behavior piecemeal. Complete the source + UX + EN/ZH policy + regression batch only after #730 and formal S1–S12 / S1′ review.
- AdSense #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified-CMP evidence.
- All user-facing tools remain free/local-first. Affiliate candidate terms were rechecked on 2026-12-30; DigitalOcean and Zoho Catalyst remain research candidates only. Existing email templates are READY-TO-ADAPT / NOT SENT. No application, account, tracking link, CTA, form or outreach is authorized yet.
- Affiliate referrals and lead sales remain separate models. Never sell or transfer tool inputs, pasted code/JSON, tokens, credentials, files, API payloads, browser storage or saved workspaces. Any future lead must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields, revocable, and subject to retention/deletion and downstream-sharing controls.

## WSL identity and execution boundary
- The linked owner repository inventory and repository-name search still do not identify the separately described open-source WSL environment. The in-repo Main WSL2 Ubuntu 24.04 runbook is not that separate repository; DigImg's runner remains DigImg-scoped.
- GitHub connector access can inspect and update GitHub but cannot execute the owner's local WSL shell. No local command, build, test, benchmark, browser acceptance or deployment is claimed.
- Do not create or reroute self-hosted runners, reuse DigImg infrastructure, weaken TLS or place PATs in shell history. Inspect and integrate the new environment only after its exact GitHub URL/name is identified.

## Next execution order
1. Continue the #787 source inventory using exact keys/call sites and source-linked regression expectations; keep unverified platform/provider retention marked UNKNOWN.
2. Keep #730 fail-closed until the next natural Main application deployment supplies qualifying transition evidence.
3. Do not start new product-code, public-copy, route, canonical, robots, sitemap, ads, CMP, consent or partner changes while their documented gates remain open.
4. After Main release, privacy/trust and content-quality closeout, proceed to sister-site SEO one site at a time using the same six-video / Google-first evidence method.

## Evidence boundary
Documentation and issue-record work only. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, ads, consent, billing, runner, partner account or partner data-transfer setting changed. No local WSL execution or owner/provider account evidence is claimed.
