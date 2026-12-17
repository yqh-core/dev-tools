# DigDevBox main-site SEO execution checkpoint — 2026-12-17

**Repository:** `yqh-core/dev-tools`  
**Checkpoint Main:** `071336d9673b6f91d832ab9dd3ebb32323c4aeea`  
**Scope:** DigDevBox main site only. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## Current release identity and evidence

- PR [#606](https://github.com/yqh-core/dev-tools/pull/606) was squash-merged on 2026-12-17 as `071336d9673b6f91d832ab9dd3ebb32323c4aeea`.
- Exact PR head `39e575409dbdb95050709c93942f8d79bd0cdd26): CI [#49854010117](https://github.com/yqh-core/dev-tools/actions/runs/49854010117) SUCCESS; independent Verify [#49854010094](https://github.com/yqh-core/dev-tools/actions/runs/49854010094) SUCCESS. Main Chromium validation included the existing htpasswd spec and completed 580 passed / 0 failed. Both CoderKit and API Studio Pages Preview deployments succeeded.
- PR #606 changed only the existing `/htpasswd-generator/` route, its existing E2E spec, a source-backed acceptance record, and the dated engineering-session note. It removes the public preset `admin / myPassword`, starts with empty credential fields, fails closed when credentials are omitted, masks both password-entry fields, and reuses the existing rejection-sampling helper for APR1 salt characters.
- Post-merge CI workflow [#49976263078](https://github.com/yqh-core/dev-tools/actions/runs/49976263078) and Verify workflow [#49976263184](https://github.com/yqh-core/dev-tools/actions/runs/49976263184) completed SUCCESS. Verify's aggregate Build succeeded; Main/API Studio validation lanes were skipped by the repository's exact-tree reuse classifier because the exact PR head had already passed their validation.
- Post-merge Production SEO smoke [#49976378270](https://github.com/yqh-core/dev-tools/actions/runs/49976378270) and Production crawl audit [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328) were still in the deployment-identity wait / crawl pipeline when this checkpoint was written. Do not mark the new Main as Production-verified until those workflows reach terminal SUCCESS and the exact deployed application identity is recorded.
- Last verified Production marker before PR #606 remains `48c6a6780732d19478db77d46b1fb8301f4abf1e`, proven for application Main `9543792c4444ab3e7972369012db07ebea3dd672`. This older evidence does not prove that `071336d` is live.
- The previous Production crawl [#49797518016](https://github.com/yqh-core/dev-tools/actions/runs/49797518016) observed 260 URLs, 257 HTTP 200, zero 404, zero redirect hops, three crawler transport timeouts, zero accepted false positives and 26 out-of-scope links skipped. Those three timeouts remain transport observations, not confirmed page failures. Do not repeat the crawl merely to produce a newer timestamp.

## SEO system baseline and protected boundaries

The existing source-of-truth and release safeguards remain:

- 121 tool routes; 121 English and 121 Chinese guide records; 116 primary keyword records plus five intentional aliases.
- The previously verified Sitemap contains 206 URLs. Treat this as a dated repository baseline, not a count of indexed URLs.
- Guide novelty threshold: at least 30% distinct content contribution under the established evaluator.
- English-first, single-URL indexation remains active. Chinese UI/runtime strings do not create a separately indexable Chinese URL set.
- S1–S12 and S1′ public-copy freeze remains active. No titles, H1s, descriptions, About, FAQ, Privacy Policy or protected guide copy were changed.
- Keep route, keyword, cluster, canonical, robots, prerender and Sitemap registries as single sources of truth. No thin/near-duplicate routes, synonym/translation page multiplication, or guide-count targets.

## Google Search Central review — 2026-12-17

Official guidance reviewed on this date:

- Search Essentials: https://developers.google.com/search/docs/essentials
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Ranking systems and user-first principles: https://developers.google.com/search/docs/ranking/principles-for-ranking-results

Application to DigDevBox:

1. Prioritize real task completion, correctness, precise limitations and safe failure behavior over adding pages. The htpasswd fix is an example of a defensible existing-page improvement: it removes a deployable predictable credential rather than changing copy to target more queries.
2. Keep navigation and contextual links as real, descriptive `<a href>` links. Only add a link when it is a genuine next step in the visitor's task; do not fill standalone-tool related blocks with arbitrary links.
3. New guides or URLs require an independent user task, a distinct search-result intent, a real implemented capability, source-backed examples and a recorded canonical/keyword/cannibalization decision. The 30% novelty gate remains a minimum quality guard, not a publishing quota.
4. Avoid scaled low-value pages, doorway patterns, misleading functionality, fake reviews, keyword repetition and claims unsupported by current product source or tests.
5. Technical crawl success is a gate, not proof of Google crawling, indexing, ranking, clicks or revenue. Keep those evidence layers separate.

## Commercialisation status

- Owner's all-free decision remains authoritative: no paid tiers, subscriptions, paywalls, paid quotas, paid downloads, checkout, account upgrades, B2B/team entitlements or hosted-storage upsells.
- Google organic Search is the acquisition path; it does not itself pay publishers. AdSense is the intended revenue mechanism only after each property independently qualifies and the owner-side approval/policy/consent state is verified.
- AdSense Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN until current owner-side evidence is recorded for Sites approval and ads.txt, Policy Center (including Regulatory/TCF issues), and Privacy & Messaging / certified CMP configuration. No review request, ad placement, Auto ads, account or CMP setting was changed.
- The analytics consent flow is not an advertising CMP. Keep analytics consent, AdSense consent and tool-data processing as distinct systems.
- Source audits found that broad public statements such as “nothing is stored” or “all tools are local-only” cannot be safely published from the available evidence. The 121-route inventory and selected runtime review do not yet establish every transitive dependency or Cloudflare/provider retention behavior. Public About/FAQ/Privacy wording remains held by S1′; do not publish piecemeal copy changes.
- Blueprint Atlas, DigImg and other properties remain outside this repository execution scope.

## Backlog deduplication confirmed against current Main

The older branch `seo/yaml-json-integer-integrity-2026-12-15` is stale and must not be revived or merged. Its change is already in Main:

- PR [#586](https://github.com/yqh-core/dev-tools/pull/586) merged the shared YAML-to-JSON integer-preservation helper and integrated it into the existing YAML-to-JSON tool and JSON Workspace Parse path. Current Main contains `src/utils/yaml-json-precision.ts`, its utility tests, the converter integration and the pipeline integration.
- PR [#594](https://github.com/yqh-core/dev-tools/pull/594) merged the JSON5 converter guard into the existing JSON-to-YAML, JSON-to-CSV and JSON-to-XML workflows.
- PR [#596](https://github.com/yqh-core/dev-tools/pull/596) merged signed 64-bit integer fidelity for the existing YAML-to-TOML converter; its merge is the historical Production marker `c8001df`, later superseded by the verified `48c6a67` Production marker.

These are completed existing-route correctness batches, not new work. The remaining stale branch is 16 commits ahead and 18 behind current Main, so it is not a valid integration candidate. Source and merge records take precedence over an old backlog label. Do not duplicate these changes or re-run their route suites without a new, separately reproduced defect.


## Current Google documentation deltas checked on 2026-12-17

Official change log: https://developers.google.com/search/updates

### Sitemap `lastmod` guidance (updated 2026-12-07)

Google's current XML Sitemap documentation says:
- `<lastmod>` is used only when consistently and verifiably accurate.
- It should describe the last significant update to that specific page; meaningful main-content, structured-data or on-page-link changes can qualify, while a copyright-year change does not.
- Date-only W3C Datetime values are allowed. When a time is present, a timezone offset is required.
- Google ignores `<priority>` and `<changefreq>`.
- A sitemap is a discovery hint, not a guarantee of crawl or indexing.

Current source finding: `scripts/build-seo.mjs::buildSitemap` emits each entry's absolute canonical `<loc>` and a `<changefreq>` value, but does not emit `<lastmod>`. This is **not a defect**: current route registries do not provide a verified per-page significant-modification timestamp. Do not add the build timestamp, current date, file mtime, or one shared timestamp as a substitute. Keep `lastmod` omitted until each relevant page family has an authoritative update source and tests prove that only significant page changes advance it. Do not describe `changefreq` as a Google crawl-frequency control or tune it for rankings.

Implementation reference: [Google Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), especially the XML sitemap notes.

### Other December updates and applicability

- **2026-12-11 UGC Fresh Data Program:** the changed eligibility examples concern forums and peer-to-peer Q&A platforms, including QAPage examples. DigDevBox is a task-focused utility site with no public forum/Q&A user-generated content in this scope. No program/application or QAPage structured data change is applicable; do not create a discussion layer merely to pursue a Search feature.
- **2026-12-07 sitemap protocol and multilingual guidance:** retain the existing root-level XML sitemap and the English-first single-URL indexation boundary. No separate language URL set or alternate-language sitemap is created until the requirements in `CONSTRAINTS.md` are met.
- **2026-12-01 ranking principles page:** Google's stated principles emphasize usefulness, relevance and trust across classic results and generative AI result surfaces. This supports the current product-first method; it does not justify adding AI-only copy, schema or pages, and it does not guarantee a ranking outcome.
- **2026-11-27 404 guidance:** preserve deliberate 404 behavior for genuinely retired or absent routes; do not redirect unrelated missing URLs to the homepage. Existing retired-route/indexing rules remain governed by the legacy registry and their acceptance tests.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- https://developers.google.com/search/docs/ranking/principles-for-ranking-results
- https://developers.google.com/search/docs/crawling-indexing/http-network-errors


## Next execution order

1. Close the post-merge Production identity, smoke and crawl evidence for `071336d`; update this checkpoint only with the exact reported SHA and terminal workflow outcomes. Do not manually deploy or alter Cloudflare/Pages settings.
2. Reconcile the remaining existing-route correctness candidates against current Main before implementation. A stale branch or a missing route-local E2E file is not sufficient evidence of a defect. Require a reproducible source-level correctness, security, accessibility, data-integrity or failure/retry problem.
3. Continue route discovery and product-task quality improvements using existing route/keyword/cluster registries. Preserve frozen editorial copy, and add no URL unless all distinct-intent and product-value gates pass.
4. Keep the all-free product path. Resolve AdSense only when owner-side account evidence is supplied; until then, continue product trust and organic acquisition engineering without changing ad or consent settings.

## Unchanged scope and authorization

No production deployment was initiated manually. No DNS, Cloudflare, Pages, Worker, billing, runner, account, AdSense, CMP, consent, analytics, public-copy, route registry, keyword map, canonical, robots, Sitemap or locale setting was changed by this checkpoint. No paid spend was incurred. Repository implementation and PR integration remain within the owner's delegated main-site SEO scope; external production/account actions remain separately gated.
