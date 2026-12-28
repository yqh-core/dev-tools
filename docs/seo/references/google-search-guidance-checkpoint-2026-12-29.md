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
6. **Recent documentation updates are mostly clarifications and consolidation.** The updates log records October 2026 clarifications on user-generated spam prevention, crawlable URL structures, and search-sharing controls, plus the December 2 consolidation of AI-feature documentation into the AI optimization guide. No change justifies relaxing DigDevBox's frozen URL, metadata, or copy architecture.

Community discussions are useful diagnostic context, not authoritative ranking rules. Recent threads repeatedly distinguish successful fetching from rendering/index selection and caution against repeated indexing requests. Treat each case as an anecdote; do not generalize it into a site-specific diagnosis.

## DigDevBox implementation decisions

- Preserve the current 121 canonical tool-route architecture, 116 primary keyword records plus five intentional aliases, existing route/keyword registries, prerendering, title-lock checks, canonical/Sitemap gates, and contextual internal links.
- Preserve S1–S12 and S1′ freeze. No public copy, title, H1, meta, FAQ, guide, locale, URL, canonical, or Sitemap expansion is authorized by this research note.
- Continue source-backed existing-route correctness and usability improvements. Product correctness, keyboard/mobile behavior, error/recovery states, privacy disclosures, and task completion are user-value work, not a substitute for editorial uniqueness.
- Keep all user-facing features free and local-first. No paywall, paid tier, paid SEO tool, purchased links, or paid promotion.
- Do not access GSC, GA4, traffic, ranking, search-volume, ad-performance, or revenue data for this checkpoint.

## Current engineering status at checkpoint

- Production marker-parity issue #622 is closed for its scoped acceptance after Post-deploy SEO Smoke #52335555227 passed the normal-browser/Googlebot marker checks across 32 priority pages, including /http-headers/. The historical serving-layer cause remains unknown.
- The same smoke run's Production homepage visual suite passed 8/8.
- Main-only production crawl #52322998438 and its quality gate reported 260/260 HTTP 200, zero 404s, zero redirects; 198 indexable HTML rows had title, meta description, and H1. This is technical crawl evidence, not Google indexing evidence.
- P0-F Regex Tester correctness work is represented by current-Main Draft PRs #681 and #682. They must not be merged based on historical/stale checks. PR #682's own description says it needs fresh exact-head CI, Verify, Build, and applicable Preview checks. Reconcile overlap between #681 and #682 before accepting either; do not merge duplicate implementations.
- WSL2 local validation documentation is being carried forward in PR #680. The runbook is not proof that local WSL execution occurred, and it does not register or reroute a GitHub Actions runner. Keep repository-scoped runner contexts separate.
- The separate Main-only crawl and other currently running checks must be inspected at their terminal state before claiming completion; do not dispatch duplicate workflows or retry blocked billing-dependent checks.

## Next execution order

1. Resolve the P0-F PR overlap and review the actual source/test diff; keep the Draft state until exact-head checks and applicable previews are terminal and successful.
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
Last checked: 2026-12-29 (Asia/Tokyo).