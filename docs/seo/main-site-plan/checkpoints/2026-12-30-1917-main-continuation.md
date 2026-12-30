# DigDevBox Main SEO continuation — 2026-12-30 19:17 +08

## Scope and non-negotiable constraints
- Main only: `yqh-core/dev-tools` / https://digdevbox.com/. Other websites remain sequenced after Main closeout.
- Preserve 121 canonical tool routes / 26 clusters, the six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide novelty safeguard, English-first architecture, existing route/keyword/cluster registries and S1–S12 / S1′ public-copy freeze.
- All user-facing tools remain free and local-first. Do not access GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue.
- Do not expand page count, add query-fanout pages, thin affiliate pages, generic AI-generated pages, a parallel AEO/GEO system, or an AI-only technical layer.

## Current GitHub state observed in this continuation
- Main repository: `yqh-core/dev-tools`; latest documented application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Documentation-only changes do not imply a product deployment.
- Existing documentation continuation PR #914 is OPEN and has been marked Ready for review (not Draft). The current head observed after that transition is `9d7efd1b03570d53711d59dae45b9973cbbd3998`. Exact-head `ci` #52738935181 and `verify` #52738935206 are QUEUED; do not reuse the earlier `6a8601e` success results as validation for this new head. The Cloudflare Pages preview success comment also refers to the earlier `6a8601e` head, so a preview tied to `9d7efd1` is not yet established. The latest diff is documentation-only (four files, 222 additions, zero deletions; 16 commits ahead and zero behind the recorded Main base). Keep PR open and do not merge until exact-head checks are terminal-success, the latest preview/diff are reconciled, and docs-only scope remains confirmed. Main/API Studio product validation is skipped by classification and does not establish application or Production acceptance.
- #730 remains OPEN / fail-closed: the Production deployment-transition Googlebot/browser build-marker parity issue is separate from the accepted Production crawl and homepage visual checks. Wait for the next natural Main application deployment for paired before/during/after evidence; do not manufacture a deployment, rerun hosted Actions, purge cache or mutate infrastructure.
- #787 remains OPEN: source-confirmed browser-local persistence and privacy-policy mismatch. Complete the remaining bounded source/provider-retention evidence and coordinated tool UX + EN/ZH policy + regression work only after release and formal-copy gates. Do not repeat completed route/storage inventories or claim server transmission from localStorage evidence.
- #196 remains BLOCKED / UNKNOWN pending exact owner-side AdSense Sites, Policy Center and certified-CMP evidence. ads.txt alone is not approval. No review request, ad/CMP mutation or placement.
- #627 homepage visual gate remains CLOSED 8/8; Production crawl last recorded 260/260 HTTP 200. These do not close #730 marker parity.

## WSL environment discovery and execution boundary
- The owner reports having created a new open-source WSL environment intended to reduce dependence on GitHub-hosted execution quotas.
- The previous connected-owner inventory checkpoint (14:03 +08) recorded 18 repositories and no WSL-named repository match. That is a historical bounded result, not proof that a newly created or differently named repository does not exist.
- A fresh GitHub API inventory attempt during this continuation was rejected with HTTP 403 rate-limit exhaustion. Do not retry the API in this session or infer the repository name, URL, entrypoint, runner capabilities or access permissions.
- The existing Main runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` for owner-local WSL2 Ubuntu 24.04. Do not conflate it with the newly reported open-source environment or the DigImg-scoped runner.
- No local shell is exposed through this GitHub connector. No WSL command, test, benchmark, browser probe or network probe is claimed as executed.
- When the new environment becomes visible through an accessible repository or supplied run evidence, inspect its security model, setup/entrypoint, GitHub authentication, network access, caching/artifact behavior and exact-SHA reproducibility before adopting it. Never store tokens or secrets in repository documentation or logs.

## Google Search Central delta — 2026-12-30
- Rechecked the official Search Central documentation updates and JavaScript SEO basics.
- December 15 clarification: when a page may be indexed, do not place `noindex` in the original HTML and rely on JavaScript to remove it; Google's handling of JavaScript-driven noindex is not well-defined and may change.
- December 17 clarification: canonicalization happens before and after rendering. Keep the canonical URL in original HTML aligned with the rendered canonical; if an original-HTML canonical cannot be provided, omit it there rather than allowing JavaScript to change it to a different URL.
- Google continues to process JavaScript pages through crawling, rendering and indexing. A 200 response does not by itself prove indexing; server-side/pre-rendering remains useful for speed and non-JavaScript crawlers. Preserve crawlable links, descriptive unique titles/snippets, and source-of-truth route/sitemap parity.
- Current sitemap source inspection indicates the builder emits `loc` and `changefreq`, not `lastmod`. The December 7 timezone clarification for timed `lastmod` values is therefore not a current defect. Do not fabricate last-modified dates or stamp all URLs with build time.
- No Search Console/reporting surface was opened. This research is technical guidance only and does not change the user's no-traffic-data constraint.

### Official references
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/essentials/spam-policies

## Product competitiveness and trust decisions
- Competitor-published feature descriptions and community discussions are qualitative discovery inputs, not independently verified quality benchmarks or representative user research.
- For existing tool routes, prioritize demonstrable task outcomes: correct results, actionable error locations, robust malformed/large/nested input handling, useful diffs, keyboard/mobile accessibility, predictable reset/clear behavior, and accurate local-versus-network data disclosures.
- The #787 privacy discrepancy is a trust and product correctness issue, not permission to add telemetry, cloud sync, account requirements or paid storage.
- Do not use tool inputs, code, JSON, credentials, files, API payloads, localStorage, IndexedDB or saved workspaces as lead data.

## Monetization staging
- All tools remain free. Affiliate referrals and qualified-lead referrals are separate business models.
- Existing research-only candidates include DigitalOcean and Zoho (including Zoho Catalyst as a distinct program). Published commission terms do not guarantee acceptance or revenue. Do not insert generic links across tool pages or create affiliate-only landing pages.
- Affiliate outreach remains NOT SENT. After Main privacy/release gates and page-fit review, prepare individualized applications; any placement requires program approval, genuine contextual utility, clear nearby commission disclosure and `rel="sponsored"`.
- Qualified leads require a separate optional, user-initiated, revocable submission that identifies the recipient, purpose, exact fields and retention/deletion terms. Never infer or extract leads from developer-tool usage.
- Do not send emails, submit applications, add partner tracking, collect leads or transfer data in this phase.

## Next execution order
1. Keep #730 fail-closed and wait for a natural Main application deployment; no artificial deployment or hosted rerun.
2. Continue the remaining bounded #787 evidence work and prepare one coordinated source + UX + bilingual policy + regression batch after the release and formal-copy gates.
3. Keep #196 blocked until owner-side evidence exists; no AdSense review or consent/ad changes.
4. Once release/privacy gates permit product work, select one source-confirmed existing-route task-quality gap and deliver a small exact-SHA PR with user-visible acceptance evidence.
5. Reassess the newly reported WSL environment only when its repository/entrypoint or exact-SHA logs are accessible; keep all secrets out of logs and artifacts.
6. Keep affiliate/lead outreach deferred until eligibility, privacy, disclosure, contract and contextual-fit requirements are met.

## Evidence boundary
This checkpoint records GitHub connector observations and public Google documentation only. No traffic/Search Console data, local WSL execution, product-source mutation, public-copy mutation, route/canonical/robots/sitemap change, Production/Cloudflare/DNS change, analytics/consent/ad change, billing/runner mutation, partner outreach or lead-data transfer occurred.


## 2026-12-30 19:17 +08 — exact-head correction after PR readiness transition

- Marked PR #914 Ready for review after the prior full documentation diff, zero review threads/submissions, and prior-head validation were checked. This transition does not merge or deploy the PR.
- The PR head moved to `9d7efd1b03570d53711d59dae45b9973cbbd3998` during the continuation. Exact-head CI #52738935181 and Verify #52738935206 are QUEUED at the latest read. Earlier successful checks for `6a8601e` are not transferable to this new head.
- Cloudflare preview success is recorded only for the earlier `6a8601e` commit; latest-head Preview acceptance is UNKNOWN. The new checkpoint file is the fourth changed file in the PR.
- The latest GitHub repository inventory call was rejected with HTTP 403 rate-limit exhaustion. Do not retry GitHub API inventory in this session; do not infer the new WSL project's URL or capabilities. No local WSL execution is claimed.
- PR #914 remains open and unmerged pending exact-head checks, latest Preview evidence and final diff review. No application or Production acceptance is inferred.


## Exact-head and PR-state reconciliation — 2026-12-30 19:17 +08

A fresh read after the checkpoint's initial write supersedes the PR-state wording above:

- PR #914 is **OPEN / Ready for review (draft=false)**, not Draft. Current head: `20b6370d8a44435e4c56f31d167b6263c356bb60`; base Main SHA: `221f0f98d51f50fb8418f207a568e254f06b4b91`.
- GitHub compare reports 17 commits ahead / 0 behind. The PR metadata currently reports `mergeable=false`; do not merge. This flag is not itself proof of a content conflict, so inspect/reconcile the full diff and GitHub mergeability before any merge consideration.
- Exact-head workflow lookup for `20b6370d8a44435e4c56f31d167b6263c356bb60` returned no `pull_request` or `push` runs. The previously observed CI and Verify SUCCESS runs belong to the older head `6a8601eee7ee63e4a2efe0efb960a7574060d632` and are not transferable to the current head.
- The Cloudflare Pages bot comment reports a successful preview for the older `6a8601e` commit in a project named `coderkit`; this is neither a current-head preview result nor DigDevBox Production acceptance.
- The PR's current changed-file inventory is limited to the Main SEO plan's BATCH-PLAN, README, 13:55 checkpoint and this 19:17 checkpoint. The compare is 17 ahead / 0 behind with exactly those four documentation paths. No application source or public site content is changed.

## Current execution disposition

- Keep PR #914 open and do not merge until the current exact head has its own normal CI/Verify, full diff review, and any repository-required mergeability checks. Do not manually dispatch/rerun Actions or consume blocked/paid compute.
- Do not claim the older exact-head checks validate `20b6370`; do not claim the coderkit preview validates DigDevBox.
- The fresh GitHub API inventory attempt was rate-limited with HTTP 403 secondary-rate-limit response. Do not retry the repository inventory in this session. The new open-source WSL environment's repository/entrypoint and access model remain unverified; no local WSL execution is claimed.
- #730 remains OPEN/fail-closed; #787 remains OPEN; #196 remains BLOCKED/UNKNOWN. All-free/local-first, no-traffic, no-partner-data-transfer and S1–S12 / S1′ freeze remain unchanged.


## GitHub Actions / WSL quota decision — official documentation checked 2026-12-30
- GitHub's current billing documentation states standard GitHub-hosted runners in public repositories are free independently of included compute usage; self-hosted runners are also free, while larger runners and storage have separate billing rules. Therefore moving this public Main repository's standard CI to WSL solely to save hosted-runner compute is not justified by current official billing rules.
- GitHub's security guidance warns that self-hosted runners should almost never be used for public repositories because forks can submit pull requests that execute untrusted workflow code on the runner. The runner host can be persistently compromised and may expose local resources or credentials. A persistent owner WSL machine must not be attached to public PR workflows without a rigorously isolated, ephemeral, one-job design and a reviewed trust boundary; even ephemeral cleanup is not a substitute for safe workflow permissions and untrusted-code isolation.
- Keep the roles distinct: local WSL is useful for owner-run exact-SHA reproduction and tests; standard hosted runners remain the default for public repository CI; GitHub REST/GraphQL API rate limits are separate from runner compute and are not removed by WSL; artifact/cache storage and account billing limits are separate again.
- No runner was registered, workflow changed, Actions dispatched or local WSL command executed.
- Official sources: https://docs.github.com/en/billing/concepts/product-billing/github-actions ; https://docs.github.com/en/actions/reference/security/secure-use ; https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners .
