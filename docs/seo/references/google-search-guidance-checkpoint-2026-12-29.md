# Google Search guidance checkpoint — 2026-12-29

**Scope:** DigDevBox Main (yqh-core/dev-tools) only. This is a documentation checkpoint, not a claim of ranking, indexing, traffic, or revenue improvement.

## Current Google guidance checked

Sources checked on 2026-12-29:
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Maintaining your website's SEO](https://developers.google.com/search/docs/fundamentals/get-started)
- [Google Search documentation updates](https://developers.google.com/search/updates)
- [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)
- [Google Search Central Community: indexing and ranking FAQ](https://support.google.com/webmasters/community-guide/368537385)
- [Community guide: how Google finds pages](https://support.google.com/webmasters/community-guide/340064456)

### Changes and implications

1. **Core SEO fundamentals remain the same.** The latest Starter Guide emphasizes helping people find and evaluate useful content, descriptive URLs, discoverability through links, and realistic expectations: changes may take hours to months, and no change guarantees a ranking or indexing outcome.
2. **JavaScript rendering is a pipeline, not a single HTTP check.** Google documents crawling, rendering, and indexing as distinct phases. A 200 response is not proof that meaningful content was rendered or selected for indexing. Keep the existing pre-rendered HTML, source metadata, crawlable anchors, and browser/Googlebot parity checks.
3. **Canonical and sitemap signals must agree with the site architecture.** Use consistent absolute self-canonicals for indexable pages, align sitemap entries with canonical/indexability rules, and keep internal links pointed at preferred URLs. A sitemap supports discovery; it does not force crawling, indexing, or ranking.
4. **Useful content is the differentiator after technical eligibility.** Avoid expanding thin near-duplicate pages or padding guide word counts. Continue the existing 30% guide-novelty safeguard as an internal quality control, not as a Google ranking factor. Each guide must answer an independent task with accurate, reproducible examples and link to the relevant tool.
5. **AI search does not justify a parallel SEO system.** Google's AI optimization guidance continues to direct site owners toward ordinary SEO fundamentals, helpful content, page experience, and reducing duplication. Do not add speculative AI schema, llms.txt, or bulk-generated citation bait.
6. **Recent documentation updates are clarifications, not a reason to create parallel SEO systems.** The December 7 sitemap update clarifies accurate `lastmod` handling and XML authoring; the December 2 update consolidates AI-feature documentation into the AI optimization guide. October updates also clarify user-generated spam prevention, crawlable URL structures, and search-sharing controls. None justifies relaxing DigDevBox's frozen URL, metadata, or copy architecture.

Community discussions are useful diagnostic context, not authoritative ranking rules. Recent examples reinforce two different states: (1) “Discovered - currently not indexed” means the URL is known but has not yet been crawled, so page-specific content cannot yet be judged; the Dec 12, 2026 thread points to crawl prioritization rather than a per-page error. (2) “Crawled - currently not indexed” means the page was fetched but not selected for indexing; the Dec 25, 2026 discussion highlights insufficient unique value and templated/overlapping content as possible causes even when technical fetch checks are clean. These are case-specific expert/community observations, not a diagnosis of DigDevBox. Preserve the current guide novelty safeguard, avoid thin/near-duplicate page expansion, and improve task completion/original examples only where evidence supports it. Sources: https://support.google.com/webmasters/thread/481090923/persistent-indexing-issues-despite-correct-sitemap-robots-txt-canonical-and-http-200-responses?hl=en ; https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december?hl=en-GB ; https://support.google.com/webmasters/community-guide/354590602/why-isn-t-google-indexing-pages-in-discovered-currently-not-indexed-status?hl=en-gb. Treat each case as an anecdote; do not generalize it into a site-specific diagnosis.

### Sitemap freshness and `lastmod` (Search Central update: 2026-12-07)

Google's current sitemap documentation says `<lastmod>` is optional and is used only when it is consistently and verifiably accurate. It should represent the last significant page update, not a build or deploy timestamp. A date-only value is valid; if a time is included, it must include a timezone offset. The current `scripts/build-seo.mjs` generator intentionally emits no `<lastmod>`; keep that behavior rather than inventing timestamps. Google also ignores `<priority>` and `<changefreq>`. Source: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap (last updated 2026-12-07 UTC).

## DigDevBox implementation decisions

- Preserve the current 121 canonical tool-route architecture, 116 primary keyword records plus five intentional aliases, existing route/keyword registries, prerendering, title-lock checks, canonical/Sitemap gates, and contextual internal links.
- Preserve S1–S12 and S1′ freeze. No public copy, title, H1, meta, FAQ, guide, locale, URL, canonical, or Sitemap expansion is authorized by this research note.
- Continue source-backed existing-route correctness and usability improvements. Product correctness, keyboard/mobile behavior, error/recovery states, privacy disclosures, and task completion are user-value work, not a substitute for editorial uniqueness.
- Keep all user-facing features free and local-first. No paywall, paid tier, paid SEO tool, purchased links, or paid promotion.
- Do not access GSC, GA4, traffic, ranking, search-volume, ad-performance, or revenue data for this checkpoint.

## Current engineering status at checkpoint

- Production marker-parity issue #622 is closed for its scoped acceptance after Post-deploy SEO Smoke #52335555227 passed the normal-browser/Googlebot marker checks across 32 priority pages, including /http-headers/. The historical serving-layer cause remains unknown.
- The same smoke run's Production homepage visual suite passed 8/8.
- Main-only production crawl #52335555095 and its downstream quality gate completed SUCCESS: 260 URLs crawled, 260 HTTP 200, zero 404s, redirects, crawler transport errors or accepted false positives; 26 out-of-scope links skipped. All indexable pages had title, meta description and canonical; two expected noindex pages were excluded from on-page checks. This is technical crawl evidence, not Google indexing evidence.
- P0-F Regex Tester correctness work remains in [PR #682](https://github.com/yqh-core/dev-tools/pull/682), head `cc762bb03daea23291e45b1592a267f15ee74e2d`. CI #52337436220 passed; Verify #52337436121 was CANCELLED. The branch is based on `0ffb3ea`, behind current Main `74ac77b`; do not merge or reuse the old Verify. Transplant the scoped changes to current Main, then require fresh exact-head CI/Verify/Build and applicable Preview before merge. Keep Draft until accepted.
- The current-Main WSL2 runbook, README reconciliation and Search Central notes are consolidated in [PR #685](https://github.com/yqh-core/dev-tools/pull/685). The latest documentation commits supersede earlier cancelled or in-progress checks; only checks attached to the final PR head may be used for acceptance. No local WSL execution is claimed. The runbook does not register or reroute a runner.
- Main-only crawl #52335555095 is complete and passed its downstream quality gate. The DigImg WSL runner `digimg-wsl2-01` remains scoped to private `yqh-core/digimg`; do not reuse it for public `dev-tools`. WSL local execution can provide owner-side validation, but it does not create a GitHub check or bypass GitHub REST/GraphQL API rate limits, secondary rate limits, artifact/storage quotas or repository/service restrictions. The public `dev-tools` repository's standard GitHub-hosted Actions runners are free under GitHub's public-repository policy; WSL is an optional local path, not a necessary workaround for included Actions compute.

## Next execution order

1. Review the single P0-F implementation in PR #682; keep Draft until current-base exact-head CI, Verify, Build and applicable Preview are terminal and successful.
2. After merge, verify post-merge Main CI/Verify and the relevant deployment identity before claiming Production acceptance.
3. Continue the next source-backed existing-route product correctness batch only after the P0-F release gates are satisfied.
4. Maintain one SEO plan and one evidence ledger. Reconcile Issue #64 and the existing operating model rather than opening parallel plans.
5. Consider copy/guide changes only after formal S1′ clearance. Keep the existing route architecture and avoid low-value page expansion.

## Evidence labels

- **VERIFIED:** GitHub issue/PR/workflow evidence explicitly listed above.
- **RECOMMENDATION:** implementation order and policy implications.
- **UNKNOWN:** historical Production serving-layer cause; Google indexing/ranking outcomes; WSL local execution unless separately recorded.
- **NOT ACCESSED:** traffic, GSC, GA4, ranking, search volume, ad performance, and revenue.

---
Last checked: 2026-12-29 (Asia/Tokyo). Current Main: `74ac77b88ec7acbc841a7ad031de5f67ba33f027`. Main CI #52337426425 and Verify #52337426582: SUCCESS.