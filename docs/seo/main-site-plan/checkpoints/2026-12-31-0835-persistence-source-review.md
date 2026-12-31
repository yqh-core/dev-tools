# DigDevBox Main continuation — persistence source review — 2026-12-31 08:35 +08

## Scope and boundaries

- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains queued until Main release, privacy and copy gates close.
- Planning source of truth: Issue #64; current execution plan: `docs/seo/main-site-plan/BATCH-PLAN.md`.
- Preserve 121 canonical routes / 26 task clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, all-free/local-first and S1–S12 / S1′ copy freeze.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed. No local WSL shell execution claimed. No app/public-copy/Production, analytics, CMP, AdSense, Cloudflare, DNS, billing or partner settings changed.

## Current GitHub state reconciled

- Documentation Main HEAD at this 08:35 +08 checkpoint: `2d12156e6963f5cf1608b3c63694044bbc0e99ad` (PR #970 merged at 08:34 +08); application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Keep documentation, application and live Production identities distinct.
- PR #970 exact-head CI #52868587357 and Verify #52868587343 passed; Main E2E completed successfully and the exact-head `coderkit` Preview deployed successfully. These validate the documentation/source-inventory batch and its prescribed checks, not application-source or Production acceptance.
- #622 and #627 CLOSED; #730 OPEN/fail-closed for deployment-transition marker parity; #787 OPEN for integrated persistence/privacy remediation; #196 BLOCKED/UNKNOWN pending owner-side AdSense Sites, Policy Center and certified-CMP evidence; #64 remains source of truth.
- Production Crawl last recorded 260/260 in-scope HTTP 200. Homepage visual acceptance passed 8/8. Neither closes #730's independent deployment-transition marker-parity gate.
- WSL is owner-local WSL2 Ubuntu 24.04, not a separate repository in the connected inventory. This GitHub connector cannot execute that local shell. Do not claim local commands/tests or substitute another project's runner. Avoid blocked hosted Actions retries.

## Targeted source-to-policy review

Current Main source was read for API Debugger, its storage model, JSON Workspace, JSON Formatter and both privacy-policy languages.

1. **API Debugger is the highest-risk persistence group.** `src/tools/api-debugger/api-debugger.vue` binds request method, URL, headers, body, environment, history, saved requests, assertions and collection scripts to browser `useStorage` keys. `src/tools/api-debugger/store.ts` explicitly documents that raw credential headers persist in plaintext localStorage and are not protected against XSS or browser-profile disclosure. Secret masking is presentation only, not encryption. Existing per-item/history/assertion actions are not a complete clear-all contract; runtime acceptance must test actual persisted-key deletion after every action.
2. **JSON Workspace reset replaces state, not necessarily the key.** `src/tools/json-workspace/json-workspace.vue` stores pipeline nodes and pinned inputs under `json-workspace:pipeline-v1`; `resetAll()` replaces the value with `defaultPipeline()`. Verify old input is no longer recoverable through UI and persisted state. URL-fragment share and state-file exports are separate user-initiated data paths and require explicit disclosure.
3. **JSON Formatter persists raw JSON without an obvious module-level clear/reset control.** `src/tools/json-viewer/json-viewer.vue` binds raw JSON, indentation and sort preference to three localStorage keys. Add a clear action only in the future gated batch; verify it is keyboard accessible and that persisted content is actually cleared/replaced after reload.
4. **The bilingual policy is materially stale.** Current `src/content/legal/privacy.en.md` and `privacy.zh.md` still say tool inputs are not stored and only one UI preference is stored, while the source inventory identifies 58 tool keys across 31 modules plus shared/API Studio/consent paths. Do not edit protected S1–S12 / S1′ public copy piecemeal; one integrated bilingual update requires formal copy clearance.
5. **The 58-key matrix is a discovery inventory, not yet a deletion/retention acceptance matrix.** It still contains unknowns for TTL/retention, per-key deletion semantics, and which visible clear/reset controls really remove persisted values. Keep browser-local persistence distinct from transient relay, user-initiated export/share and analytics/advertising consent.

The source findings were recorded on [Issue #787 comment](https://github.com/yqh-core/dev-tools/issues/787#issuecomment-8239506591).

## Remediation order after #730 and formal copy clearance

1. API Debugger: prominent plaintext-local-storage warning near credentials/environment/history; deliberate clear-all with confirmation covering all persisted API Debugger keys and dependent in-memory state; preserve safe export redaction; reload-based deletion tests.
2. JSON Formatter and JSON Workspace: point-of-use persistence explanation, explicit clear/reset semantics, keyboard-accessible actions and reload-based persistence tests.
3. Remaining tool keys: classify each as input/config/history/preference, establish retention and deletion semantics, and add source-inventory drift tests.
4. Update EN/ZH privacy policy once in the same reviewed batch, distinguishing browser-local persistence, transient relay, user-initiated export/share, analytics consent and advertising consent.
5. Only after these release/privacy/copy gates, select one bounded existing-route product-quality improvement from verified task failure and competitor pain. Sister-site SEO follows Main closeout.

## Google Search Central recheck — 2026-12-31

Fresh official documentation updates confirm:
- Dec 17 JavaScript canonical guidance: initial and rendered canonical should agree; if the final canonical cannot be known initially, omit it from initial HTML rather than publish a conflicting value.
- Dec 15 JavaScript noindex clarification: do not rely on JavaScript to remove a noindex directive when a page may need indexing.
- Dec 9 smaller core updates clarification: improvements can be reflected without waiting for a named major core update.
- Dec 7 sitemap guidance: W3C Datetime timezone semantics for `lastmod`; do not fabricate timestamps or churn them to imply freshness.
- Helpful content and spam guidance continue to prioritize people-first usefulness and prohibit scaled low-value pages, thin affiliate pages and unqualified paid ranking links. This supports improving existing task pages rather than route proliferation or generic affiliate content.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies

## Commercialization boundary

All tools remain free. SEO is the acquisition strategy; AdSense, affiliate referrals and qualified-lead partnerships are distinct revenue paths. Partner templates remain NOT SENT. No partner application or outreach before #730/#787 and formal copy gates close, and no partner terms/eligibility may be assumed.

Never use tool inputs, credentials, files, API payloads, browser storage or saved workspaces as leads. Any future lead flow must be separate, optional, user-initiated, name the recipient and purpose, collect only disclosed minimum fields, support revocation/deletion and state downstream retention/use. Paid or commission links must be clearly disclosed and qualified with `rel="sponsored"` (or acceptable `nofollow`).

## Review outcome

This checkpoint is source/documentation review only, not browser-runtime or Production verification. No product code, public copy, routes, indexability, deployment, analytics, consent/CMP, ads, partner integration or user-data transfer changed.
