# Main SEO continuation — 2026-12-31 00:42 +08

## Scope and verified repository state

- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO batches remain queued until Main release and privacy gates close.
- Live `main` HEAD at inspection: `c6d6ebe286d193f5866ca1dd3e79bae270dbb19d`. Its latest commits are documentation-only Google Search Central date corrections; the application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- The latest merged SEO plan checkpoint remains PR #943 / merge `431d13b3f4184f0b93f2a171bec7723d400b8710`; the current 00:33 checkpoint and Main BATCH-PLAN were reread.
- Preserve 121 canonical routes / 26 keyword clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture and S1–S12 / S1′ public-copy freeze.
- No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data was accessed.

## Six-video method application

The six-video methodology remains the governing workflow: user task and SERP intent → keyword clusters and existing-URL mapping → page/product brief → real task completion and original evidence → on-page/internal-link QA → technical crawl/render/index eligibility → distribution and trust → iteration. It is not a license for one-keyword-one-page expansion, thin programmatic pages, generic affiliate roundups or ranking promises.

Current Main decisions remain consistent with the method:
- Protect existing canonical route and cluster architecture; do not create parallel keyword systems or new language route families.
- Improve actual tool reliability, task completion, clarity, accessibility, mobile behavior and transparent data handling before adding content or monetization UI.
- Use competitor features/reviews as user-pain evidence, not as permission to clone copy or make unverified claims.
- Every future page or feature needs a distinct user task, evidence, route mapping, internal discovery path and acceptance tests.

## Google Search Central update — checked 2026-12-31

Official changelog: https://developers.google.com/search/updates

Relevant current guidance:
- Oct 8, 2026: Google added documentation for the UGC Fresh Data Program, a specialized intake for high-volume, fresh UGC/social/forum/Q&A platforms. DigDevBox is a utility-tool site, so this creates no relevant eligibility or implementation task; do not add forum/Q&A markup or manufacture UGC.
- Dec 7, 2026: sitemap guidance was refreshed, including W3C Datetime/time-zone requirements for `lastmod`, XML sitemap correctness and multilingual accented-character matching. Existing sitemap checks should preserve truthful modification dates; do not churn `lastmod` or resubmit unchanged sitemaps.
- Dec 2, 2026: AI feature documentation was consolidated into the AI optimization guide, including AI controls, attribution/factuality and identifying Search traffic. This reinforces normal SEO and useful original content; it does not justify a separate AI-only SEO layer or query-fanout pages.
- Dec 1, 2026: Google documented new generative-AI Search Console reporting. This was noted only as a documentation change; no Search Console data was accessed, consistent with the owner's current boundary.
- Nov 27, 2026: 404 troubleshooting guidance warns against redirecting removed URLs indiscriminately to the homepage and clarifies when 404s can be ignored. Preserve intent-based 404/410/redirect decisions.
- Nov 24, 2026: Search Central added consolidated ranking-principles and update-feedback documentation. No ranking-system speculation or reactive changes are warranted without a source-confirmed site defect.
- Aug 28, 2026: Google announced an EEA-specific adjustment to site-reputation-abuse enforcement. This does not create a reason to host unrelated third-party pages; keep any commercial content genuinely first-party relevant and never publish it merely to exploit DigDevBox ranking signals.

Additional official references:
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Technical requirements: https://developers.google.com/search/docs/essentials/technical
- Generative AI content guidance: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- 404 troubleshooting: https://developers.google.com/search/docs/crawling-indexing/http-network-errors

The official JavaScript guide still describes crawl → render → index; HTTP 200 is not indexation confirmation. Pre-rendered/initial HTML remains a useful reliability and performance choice, but do not rewrite already-correct routes merely because they use JavaScript. Preserve consistent original/rendered canonical values and avoid an initial-HTML `noindex` that JavaScript later tries to remove. The Dec 15/17 JavaScript noindex/canonical clarifications are dated 2025, not 2026.

## Competitor and developer-community signals

The existing 2026-12-29 competitor/user-signal research was reread; it is qualitative and self-selected, not representative satisfaction research or independent hands-on testing.

- Public competitor positioning emphasizes browser-local processing, offline/PWA resilience, focused task workflows, large-input handling and precise diagnostics. These are vendor claims, not independently verified quality scores.
- Community complaints point to ad clutter and uncertainty about whether pasted data is logged; fragmented workflows and repeated copy/paste; and a preference for no-account/offline/local-first tools.
- IT-Tools public issue requests include log obfuscation, API automation, Unicode handling and JSON/CSV correctness. These are feature-demand signals, not proof of a defect in DigDevBox.
- JSON Crack differentiates with visual graph comprehension; JSONLint emphasizes actionable line/column errors and repair. DigDevBox's existing JSON Workspace opportunity remains its multi-step parse → inspect → query → transform → schema/type generation → diff workflow, not another formatter URL.
- Product response: improve data-flow truthfulness and clear/reset controls; make related tasks discoverable with explicit user-controlled handoff; prioritize deterministic correctness, useful diagnostics, format round-trip fidelity, deep/large input resilience and keyboard/mobile accessibility. Do not copy features or promise competitor-sized limits without reproducible tests.

Research references already archived in-repo:
- `docs/seo/main-site-plan/competitor-user-signals-2026-12-29.md`
- `docs/seo/main-site-plan/competitor-google-search-evidence-delta-2026-12-30.md`
- `docs/seo/market-research/json-workspace-competitor-review-2026-12-29.md`

No new product-code work is authorized before #730 closes. These findings inform the next bounded existing-route brief; they do not justify route expansion, broad metadata rewrites or third-party data transfer.

## Main closure gates — unchanged

### #730 — Production deployment-transition marker parity: OPEN / fail-closed

- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200.
- Homepage Production visual: #627 CLOSED, 8/8 at 320×740, 360×800, 390×844 and 1440×900.
- Remaining item is only the historical transient Googlebot/browser build-marker mismatch across a deployment transition. The owner-supplied 64/64 steady-state Windows/WSL2 sample does not establish transition parity.
- Next valid evidence: paired before/during/after probes at the next natural Main application deployment from Windows system-proxy and owner-local WSL2-direct paths. No dummy deployment, cache purge, Cloudflare/Pages/DNS mutation, assertion weakening, duplicate workflow dispatch or blocked-runner retry.

### #787 — Privacy and user trust: OPEN

The source inventory now covers 134 Main tool Vue components, 20 shared store/module/composable/plugin TypeScript files, both privacy policies and the in-repo API Studio route. Confirmed persistence includes JSON Formatter raw input; JSON Workspace workflow/pinned inputs and one-time handoff; API Debugger request details, credentials, history, saved requests, assertions and scripts; CSV-to-JSON and other tool inputs; and numerous configuration/preferences. API Debugger may retain raw credentials in plaintext localStorage; Secret masking is not encryption.

Required closure remains one integrated batch: finish source/network/export/share inventory; define exact clear/reset/delete behavior; add adjacent point-of-use disclosures; reconcile EN/ZH policy only after formal S1–S12 / S1′ legal-copy clearance; and add regression checks for storage-key and policy/source drift. Keep browser-local persistence distinct from server transmission and the explicit API Relay Send/Run path. Never use tool inputs, credentials, files, payloads or saved workspaces as leads.

### #196 — AdSense: BLOCKED / UNKNOWN

Publisher script and ads.txt do not prove Sites approval, live ad serving or certified CMP status. Owner-side Sites, Policy Center, Privacy & Messaging and EEA/UK/Switzerland consent/CMP evidence is still required. No review request, Auto ads, placement, CMP or consent change.

## Commercialization — preparation only

- All user-facing tools stay free and local-first.
- Existing research retains DigitalOcean and Zoho Catalyst as candidates for further owner review; Cloudways remains held for tracking/privacy review and Kinsta deferred until the site has substantial relevant content.
- Affiliate referrals and selling qualified leads are separate models. No application, outreach, link, form, tracking or partner transfer is authorized yet.
- Outreach preparation already exists at `docs/seo/commercialization/partner-outreach-preparation.md`; status remains NOT SENT pending #787 and formal EN/ZH policy clearance.
- A future affiliate link must be contextually useful, visibly disclosed and qualified with `rel="sponsored"` where applicable. A lead must be a separate, voluntary, user-initiated, revocable submission to a named recipient with exact purpose/fields disclosed. Never sell or forward tool inputs.

## WSL / execution boundary

The connected GitHub inventory currently exposes 17 accessible `yqh-core` repositories and no separately identifiable WSL environment repository. The verified environment recorded in Main is owner-local WSL2 Ubuntu 24.04; the runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. The GitHub connector cannot execute the owner's local shell. No local WSL command, test or production probe is claimed here. If the newly created open-source WSL project has a different repository owner/name or is not included in this GitHub App installation, it is not visible in this repository inventory and cannot be inspected from this connection.

## Work performed / next action

- Re-read Main BATCH-PLAN, README, the 00:33 checkpoint, six-video methodology, privacy inventory, affiliate candidate/terms research and Issues #64, #730, #787 and #196.
- Rechecked the official Search Central changelog, JavaScript SEO, technical requirements, AI-content guidance and 404 guidance.
- Confirmed no new Google update changes the current release-gate order or justifies speculative source/public-copy work.
- Created this documentation-only continuity checkpoint and synchronized the navigation pointers. No application source, public copy, route, canonical, sitemap, robots, Production, Cloudflare, DNS, runner, billing, analytics, ads, CMP, consent or partner settings changed. No hosted workflow was dispatched.

Next executable gate: capture deployment-transition parity evidence at the next natural Main application deployment for #730. Once #730 is closed and formal legal-copy clearance is available, close #787 as a single source + UX + EN/ZH policy + clear/reset + regression batch. Keep #196 owner-gated. Sister-site SEO begins only after Main closure.
