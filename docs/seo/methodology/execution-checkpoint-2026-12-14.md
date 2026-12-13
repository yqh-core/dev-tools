# Execution checkpoint — 2026-12-14

**Repository:** `yqh-core/dev-tools`  
**Main at checkpoint:** `5875e67cfb371fcc990e3d4be1083c74538ae629`  
**Application source at checkpoint:** PR [#546](https://github.com/yqh-core/dev-tools/pull/546), merged at `b62abd14bf49c4e0cc3466837a30442e9007a853`.  
**Scope:** Main-site SEO implementation, existing-route product quality, release evidence and the all-free commercialization model.

This checkpoint supersedes the 2026-12-13 live-status block in the SEO index. Older dated checkpoints remain historical records; do not treat their active-PR or "next task" statements as current.

## 1. Mainline and production release evidence

Main currently points to `5875e67cfb371fcc990e3d4be1083c74538ae629` (PR #547 merge, 2026-12-13 16:49:22 UTC). The current application source baseline remains PR #546 at `b62abd14bf49c4e0cc3466837a30442e9007a853`; PR #547 changed crawler workflow/test/evidence only.

For this exact Main SHA, the repository reports:
- Cloudflare Pages `coderkit`: SUCCESS.
- Production smoke: SUCCESS.
- Production homepage visual: SUCCESS.
- Cloudflare Pages `apistudio`: SUCCESS (separate product lane).
- Main production crawl: SUCCESS.
- Main production SEO crawl quality gate: SUCCESS.

The Main crawl / quality-gate workflow completed at 2026-12-13 16:36 UTC. These checks are evidence for the deployed application revision and the workflow's technical scope; they are not evidence of Google indexing, rankings, visits, ad serving or revenue.

### Recently integrated product-quality work

- **PR #545 — MAC Vendor Lookup:** merged at `bb6be52e4048897ba83295ebc2cdfb260eddeb3e`. It preserves the lazy OUI-data import, distinguishes loading / ready / genuine no-match / import-error states, disables copy until a vendor record exists, and adds a reload-safe retry action. Model tests cover prefix normalization, successful loading, failure/retry, concurrent-load de-duplication and ready-state reuse. Browser acceptance covers a known OUI, a genuine unknown address after load, failed chunk recovery and 320px overflow. Exact-head CI and Main validation passed; the merge SHA subsequently passed Production smoke, homepage visual and Main production crawl / quality gate. The older P1 backlog note describing this as unresolved is superseded.
- **PR #546 — Camera Recorder permission boundary:** merged at `b62abd14bf49c4e0cc3466837a30442e9007a853`. VueUse's automatic permission request on mount is disabled; camera/microphone access follows the explicit "Grant permission" action, while starting the preview remains a separate user action. Browser acceptance stubs Permissions API and `getUserMedia` to prove no request occurs on page load, one request occurs after explicit consent, denied-permission guidance appears, and 320px layout has no horizontal overflow. The merge SHA has the Production smoke, homepage visual and Main production crawl / quality-gate successes listed above.

PRs #545/#546 do not add URLs or change titles, H1s, meta descriptions, keyword maps, canonical URLs, robots, Sitemap, locale strategy, S1′ protected copy, advertising or consent configuration.

## 2. Crawl-evidence update — PR #547 merged

**PR #547:** https://github.com/yqh-core/dev-tools/pull/547  
**Merge SHA:** `5875e67cfb371fcc990e3d4be1083c74538ae629`  
**Exact PR head:** `4cbe16f83b608283f00452e1298bf96153af9e80`

- Exact-head CI #49134754025: SUCCESS.
- Exact-head Verify #49134754026: SUCCESS; Main validation and aggregate Build completed successfully.
- Both Cloudflare Pages Preview checks (CoderKit and API Studio) succeeded; API Studio product validation was correctly skipped.
- The Main crawler's SiteOne invocation explicitly negotiates Brotli for every visited Main URL. DigImg retains `--remove-query-params --accept-encoding=br`.
- A source-level workflow regression test asserts both argument sets.

This merge changes crawler request negotiation and its test/evidence only. It does not alter Cloudflare compression, response headers, caching, DNS, Pages settings or application runtime. The prior production crawl on `b62abd1` predates this argument change; it cannot establish per-route Brotli results. The next normal Main crawl must record SiteOne's post-change per-route result before interpreting its generic Brotli warning. Do not change edge settings on the basis of the old heuristic alone.

The post-merge Main docs/workflow validation was still at its own classifier/build/Preview stage at the last read (docs-only classifier SUCCESS, aggregate Build QUEUED and API Studio Pages marker IN PROGRESS at 2026-12-13 16:49:37 UTC). No manual rerun was started.

## 3. SEO architecture and editorial boundaries

Continue using the existing single source of truth: route inventory, keyword map, task clusters, canonical/robots/Sitemap generation, pre-render checks, static-HTML discovery tests and production crawl gates. Do not create a parallel SEO registry.

The last source/build inventory recorded 121 tool routes, 121 tool-page guide/FAQ records and 121 generated guide records; 206 URLs were emitted to the Sitemap under the existing inclusion and novelty safeguards. These are repository/build outputs, not Google indexation counts. PRs #545 and #546 did not add routes or alter those registries.

- Keep the S1′ public-copy freeze. The five prepared P0 guide fact-lock briefs remain internal; do not publish or rewrite guide/About/FAQ/Privacy copy until formal coordinated EN/ZH clearance.
- Keep the English-first, single-canonical-URL strategy. Do not expand locale URL sets or lower guide uniqueness/inclusion thresholds to increase URL count.
- Prioritize source-backed user-task completion, accurate result states, safe failure/retry, accessibility, responsive behavior, local-first data handling and crawl integrity.
- Keep PR #530's API Debugger Worker CSP issue security-held. Do not add `'unsafe-eval'` to enforcing CSP as a shortcut; the current diagnostic identifies the need for a safer constrained execution model.

## 4. Commercialization — current owner decision

The definitive decision is in [free-first Google Search / AdSense model](../commercialization/free-first-google-search-adsense-model-2026-12-13.md).

- All DigDevBox products and user-facing features remain free. No paid tier, subscription, Pro/Team/B2B plan, paywall, paid API quota, paid download, account upgrade, cloud-sync upsell, checkout or affiliate/sponsorship model is authorized.
- Google organic Search is acquisition, not publisher revenue. The intended revenue path is AdSense on properties that independently qualify and are approved.
- AdSense remains **BLOCKED / UNKNOWN** until owner-side evidence is reconciled for each property: exact Sites approval and ads.txt status; Policy Center issues including Regulatory/TCF; and Privacy & Messaging / CMP configuration and consent signals.
- Do not request AdSense review, alter ad placement, Auto ads, consent scripts, CMP or account settings from repository evidence alone. A public ads.txt declaration or script in the source does not establish approval or live serving.
- Keep JSON Workspace complete, free, local-first and no-account. Do not implement paid persistence, paid continuity or collaboration upsells.
- Blueprint Atlas remains free in price intent but cannot distribute source/assets until rights-holder attestation, provenance and third-party licence/redistribution gates are satisfied.

Public privacy/legal copy remains held by S1′. Existing source-only audits are preparation, not approved public wording and not proof of account-side publisher compliance.

## 5. Evidence and execution restrictions

- No traffic, GSC, GA4, Bing performance, rankings, search-performance, ad reports, earnings or revenue data was accessed for this checkpoint.
- Do not weaken analytics consent to increase measured data.
- No paid SEO tool, paid link, paid promotion or spend.
- No manual Production deployment, DNS/Cloudflare configuration or publisher-account mutation was performed.
- A green CI, Preview, build or technical crawl is not proof of indexation, ranking, traffic or revenue.

## 6. Next execution order

1. Finish and record PR #547's existing exact-head Verify result; do not rerun or overlap it.
2. Recheck the source-backed existing-route queue on the resulting Main, selecting one cohesive product-quality batch only after confirming the defect remains current.
3. Maintain S1′ and all-free boundaries; leave AdSense blocked until owner-side compliance evidence is available.
4. Keep this checkpoint and Issue #64 aligned with the actual Main SHA, open PRs and exact validation evidence.

**Execution register:** [Issue #64](https://github.com/yqh-core/dev-tools/issues/64).
