# DigDevBox Main SEO continuation — 2027-01-01 01:10 +08

## Scope and preserved constraints

- Main site only: `yqh-core/dev-tools` / `https://digdevbox.com/`. Sister-site SEO remains queued until the Main closure gates are met.
- Preserve 121 canonical routes / 26 task clusters, 116 primary keyword records + 5 aliases, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, the 30% guide-novelty safeguard, English-first single-URL architecture and S1–S12 / S1′ public-copy freeze.
- All user-facing tools remain free and local-first. No traffic, GSC, GA4, ranking, search-volume, ad-performance or revenue data was accessed.
- This checkpoint changes documentation only. No application source, route, public/legal copy, Production, Cloudflare, DNS, consent, ads/CMP, billing, runner, account or partner setting changed.

## Chronology correction

The live official Search Central updates page places both JavaScript clarifications under **December 2025**, not December 2026: `noindex` on 2025-12-15 and canonicalization on 2025-12-17. The December 2026 changelog is a separate section; its latest general documentation update is 2026-12-11 (UGC Fresh Data Program eligibility for forum and Q&A platforms). The previous checkpoint/PR date labels were incorrect and are corrected here.

## Fresh Google Search Central documentation check

Checked the live official [Search Central documentation updates](https://developers.google.com/search/updates) and the current [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) on 2027-01-01.

- **December 15, 2025 — JavaScript and `noindex`:** Google clarified that a `noindex` in the original HTML can cause Google to skip rendering. Do not ship an initial-HTML `noindex` on a route that may later be intended for indexing. If a page is intentionally excluded, keep the directive deliberate and consistent with its intended lifecycle.
- **December 17, 2025 — JavaScript canonicalization:** Google clarified that canonicalization occurs before and after rendering. Keep the rendered canonical equal to the original-HTML canonical. If an initial-HTML canonical cannot be supplied, omit it rather than emitting a value that JavaScript later changes. This reinforces the existing static-HTML/canonical parity gates; it does not justify a new SEO subsystem.
- The JavaScript processing stages remain crawl → render → index. Pre-rendered meaningful HTML remains useful for speed and consumers that do not execute JavaScript; HTTP 200, successful fetch, sitemap inclusion and successful rendering are not proof of index selection.
- No DigDevBox-specific code change follows from these documentation clarifications without a source-level mismatch. Preserve the existing route inventory and do not alter protected page titles or copy.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide

## Search Central Community cross-check — qualitative, not project evidence

Recent December 2026 Search Central Community threads reinforce three distinctions:

1. Sitemap processing is a discovery hint, not a command to crawl every listed URL immediately. Repeatedly resubmitting an unchanged sitemap is not a reliable acceleration tactic.
2. A live URL test, a stored crawl snapshot and a later indexing decision can disagree because they represent different stages and times. Treat the exact stored evidence and live response as separate observations; do not infer a current technical fault from stale inspection data alone.
3. Commodity utility pages need a reason to exist beyond returning a common result. A community discussion about a large generic tools site explicitly challenges why another near-identical calculator/tool should be selected. This is anecdotal feedback, not a Google ranking rule, but it supports DigDevBox's existing product-first approach: improve accuracy, edge cases, recovery, speed, accessibility, clear data handling and task completion on existing routes instead of adding commodity URL variants.

Community references:
- https://support.google.com/webmasters/thread/482827204/two-urls-remain-discovered-with-no-recorded-crawl-despite-successful-sitemap-processing
- https://support.google.com/webmasters/thread/482677306/my-website-s-pages-are-not-getting-indexed-by-google-after-hosting-downtime-despite-successful-craw
- https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed
- https://support.google.com/webmasters/thread/481110597/googlebot-reads-sitemaps-but-tzyzdl-com-remains-unindexed-with-no-crawl-date

## Fresh JSON workflow community signals — 2027-01-01 (qualitative)

This is a small, self-selected sample of public developer discussions, not representative research, verified customer reviews, or evidence about DigDevBox visitors. Several posts are project launches and therefore carry author-promotion bias.

- In a JSON-workflow project thread, one developer said they avoid online tools for a Bitwarden database because of leakage concerns; another asked about handling 20–40 MB JSON; a commenter suggested a sample-data button to make first use easier. Later comments requested a JSON diff view and flat-JSON-to-CSV export. Source: https://www.reddit.com/r/webdev/comments/1mykwob
- A separate discussion described concrete inspection friction: searching within a result tree, copying one nested value, and making large JSON blobs readable. This is an author’s product rationale, not independently verified competitor feedback. Source: https://www.reddit.com/r/ProductHunters/comments/1t20w57
- A JSON-tool discussion showed mixed substitution behavior: some participants prefer VS Code or `jq`, while others still prefer deterministic tools for mechanical validation and because they do not want sensitive data sent to AI services. Do not infer broad market demand from the small thread. Source: https://www.reddit.com/r/json/comments/1s99jos
- A formatter author’s self-reported comparison said six tested tools did not upload the entered JSON during formatting, while some loaded many third-party domains. The author disclosed a commercial interest; this is not an independent security audit and must not be used to claim anything about competitor or DigDevBox data handling. Source: https://www.reddit.com/r/SideProject/comments/1xkr1qk

### DigDevBox implications (candidate work only; current release gates still apply)

1. **First-use friction:** consider a clearly labelled sample JSON action only if the current formatter has a verified blank-state problem. It must never overwrite user input without an explicit action.
2. **Nested inspection:** evaluate key/value search, path-aware error locations, and copy-current-node behavior against existing JSON Workspace/tree functionality before adding anything to the formatter. Reuse existing capabilities rather than create duplicate pages.
3. **Large-input reliability:** do not claim multi-megabyte or 20–40 MB support from community anecdotes. Establish measured, reproducible browser-memory, latency, cancellation and recovery limits before making any performance claim.
4. **Task completion:** JSON Diff Checker and CSV conversion already exist as separate routes. Prefer accurate contextual links between these existing tasks over embedding duplicate functionality or creating new routes, and keep public-copy changes frozen until clearance.
5. **Trust:** local execution is not the same as “nothing is stored.” Browser-local persistence, explicit relay requests and external network paths must remain separately disclosed; #787 is the controlling integrated remediation.
6. **AI boundary:** retain deterministic formatting, validation and conversion. The discussion does not justify an AI assistant, upload flow, cloud history or account requirement.

No product-code or public-copy change is authorized by this research. Keep #730 fail-closed and #787 behind the existing release and formal S1–S12 / S1′ clearance gates.

## Live GitHub / execution reconciliation

- Issue #64 remains the existing Main growth backlog; do not create a parallel SEO backlog.
- Issue #730 remains OPEN / fail-closed for Production deployment-transition marker parity. Historical crawl and homepage visual acceptance do not close this independent gate. Next qualifying evidence must come from the next natural Main application deployment with paired Windows-proxy and WSL2-direct probes; no dummy deployment, blocked hosted retry, cache purge or infrastructure mutation.
- Issue #787 remains OPEN for the integrated persistence/data-flow inventory, clear/reset/delete behavior, point-of-use disclosure, EN/ZH policy parity after formal copy clearance and regression coverage. API Debugger's persisted plaintext credential risk remains material; masking is not encryption.
- Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and Privacy & Messaging / certified CMP evidence. Do not request review, enable Auto ads or change ad/CMP settings from source or ads.txt evidence alone.
- The latest connected repository search returned 18 `yqh-core` repositories and did not identify a distinct repository for the newly described open-source WSL environment. This is a limitation of the connected installation's visibility, not proof that the repository does not exist. The exact repository URL/owner is needed to assess its source and licence; do not guess based on similar repository names.
- The Main WSL2 runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. It pins Node 22.16.0 and pnpm 9.11.0 and requires a clean detached exact-SHA checkout with logs. The GitHub connector cannot execute the owner's local WSL shell. No local command, test or benchmark is claimed.
- WSL local execution can avoid using a hosted runner for that local execution only; it does not bypass GitHub REST/GraphQL quotas or create a GitHub check. The DigImg-scoped `digimg-wsl2` runner must not be reused for Main.

## Commercialization boundary

- Keep tools free. Affiliate commissions and qualified-lead referrals are separate models and must not be conflated.
- Existing partner research/templates are preparation only. No partner application, outreach, ads, affiliate placement, tracking, lead form or data transfer is authorized while #730/#787 and formal policy-copy gates remain open.
- A future lead must be optional, user-initiated, minimal, revocable, and explicit about the named recipient, purpose and exact fields. Never derive leads from tool inputs, code/JSON, credentials, files, API payloads or saved browser workspaces.
- Qualifying paid links must be disclosed and use `rel="sponsored"` where applicable. Do not publish thin copied merchant pages.

## Work performed and next action

- Rechecked the live official Google documentation updates and JavaScript SEO guidance, plus recent Search Central Community discussions.
- Reconciled current Main release/privacy/monetization gates and the connected repository inventory without opening traffic or analytics surfaces.
- Recorded the fresh Google guidance and community evidence without creating routes or changing protected copy.
- Next executable Main work remains gated: preserve #730 until the next natural deployment sample; prepare the complete #787 source/data-flow/clear-reset/policy/regression batch without bypassing formal copy clearance; obtain owner-side evidence for #196. Start sister-site SEO only after Main closure.
