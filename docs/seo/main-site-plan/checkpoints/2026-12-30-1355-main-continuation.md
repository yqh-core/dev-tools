# DigDevBox Main SEO continuation — 2026-12-30 13:55 +08

## Scope and hard constraints
- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains sequenced after Main release, privacy/trust and content-quality gates.
- Preserve 121 canonical routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide novelty safeguard, English-first architecture, existing route/keyword/cluster registries and S1–S12 / S1′ public-copy freeze.
- All tools and user-facing features remain free/local-first. No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.
- Do not infer local WSL access from the user's mention of an open-source environment. The connected repository inventory and current runbook establish owner-local WSL2 Ubuntu 24.04; no separate WSL repository/entrypoint has been verified. This connector cannot execute the local shell. No WSL command, test, benchmark or probe is claimed.

## GitHub state reconciled — 2026-12-30 13:55 +08
- Current Main branch HEAD: `221f0f98d51f50fb8418f207a568e254f06b4b91` (PR #913 merge). Do not confuse unrelated/recent commit-list entries with the default branch HEAD.
- Latest documented application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; docs-only merges do not imply application deployment.
- Open issues relevant to the Main SEO gate:
  - #730 OPEN / fail-closed: Production deployment-transition Googlebot/browser marker parity. Production Crawl 260/260 HTTP 200 and homepage visual 8/8 are separately accepted; neither closes this independent gate. Required evidence remains paired before/during/after probes from Windows proxy and WSL2 direct path at the next natural Main application deployment, with Preview separate. No dummy deployment, hosted rerun, cache purge or infrastructure mutation.
  - #787 OPEN: privacy and data persistence accuracy. Completed work includes 121-route and 30-route inventories, API Debugger's nine storage keys, selected export/report boundaries, and API Studio Collection Run History. Latest 13:52 source follow-up confirms a separate `api-studio:collection-run-history` key, 30-day logical expiry on load, 25-run / 100-result / 512 KiB bounds, metadata-only allow-list, and Delete/Clear all writing an empty envelope rather than removing the key. Do not repeat completed scans. Remaining work is limited to selected transitive write/remove/expiry semantics, authoritative owner/provider retention/deletion evidence, accurate per-tool clear/reset UX, point-of-use disclosures, bilingual policy reconciliation, and source-linked regression coverage.
  - #196 BLOCKED / UNKNOWN: owner-side AdSense Sites, Policy Center and certified CMP evidence remains missing. No review request, ad/CMP mutation or ad placement.
- PR #912 and #913 are merged. #912's API Debugger data-flow documentation and exact-head/merge-SHA checks passed; #913's docs-only exact-head and merge-SHA checks passed. These validate documentation/build integrity only, not app behavior or Production.
- The current default branch HEAD is the source of truth for this checkpoint; no application-source or Production acceptance is inferred from a documentation merge.

## Google Search Central review — 2026-12-30
- Rechecked the official Search Central changelog and AI optimization guide. Current guidance retains foundational SEO as the basis for both classic and generative Search; useful, unique, non-commodity content and clear technical structure matter. Meeting technical requirements does not guarantee crawl, index or serving.
- Keep real crawlable `<a href>` links, original/rendered canonical parity, accurate sitemap timestamps and a clean crawl/render/index distinction. Do not add AI-only schema, llms.txt dependencies, query-fanout routes, thin affiliate pages or a parallel AEO/GEO system.
- The current changelog's December 2026 entries include sitemap timestamp/XML clarifications, AI documentation consolidation and new Search reporting guidance. The reporting updates do not authorize access to traffic/performance data under the owner's current constraint.
- Official references:
  - https://developers.google.com/search/updates
  - https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
  - https://developers.google.com/search/docs/crawling-indexing/links-crawlable
  - https://developers.google.com/search/docs/essentials
- Community and competitor observations remain qualitative hypotheses, not ranking rules or representative market research. Repeated user pain points include clutter/ads, privacy ambiguity, large/nested JSON handling, precise errors, meaningful diffs and keyboard workflow. Use these only to guide source-confirmed improvements on existing routes after release/privacy gates.

## Commercialization disposition
- All tools remain free. Affiliate referral and lead resale are distinct models.
- DigitalOcean and Zoho Catalyst remain research-only affiliate candidates in the existing terms review; no application, link, partner email or outreach has been sent. Any future affiliate placement needs program approval, contextual utility, clear disclosure and `rel="sponsored"`.
- No generic lead form is justified. A future lead referral must be a separate, optional, user-initiated and revocable submission naming recipient, purpose, exact fields and retention/deletion terms. Never use tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads.
- No tracking, ad/CMP changes, lead capture, partner data transfer or monetization code was introduced.

## Next execution order
1. Preserve #730 fail-closed; wait for the next natural application deployment and collect the paired transition evidence without forcing a deployment.
2. Continue only the remaining bounded #787 source/provider evidence; do not repeat the completed route/key inventories. Prepare one coordinated source + UX + EN/ZH + regression batch only after #730 and formal S1–S12 / S1′ clearance.
3. Keep #196 blocked until exact owner-side evidence is supplied; do not infer approval from ads.txt or code presence.
4. After release/privacy gates close, select one source-confirmed task-quality gap on an existing route and validate the exact SHA. No page-count expansion.
5. Keep partner outreach deferred until privacy, disclosure, eligibility and contextual placement are verified.

## Validation boundary
This checkpoint is documentation/research only. No app source, public copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No local WSL execution or browser/network runtime test is claimed.


## 2026-12-30 13:57 +08 — targeted Google sitemap and competitor/community delta

### Official Google guidance checked
- Re-read the current Search Central documentation changelog: https://developers.google.com/search/updates
- The December 7, 2026 clarification says a sitemap `<lastmod>` value containing a time must use W3C Datetime with a timezone; it also preserves XML syntax guidance. This is a format clarification, not a reason to invent timestamps.
- Source inspection of current Main `scripts/build-seo.mjs` confirms the generated XML currently emits `<loc>` and `<changefreq>`, but no `<lastmod>`. The existing route registry is `src/seo/routes.ts`; sitemap generation is build-time and derived from the route registries. Therefore the new timezone clarification does not expose a current `lastmod` defect: there is no `lastmod` value to validate.
- Google does not use the sitemap `changefreq` field as a crawl instruction. Do not change the production sitemap in this documentation-only batch. If a future application change considers `lastmod`, first add truthful per-page modification metadata and tests; never stamp every URL with build time or a fabricated date. Keep sitemap URLs canonical and parity-checked.
- Google Search Central Community examples dated Dec 25, 2026 reinforce that a technically valid, crawlable tool directory can still fail to differentiate itself. The accepted advice emphasizes a small set of genuinely distinctive tools, user-visible task value and useful category pages rather than keyword lists or repeated indexing requests. These are qualitative community opinions, not Google policy or a diagnosis of DigDevBox.
  - https://support.google.com/webmasters/thread/482677306/my-website-s-pages-are-not-getting-indexed-by-google-after-hosting-downtime-despite-successful-craw
  - https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december

### Competitor product-surface observations
- Public competitor descriptions reviewed: https://jsonfmt.dev/about and https://jsonwiz.com/json-diff
- Their published feature sets emphasize precise line/column validation, repair of malformed JSON, lazy tree rendering, path-level structural diff, JSONPath/schema workflows, conversion and local processing claims. These are competitor-published claims, not independent end-to-end verification or proof of demand.
- DigDevBox decision: use these as a checklist for source-confirmed evaluation of existing JSON routes only. The defensible differentiator is reliable task completion (correctness, large/nested input handling, actionable diagnostics, safe local data behavior, keyboard/mobile usability), not copying a feature checklist or expanding route count. Do not create new routes or change public copy under the current gates.
- Reddit and forum comments remain self-selected anecdotes; do not convert them into representative user research, ranking factors or market-size claims.

### Execution / gate update
- PR #914 exact-head check snapshot: `build` SUCCESS and documentation classifier SUCCESS; `main-validation`, `api-studio-validation` and `ci` were SKIPPED by docs-only classification. Cloudflare Pages API Studio job was still IN_PROGRESS at inspection. These results do not establish application CI, production crawl, visual, API Studio product acceptance or deployment acceptance.
- #730 remains OPEN/fail-closed. Its next diagnostic is explicitly tied to the next natural Main application deployment; do not force a deployment to manufacture evidence.
- #787 remains OPEN. Do not repeat completed route/storage inventories; continue only the bounded source/provider-retention and coordinated disclosure/regression gaps.
- #196 remains BLOCKED/UNKNOWN pending exact owner-side AdSense Sites, Policy Center and CMP evidence. No review request, ad placement or consent mutation.
- The latest connected-repository search did not identify a separate WSL-named repository. The existing Main runbook still describes owner-local WSL2 Ubuntu 24.04. No local shell access, WSL command, benchmark or probe is claimed. A differently named new repository/entrypoint cannot be safely inferred.
- No traffic, GSC, GA4, rankings, search volume, ad-performance or revenue data accessed. No application source, public copy, sitemap, canonical, robots, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed.

### Sources reviewed
- Google Search Central documentation updates: https://developers.google.com/search/updates
- Google sitemap build guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google Search Central Community, tool-site differentiation discussion: https://support.google.com/webmasters/thread/482677306/my-website-s-pages-are-not-getting-indexed-by-google-after-hosting-downtime-despite-successful-craw
- Google Search Central Community, relaunched site and thin/templated pages: https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december
- Competitor feature surfaces: https://jsonfmt.dev/about ; https://jsonwiz.com/json-diff


## 2026-12-30 14:03 +08 — connected GitHub inventory and current PR gate

### Repository / WSL discovery
- Enumerated the connected `yqh-core` owner repository inventory: 18 repositories were returned. A repository search for `wsl` under this owner returned no results; a connected-installed-repository search for `wsl` also returned no results.
- This is a bounded inventory result, not proof that a differently named repository or an external repository does not exist. No separate WSL environment repository or entrypoint is currently identified from connected GitHub evidence.
- The known Main execution environment remains owner-local WSL2 Ubuntu 24.04 with `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. The GitHub connector cannot execute that local shell. Do not claim WSL tests, benchmarks or probes; do not confuse it with the DigImg-scoped runner.

### Current repository and PR state
- Reconfirmed Main HEAD: `221f0f98d51f50fb8418f207a568e254f06b4b91`; the documented application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- PR #914 remains OPEN / Draft at head `a6899f7ee6f50691c6d2b8e17b2013a6c99fd57c`. Exact-head docs checks: build SUCCESS and docs classifiers SUCCESS; Main validation, API Studio validation and CI SKIPPED by docs-only classification; Cloudflare Pages API Studio check was IN_PROGRESS at inspection. No application or Production acceptance is implied. Do not dispatch or repeat Actions merely to seek green statuses.
- Main SEO remains gated by #730 deployment-transition marker parity (OPEN/fail-closed), #787 privacy/persistence accuracy (OPEN), and #196 owner-side AdSense/CMP evidence (BLOCKED/UNKNOWN). Homepage visual #627 is CLOSED 8/8; Production crawl last recorded 260/260 HTTP 200. These independent states must not be conflated.

### Fresh Google Search Central delta
- Rechecked the official documentation updates and AI optimization guide. The guide's latest revision is 2026-12-02 and reiterates foundational SEO, non-commodity usefulness and crawlable technical structure; it explicitly rejects query/fan-out page proliferation as a ranking tactic and says no special llms.txt, AI-only schema or content chunking is required.
- The December changelog also records the Dec 7 sitemap XML / W3C Datetime timezone clarification for timed `lastmod` values and Dec 1 generative-AI Search Console reporting updates. No reporting data was accessed. Existing source inspection says Main currently emits no `lastmod`; do not fabricate timestamps or alter sitemap output just to adopt an optional field.
- Sources: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap .

### Execution boundary
- No traffic, GSC, GA4, ranking, search-volume, ad-performance or revenue data accessed.
- No app source, public copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No partner email, affiliate placement, lead capture or data transfer was initiated.
- Next step remains: do not manufacture a deployment for #730; continue only source-evidenced, bounded #787 work under the release and S1–S12 / S1′ clearance gates; keep #196 blocked until exact owner-side evidence exists. All tools remain free/local-first; sister-site SEO stays sequenced after Main closeout.


## 2026-12-30 14:06 +08 — WSL quota boundary clarification

- Re-read the Main WSL2 runbook at `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. It explicitly describes WSL as an owner-local exact-SHA validation path, not a GitHub Actions status check or Production acceptance.
- The runbook also records that `yqh-core/dev-tools` is public and standard GitHub-hosted Actions runners for public repositories are free under the documented GitHub Actions billing rules. Therefore, moving this public Main workflow to WSL solely to save included hosted-runner compute is not justified by the runbook. Local WSL remains useful for owner-side reproduction or local validation when available.
- WSL does not remove GitHub REST/GraphQL API rate limits, secondary limits, repository restrictions, or artifact/cache storage limits. Do not conflate compute quota, API quota, artifact/cache quota, and account billing limits.
- The current connected inventory did not expose a separate WSL repository/entrypoint. A public NetParse Ops Lab README describes its own GitHub-native remote workflow and Windows Preview; it is not evidence of a shared DigDevBox WSL runner. Do not repurpose the DigImg-scoped runner.
- No local WSL shell execution occurred. A local validation can only be claimed after the owner runs the exact-SHA runbook and supplies its environment and logs; the current session cannot invoke that local shell.
- Source: https://docs.github.com/en/billing/concepts/product-billing/github-actions ; repository runbook: `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`.


## 2026-12-30 14:08 +08 — affiliate / lead monetization policy boundary

- Rechecked Google's outbound-link qualification and spam-policy guidance. Affiliate/sponsored links are allowed when they are genuinely useful and correctly qualified; use `rel="sponsored"` for paid/affiliate placements. Thin affiliate pages that merely copy merchant descriptions without original value are a spam risk. Do not build affiliate-only doorway pages, link farms or paid-link schemes.
- FTC affiliate-marketing guidance says the material relationship/commission should be disclosed clearly and conspicuously where readers can notice it alongside the recommendation/link. Exact legal obligations vary by audience/jurisdiction and partner terms; the site should use a plain-language disclosure, not bury it in a generic footer.
- Commercialization remains staged: (1) keep every tool free and useful; (2) after Main privacy/release gates, consider a small number of contextual affiliate links on existing relevant pages with program approval, real product evaluation and disclosure; (3) only consider qualified-lead referrals as a separate opt-in flow with named recipient, purpose, precise fields, retention/deletion terms and a revocation route. Never derive leads from tool inputs, code, JSON, credentials, files, API payloads, local storage or saved workspaces.
- No affiliate application, partner email, lead form, tracking, paid placement or data transfer was initiated. Outreach stays NOT SENT until eligibility, page fit, privacy, disclosure and contractual handling are verified.
- Sources: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links ; https://developers.google.com/search/docs/essentials/spam-policies ; https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking .


---

## Latest authoritative continuation — 2026-12-30 19:17 +08

### Live GitHub state and execution boundary
- Rechecked all 18 connected `yqh-core` repositories, open PRs and open issues. PR [#914](https://github.com/yqh-core/dev-tools/pull/914) remains the current Draft documentation continuation on `docs/seo-main-continuation-2026-12-30-1355`, with three changed files. The PR records documentation-only scope; exact-head docs checks are distinct from application/Production acceptance.
- The user reports a newly assembled open-source WSL environment. The current connected owner inventory does not identify a WSL-named repository; this is not proof that a differently named or externally owned repository does not exist. Do not repeat the prior categorical "no separate repo exists" claim. To integrate it, the exact repository URL/owner and entrypoint are needed. The GitHub connector cannot run the local shell; no WSL command, test, benchmark or probe is claimed.
- Main documentation checkpoint HEAD recorded by the latest PR ancestry remains `221f0f98d51f50fb8418f207a568e254f06b4b91`; application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Docs-only changes do not imply a new deployment.

### Current gates (do not reopen resolved work)
- #730 OPEN/fail-closed: wait for the next natural application deployment and collect paired before/during/after Windows-proxy and WSL2-direct build-marker evidence. No dummy deployment, hosted-runner rerun, cache purge or infrastructure mutation.
- #787 OPEN: only remaining bounded persistence/write-remove-expiry semantics, owner/provider retention/deletion evidence, accurate clear/reset UX, point-of-use disclosure, EN/ZH policy reconciliation and regression coverage. Do not repeat the completed route/key inventories.
- #196 BLOCKED/UNKNOWN: owner-side AdSense Sites, Policy Center and certified CMP evidence is still required. Do not submit review requests or change ad/CMP settings.
- #627 CLOSED with Production visual 8/8; Production Crawl last recorded 260/260 HTTP 200. Neither closes #730.

### Official Google update reviewed at 19:17
- Current Search Central changelog: https://developers.google.com/search/updates. Dec 7, 2026 clarified timezone-bearing W3C Datetime for sitemap `lastmod`, manual XML curly quotes and multilingual accented-character matching. The previously source-reviewed Main sitemap emits `loc` and `changefreq`, not `lastmod`; therefore this is not a current defect. Do not fabricate timestamps or stamp every URL at build time.
- Dec 2, 2026 consolidated AI-feature guidance into the AI optimization guide; Dec 1 added reporting guidance. The latter is not permission to inspect Search Console reporting under the user's no-traffic constraint.
- Google Search Central's Dec 29, 2026 year-end blog post is contextual, not a new DigDevBox technical requirement: https://developers.google.com/search/blog.
- Continue ordinary SEO foundations: crawlable descriptive anchors, meaningful prerendered content, initial/rendered canonical parity, canonical sitemap URLs, and separate crawl/render/index/serve states. No AI-only SEO layer, `llms.txt` dependency, query-fanout pages or thin affiliate pages.

### Product and commercialization direction
- Maintain all-free/local-first. Differentiate on trustworthy task completion rather than raw tool count. Previously recorded user-pain themes (clutter/ads, privacy uncertainty, large/nested JSON, actionable errors, semantic diffs, keyboard flow) remain hypotheses to verify against current source and reproducible task tests, not representative market evidence.
- After #730 and #787/formal-copy gates close, select one source-confirmed improvement on an existing route. Do not expand route count or rewrite frozen public copy.
- Affiliate and lead referral remain separate. Any future affiliate placement needs genuine original evaluation, clear disclosure and `rel="sponsored"`. A future lead submission must be separate, optional, user-initiated, revocable, and identify recipient, purpose, exact fields and retention/deletion terms. Never transfer tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads.
- No affiliate application, partner email, lead form, tracking, data transfer or monetization code is active. No partner outreach sent.

### Validation boundary
This continuation is documentation/research only. No GSC/GA4/traffic/search-performance data accessed; no application source, public copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No local WSL execution claimed.
