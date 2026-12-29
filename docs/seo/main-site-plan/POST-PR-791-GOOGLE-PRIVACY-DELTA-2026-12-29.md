# DigDevBox Main — post-PR #791 SEO, Google guidance and privacy delta

**Date:** 2026-12-29 (Asia/Shanghai)  
**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / `https://www.digdevbox.com/`  
**Purpose:** Record source-confirmed changes discovered after the PR #791 documentation checkpoint. This is a documentation/research update, not application or Production acceptance.

## 1. Current release and execution boundaries

- Production Crawl remains PASS per Issue #730: 260/260 in-scope URLs returned HTTP 200, with zero 404, redirect hops or crawler transport errors; 26 out-of-scope URLs were skipped.
- Homepage Production visual acceptance remains CLOSED: 8/8 at the recorded mobile/desktop viewports.
- Independent Googlebot/browser build-marker parity across a natural deployment transition remains OPEN / fail-closed in Issue #730. The historical mismatch was transient and has not been reproduced or explained across a deployment transition.
- The owner-supplied 64/64 steady-state Windows/WSL2 sample is bounded steady-state evidence only. It does not establish deployment-transition parity. The next valid diagnostic remains paired before/during/after probes at the next naturally occurring Main application deployment, from Windows system-proxy and WSL2-direct paths, with Preview reported separately. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.
- WSL2 is owner-local Ubuntu 24.04. The GitHub connector cannot execute that local shell. Use `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` for detached exact-SHA local validation. A local pass is not a GitHub check or Production acceptance. Do not reuse the DigImg-scoped runner.
- Do not start P0-F/P1 product-code batches or sister-site SEO before Issue #730 closes on qualifying evidence. Preserve S1–S12 / S1′, the six-video methodology, SEO Growth Engineering Skill v1.0, existing route/keyword/cluster architecture, frozen public copy and the no-thin-page rule.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed for this update.

## 2. Issue #787 — privacy inventory delta requiring explicit treatment

The latest read-only source review in Issue #787 expanded the initial JSON Formatter / JSON Workspace finding. The reviewed scope covered all 134 Main tool Vue components, 20 shared store/module/composable/plugin TypeScript files, both privacy policy files, and the in-repo API Studio page.

### Confirmed browser-local persistence categories

- Tool-entered content and workflow state persist in localStorage across multiple Main tools, including JSON Formatter, JSON Workspace, API Debugger, CSV-to-JSON, HTML WYSIWYG Editor, YAML Viewer, Regex Tester, text conversion, IP/network utilities and calculation history.
- API Debugger persists method, URL, headers, body, environment values, history, saved requests, assertions and collection scripts. The source explicitly warns that raw credentials may remain in plaintext localStorage. Its Send/Run action is user-initiated through the relay; do not conflate browser persistence with automatic server upload.
- JSON Workspace persists workflow nodes and pinned input overrides. Its UI already discloses localStorage persistence and lack of cloud sync/encryption, and provides Reset. Share/export paths can intentionally include current inputs; URL-fragment Base64URL is reversible encoding, not encryption.
- JSON Formatter persists raw JSON and formatting preferences, but the inspected component did not expose a dedicated clear/reset action or equally clear point-of-use persistence disclosure.
- Other configuration/preferences persist across tools, alongside site favorites, recent tools, menu state and the analytics-consent choice.
- API Studio is a separate page/origin boundary within the repository. It persists collection trees, request history, collection-run history, selected environment and shared API Debugger environment; its UI already warns that credentials are unencrypted at rest. Keep the host/origin distinction explicit in the inventory.

### Newly confirmed consent disclosure delta

The latest Issue #787 source cross-check also found:

- `index.html` loads `/analytics-consent.js`; the script is a GA4 consent gate and loads `gtag.js` only after explicit analytics acceptance.
- On rejection, the script denies analytics and clears GA cookies. The page-view payload uses origin + pathname/title/referrer-origin; the reviewed implementation does not use tool form values as its analytics payload.
- The analytics consent choice is persisted under `digdevbox.analytics-consent.v1`.
- Therefore the current EN/ZH privacy wording that says Google Analytics is not deployed, and that only one interface preference is stored, is incomplete. Do not describe this as always-on analytics. The accurate distinction is optional GA4 after explicit opt-in, subject to formal EN/ZH policy review.
- This source review does not authorize enabling analytics, changing consent settings, or reading analytics data. No GA4 or traffic reports were accessed.

### Required privacy closeout

Before any public policy wording or partner outreach:

1. Complete the source-backed key-by-key inventory: exact key, data category, persistence mechanism, origin, retention, clear/reset path, encryption status, export/share behavior and whether/when data leaves the browser.
2. Separate browser-local persistence, transient user-initiated relay, external provider requests, target-server transmission and server-side logging/storage. Do not infer server-side storage from localStorage, or infer privacy from the absence of cloud sync.
3. Add a clear, usable local-data reset path and point-of-use disclosure for API Debugger and JSON Formatter; preserve and verify JSON Workspace's existing disclosure/reset behavior.
4. Reconcile EN/ZH policy language only after the required formal S1–S12 / S1′ review. Add source-backed regression tests so new persistence keys or relay paths cannot silently invalidate disclosures.
5. Keep all tools free/local-first. Never sell, forward or disclose tool inputs, uploaded files, credentials, API payloads or saved workspaces to advertisers or lead partners.

Issue #787 remains an investigation/preparation item. No application source, public policy text, analytics, consent, advertising, tracking, partner integration or data-transfer behavior was changed here.

## 3. Google Search Central guidance checkpoint (2026-12-29)

### December documentation changes to preserve in existing technical QA

Google's December 7 documentation update ported still-relevant guidance into current docs:

- Redirects to URLs blocked by robots.txt are covered in crawl-error troubleshooting. A robots.txt block prevents fetching; it should not be used as a substitute for a redirect/indexing policy.
- Sitemap `<lastmod>` values should use W3C Datetime format with a time zone when a time is included; Google uses the value only when it is consistently and verifiably accurate and it reflects a significant page update.
- Avoid curly quotes in manually authored XML sitemaps.
- Multilingual guidance clarifies accented-character matching.

These are validation details for the existing sitemap/robots/redirect/i18n architecture, not authorization for broad route or sitemap changes. Apply only where source-level checks show an actual defect.

### December 2 AI Search documentation consolidation

Google consolidated its AI features documentation into the AI optimization guide. The practical implications for DigDevBox are:

- AI Overviews / AI Mode visibility continues to depend on the core Search index and foundational SEO eligibility; there is no separate shortcut or required "GEO" markup system.
- Pages must be indexed and eligible to appear with a snippet to be eligible for Search generative AI features. Eligibility does not guarantee crawling, indexing or serving.
- Prioritize original, accurate, useful, task-completing content and clear structure. Avoid creating many near-duplicate pages for query variations or scaled content whose primary purpose is search manipulation.
- Maintain crawlable content, stable internal links, technical accessibility, good page experience and useful media where it genuinely helps users.
- Continue the existing DigDevBox positioning and route architecture. Do not add thin tool pages, AI-generated filler, generic "AI-powered" claims or parallel AEO/GEO systems.

### Recent Search Central Community evidence (anecdotal, not policy)

Two recent discussions are especially close to DigDevBox's page family:

- [Many similar tool pages discovered but not indexed on a new site (Dec 22, 2026)](https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-%E2%80%94-best-practices?hl=en): the Product Expert response advises reassessing templated pages that provide little unique value and points to Google's scaled-content spam policy. Treat this as a practitioner warning, not proof that any specific DigDevBox URL is excluded for that reason.
- [Blogger tool pages discovered, not indexed, never crawled despite sitemap/links (Dec 19, 2026)](https://support.google.com/webmasters/thread/481941977/blogger-tool-pages-discovered-not-indexed-never-crawled-despite-sitemap-links?hl=en): the response explains that discovery does not guarantee crawl scheduling and notes that Google may prioritize fewer utility pages after recognizing a repeated pattern. Again, this is an individual case, not a universal crawl rule.

The actionable synthesis for DigDevBox is unchanged but now better evidenced: do not increase route count or publish near-identical guides to chase indexing. Make each existing tool materially useful for its own task, with visible task-specific instructions/examples, reliable output and error recovery, actual crawlable internal links, and evidence-backed boundaries. A 200 response, sitemap entry or live URL test is not an indexing guarantee. Community answers are diagnostic examples, not universal ranking rules; do not use them to justify traffic inspection, mass URL creation or repeated indexing requests.

### Reconciled JavaScript indexing guidance (Google updates dated 2025-12-17 and 2025-12-15; reviewed 2026-12-29)

Google's Search Central update history dates the JavaScript canonicalization clarification to December 17, 2025, and the JavaScript `noindex` clarification to December 15, 2025. Rechecked on December 29, 2026, these rules should remain part of the existing pre-render and route acceptance checks:

- **Canonical consistency:** Prefer a canonical declared in the original HTML. If JavaScript also sets or changes the canonical, it must resolve to the same URL as the original HTML. If a canonical cannot be emitted in the original HTML, Google documents injecting it during rendering and leaving it out of the original HTML. Avoid duplicate or conflicting canonical elements. This is a direct extension of the existing initial-HTML/rendered-HTML parity gate, not a new canonical architecture.
- **Noindex is not a temporary rendering switch:** Google may skip rendering and JavaScript execution after encountering an initial `noindex`. If a route may need indexing, do not emit `noindex` in the original HTML expecting JavaScript to remove it later. For genuinely non-indexable error states, use a correct HTTP status where possible; the documented SPA fallback of injecting `noindex` applies to the error state, not as a blanket initial directive for indexable routes.
- **Practical Main acceptance:** for each existing indexable route, inspect raw response HTML and rendered HTML separately; confirm the intended canonical is singular and consistent, no initial `noindex` is present, and status/robots behavior matches the route's intended indexability. For intentionally excluded routes, preserve their explicit policy and verify it does not leak to indexable siblings. Do not change the frozen route/canonical/noindex policy without source evidence and the existing S1–S12 / S1′ process.

Google's December 9, 2025 documentation update also notes that smaller ranking-system updates happen continuously. This does not justify chasing unverified ranking volatility or waiting for a named core update before making a proven quality improvement.

### New Search Central Community examples (anecdotal only)

Two late-December discussions reinforce the need to separate technical eligibility from indexing decisions:

- [Only homepage indexed; most pages discovered but currently not indexed (Dec 27, 2026)](https://support.google.com/webmasters/thread/482788433/only-homepage-indexed-most-pages-discovered-currently-not-indexed?hl=en): a Product Expert response recommends auditing old/new URL consistency, sitemap and internal-link references, low-value archive/parameter URLs, and whether content is genuinely original. This is a WordPress case and is not evidence about DigDevBox or a universal indexing rule.
- [Previously visible pages now crawled but not indexed (Dec 28, 2026)](https://support.google.com/webmasters/thread/482974269/why-did-previously-visible-cast-and-drama-pages-become-%E2%80%9Ccrawled-%E2%80%93-currently-not-indexed%E2%80%9D): the poster reports successful fetches, self-canonicals and sitemap processing errors for a subset of pages. The thread is unresolved evidence from another site; it does not establish a Google bug or a cause for DigDevBox.

These reports do not change our decision: keep the existing canonical and sitemap architecture, validate the exact page HTML and rendered output, and improve the page's own task value where evidence shows a content gap. Do not bulk-request indexing, bulk-edit noindex/canonical directives, or treat one community diagnosis as a ranking rule.

## 4. Immediate execution order

1. Keep Issue #730 fail-closed and wait for the next naturally occurring Main application deployment to collect the qualifying transition evidence using the existing WSL2 runbook.
2. In parallel, keep Issue #787's privacy inventory and formal-review preparation separate from release acceptance; do not edit public policy or initiate partner outreach early.
3. After #730 closes and the required privacy review is complete, take one existing-route task gap and deliver one complete batch: correct product behavior, genuinely useful task guidance, crawlable contextual links, mobile/keyboard accessibility, accurate privacy disclosure, regression tests and exact-SHA validation.
4. Keep affiliate/lead outreach templates preparation-only until the privacy acceptance gate is met. Any future lead referral must be separate, optional, user-initiated, minimal, explicitly disclose recipient/purpose/fields and be revocable. No tool data is eligible for sale or transfer.
5. Keep AdSense #196 BLOCKED / UNKNOWN until owner-side Sites, Policy Center and certified CMP/privacy evidence is reviewed. Do not submit or change ad implementation as a workaround.

## 5. Primary sources

- Google Search documentation updates: https://developers.google.com/search/updates
- Google AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Sitemap guidance, including W3C Datetime and significant-change semantics: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- JavaScript SEO basics (including December 15 canonical/noindex clarifications): https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Fix Search-related JavaScript problems: https://developers.google.com/search/docs/crawling-indexing/javascript/fix-search-javascript
- Search Central Community: https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-%E2%80%94-best-practices?hl=en; https://support.google.com/webmasters/thread/481941977/blogger-tool-pages-discovered-not-indexed-never-crawled-despite-sitemap-links?hl=en; https://support.google.com/webmasters/thread/482788433/only-homepage-indexed-most-pages-discovered-currently-not-indexed?hl=en; https://support.google.com/webmasters/thread/482974269/why-did-previously-visible-cast-and-drama-pages-become-%E2%80%9Ccrawled-%E2%80%93-currently-not-indexed%E2%80%9D?hl=en
- Internal source of truth: Issues #730 and #787; `docs/seo/README.md`, `docs/seo/main-site-plan/BATCH-PLAN.md`, `docs/seo/main-site-plan/MASTER-PLAN.md`, and `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`.

---
**Evidence boundary:** This is a documentation/research delta based on GitHub source and public Google documentation/community material. It is not a new crawl, WSL execution, GitHub CI run, Production test, legal review, policy publication, analytics review, or partner contact.
