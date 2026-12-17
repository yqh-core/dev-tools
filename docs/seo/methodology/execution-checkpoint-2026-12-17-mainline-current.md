# DigDevBox main-site SEO execution checkpoint — 2026-12-17

**Repository:** `yqh-core/dev-tools`  
**Current Main:** `9afef01cb8bcc0803a428f81919ef2ff628c07ed` (PR #615 merged).  
**Current Production-deployed application revision:** `9afef01cb8bcc0803a428f81919ef2ff628c07ed` (PR #615; exact deploy and post-deploy smoke SUCCESS). **Last fully accepted Production SEO crawl baseline:** `091167d688352aea7a1b7d8b5af9dcee62ab8708` (PR #610; full crawl + quality gate SUCCESS).  
**Scope:** DigDevBox Main only. No traffic, GSC, GA4, Bing performance, rankings, ad-performance, earnings or revenue data accessed.

## Latest continuation — PR #615 merged (2026-12-17)

### Existing-route correction
- PR [#615](https://github.com/yqh-core/dev-tools/pull/615) fixes a source-confirmed behavior defect on the existing `/list-converter/` route: optional trim previously ran after duplicate removal and sorting.
- The model now trims immediately after splitting, removes empty normalized lines, then applies existing dedupe/reverse/sort operations. With Trim disabled, whitespace remains significant.
- Unit tests cover trim-aware duplicate removal, normalized alphabetical ordering and trim-disabled compatibility. The existing List Converter Chromium spec now covers mixed-whitespace duplicates and sorting with leading spaces; existing responsive artifacts remain in the same Main Verify lane.
- No URL, page, guide, keyword-map entry, title, H1, description, canonical, robots, Sitemap, locale, internal link or protected public copy changed. S1–S12 and S1′ remain frozen.

### Exact validation and integration
- Exact PR head: `de27a7e22ad9d52218454fd29d53e8f2c5b7f87e`.
- PR CI [#50065301500](https://github.com/yqh-core/dev-tools/actions/runs/50065301500): **SUCCESS**.
- Independent Main Verify [#50065301468](https://github.com/yqh-core/dev-tools/actions/runs/50065301468): **SUCCESS**, including Main Chromium E2E, responsive screenshot/artifact validation and Aggregate Build.
- Exact-head Cloudflare Pages Preview checks: CoderKit **SUCCESS** and API Studio **SUCCESS**.
- PR squash-merged to Main as [`9afef01cb8bcc0803a428f81919ef2ff628c07ed`](https://github.com/yqh-core/dev-tools/commit/9afef01cb8bcc0803a428f81919ef2ff628c07ed).
- Post-merge Main exact-tree reuse: CI classifier success; Verify classifier success; aggregate Build **SUCCESS**. Main application validation was safely reused from the exact successful PR-head check; API Studio validation was skipped because no API Studio paths changed.

### Production release verification — deployed + Smoke SUCCESS; fresh crawl gate FAILED on one asset 404
- Exact Cloudflare Git deployment identity is now confirmed by the deployment-wait job in the Production crawl workflow.
- Post-deploy SEO smoke [#50068905880](https://github.com/yqh-core/dev-tools/actions/runs/50068905880): terminal **SUCCESS**. Both `production-smoke` and `production-homepage-visual` jobs passed. The checks covered the deployed crawler-facing pages / build identity, Unit Converter SI/IEC notation and EN/ZH interactions, Crontab five-field behavior, HTTP Status Checker route and mocked journeys, Random Port Generator production assets and Generate/Refresh/Copy journeys, enforcing-only Production CSP, plus live homepage screenshots at 320 / 360 / 390 / 1440px.
- Post-deploy SEO smoke [#50068905880](https://github.com/yqh-core/dev-tools/actions/runs/50068905880): terminal **SUCCESS** on Main `9afef01`; both the crawler-facing / build-identity / route / CSP job and live homepage visual/browser job passed. Coverage includes Unit Converter SI/IEC and EN/ZH, Crontab five-field behavior, HTTP Status Checker, Random Port Generator production assets and Generate/Refresh/Copy, enforcing-only Production CSP, and homepage artifacts at 320 / 360 / 390 / 1440px.
- Production SEO crawl [#50068905671](https://github.com/yqh-core/dev-tools/actions/runs/50068905671): deployment wait and Main crawl job **SUCCESS**; artifact `seo-crawl-main` ID `17124855503` (168,292 bytes). The downstream Main growth-site quality gate [job #154364420312](https://github.com/yqh-core/dev-tools/actions/runs/50068905671/job/154364420312) completed **FAILURE**.
- Exact crawler evidence: 260 URLs, HTTP 200 = 259, HTTP 404 = 1; zero redirect hops, zero crawler transport errors, zero accepted false positives, 26 out-of-scope skipped. The 404 is the first-party JS asset `/assets/index-5ff49051.js`, discovered from the HTTP-200 document `/ipv4-subnet-calculator/`. The route guide also returned HTTP 200. This is not evidence that the page URL itself is 404 or that Google classifies it as a soft 404.
- Track the finding in [Issue #617](https://github.com/yqh-core/dev-tools/issues/617). Focused [PR #618](https://github.com/yqh-core/dev-tools/pull/618) adds response-level same-origin JS/CSS failure capture and the existing IPv4 calculations / invalid-input / next-previous / 320px journeys to the exact Production browser suite. Root cause remains **UNKNOWN**; the crawl gate is not weakened and no cache/Cloudflare change is justified by the present evidence.
- **Last fully accepted Production SEO crawl baseline:** `091167d688352aea7a1b7d8b5af9dcee62ab8708` (PR #610; crawl/quality gate #50054002956 SUCCESS: 260/260 HTTP 200, zero 404, redirect hops and crawler transport errors; 29 out-of-scope links skipped). This is the last accepted whole-site crawl, not the current deployed application revision.
- Do not claim fresh Main Production SEO acceptance until PR #618's exact-head gates pass, the Production IPv4 browser asset/task suite passes on the exact deployed Main SHA, and a fresh Main Production crawl + downstream quality gate completes SUCCESS with no untriaged first-party asset 404.

## SEO architecture and release boundaries
- Preserve 121 tool routes, 121 EN + 121 ZH guide records, 116 primary keyword records + 5 intentional aliases, the 30% guide-novelty floor and the last verified 206-URL Sitemap baseline.
- Preserve the English-first single-URL indexation model and S1–S12 / S1′ protected-copy freeze. No route expansion, near-duplicate guides, parallel keyword registry, locale/hreflang expansion or protected copy edits.
- Prioritize existing-route task correctness, first-response/rendered canonical integrity, indexability and technical release evidence; technical crawl success is not proof of Google indexing, ranking, traffic or revenue.

## Commercialization state
- All user-facing features remain free/local-first. Organic Search is the acquisition channel; AdSense is the intended publisher-revenue path only after property-specific approval, policy and consent readiness.
- Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains **BLOCKED / UNKNOWN** pending owner-side Sites approval (exact status separately from ads.txt), Site detail / Policy Center issues including Regulatory/TCF, and Privacy & Messaging / Google-certified CMP evidence. GA4 analytics consent is not advertising consent.
- No review request, ad placement, Auto ads, publisher-account, CMP, consent, payment, DNS, Cloudflare, Pages, Worker or Production setting changed.

No traffic, GSC, GA4, Bing performance, ranking, ad-performance, earnings or revenue data was accessed.

---

## Continuation — Mainline after PR #610 (2026-12-17)

This is the newest Mainline state and supersedes the earlier #609 release pointer below.

### PR #610 merge and exact validation

- **Current Main:** `091167d688352aea7a1b7d8b5af9dcee62ab8708`, squash-merged from [PR #610](https://github.com/yqh-core/dev-tools/pull/610).
- The existing Percentage Calculator now preserves mathematically representable outputs across subnormal and extreme finite inputs, avoiding intermediate underflow/overflow while maintaining ordinary-range operation order and formatting. The shared helper is used by the primary UI and batch flow. Genuinely out-of-range final results remain rejected.
- Exact-head CI [#50051484016](https://github.com/yqh-core/dev-tools/actions/runs/50051484016) and independent Verify [#50051484067](https://github.com/yqh-core/dev-tools/actions/runs/50051484067) completed **SUCCESS** on exact PR head `19d913d63c83f999ab42eabba1cb50ee1f8cf01d`. Main Chromium validation, typecheck/build, artifact checks and both CoderKit / API Studio Pages Previews succeeded.
- Post-merge Main CI [#50053929528](https://github.com/yqh-core/dev-tools/actions/runs/50053929528) and Verify [#50053929865](https://github.com/yqh-core/dev-tools/actions/runs/50053929865) completed **SUCCESS**.
- Production Main smoke [#50054003254](https://github.com/yqh-core/dev-tools/actions/runs/50054003254) and the fresh SEO production crawl [#50054002956](https://github.com/yqh-core/dev-tools/actions/runs/50054002956) were still waiting for the exact Cloudflare deployment at this checkpoint. No Production deployment, live app behavior or new crawl quality-gate pass is claimed yet. API Studio Production smoke run #50054002849 completed, with its product smoke skipped because API Studio was outside the change scope.

### Google Search Central — December 15 JavaScript / noindex clarification

Google's December 15, 2026 documentation update clarifies that Google may skip page rendering and JavaScript execution after it encounters a `noindex` directive. The behavior of attempting to remove the source-level directive with JavaScript is not well-defined and may change. For pages that should be indexed, do not emit `noindex` in the original HTML and expect hydration to reverse it.

**DigDevBox source audit — VERIFIED on current Main:**

- `src/seo/routes.ts` registers `/api-studio` as an `APP_ROUTE` with `robots: 'noindex,follow'`. It is an application workspace, not an SEO landing page, and is deliberately omitted from the Sitemap.
- `scripts/build-seo.mjs` generates the app-shell initial HTML with `<meta name="robots" content="noindex,follow" />` in the head.
- The same build script checks the emitted HTML string for that exact robots tag, rejects any canonical or hreflang tag on the app shell, and rejects it if its canonical URL appears in Sitemap entries.
- Normal public static/tool/guide routes follow the separate prerender path; their content, metadata and canonical are emitted in the initial HTML rather than relying on JavaScript to reverse an initial noindex.
- No application change was required: the existing noindex distinction is intentional and matches Google's updated guidance. The next production smoke/crawl on Main `091167d` remains pending, so source-level correctness is not being represented as live Production verification.

Official sources:
- https://developers.google.com/search/updates (December 15, 2026 change log)
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag

### Google Search Central — December 17 JavaScript canonicalization best practices

Google's December 17, 2026 documentation update says canonicalization happens before and after rendering. The recommended pattern is to set the same canonical URL in the original HTML and rendered HTML. If the canonical cannot be provided in the original HTML, omit it there rather than initially declaring a different canonical and changing it after JavaScript runs. Google warns that multiple/conflicting canonical annotations can lead to unexpected results.

**DigDevBox source audit — VERIFIED against current Main `091167d`:**

- `src/seo/use-page-seo.ts` derives canonical with the shared `canonicalUrl(path)` helper and declares it through `useHead`. This is used by static pages and guide articles; the tool SEO skeleton uses the same helper.
- `src/entry-server.ts` renders these page components with Vue SSR and collects head output with `renderHeadToString`, so the canonical is part of the pre-rendered head.
- `scripts/build-seo.mjs` injects that SSR head into the original HTML template, requires exactly one canonical element, and checks that it self-references the registered route's canonical URL.
- The hydrated tool layout `src/layouts/tool.layout.vue` derives its canonical from the current normalized route through the same `canonicalUrl(toolPath.value)` helper. The helper applies the existing trailing-slash convention. This keeps the client-rendered canonical consistent with the SSR value instead of switching to another URL.
- The `/api-studio/` application shell remains a separate intentional non-indexable surface: source-level `noindex,follow`, no canonical/hreflang, and no Sitemap membership. It is not an indexable landing page and is excluded from this canonical self-reference rule.

**Disposition:** current implementation already follows the clarified guidance. No route registry, canonical policy, rendering path or public page copy was changed. The source audit is not a substitute for the still-pending exact Main Production smoke/crawl on `091167d`.

Official sources:
- https://developers.google.com/search/updates (December 17, 2026)
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

### Active documentation PR #612

- [PR #612](https://github.com/yqh-core/dev-tools/pull/612) remains documentation-only and changes only the SEO README, this execution checkpoint and the dated engineering-session log.
- Its branch has been synchronized with current Main `091167d` using a non-force merge commit; no application source or public page copy is included.
- The synchronization and final Google-guidance update trigger fresh exact-head CI / Verify. Earlier results for superseded branch heads are not reusable. Merge only after the current head's CI and independent Verify are terminal SUCCESS and mergeability is rechecked.

## Continuation — Mainline after PR #609 (2026-12-17)

This addendum supersedes the earlier 071336d current-release snapshot above. Older acceptance records below remain historical evidence and are not reclassified.

### Current Main / Production revision

- **Application-source Main:** fed3a71df3fdce8c1ea011e0fe8797ae19075d33, merged by [PR #609](https://github.com/yqh-core/dev-tools/pull/609).
- PR #609 addresses avoidable intermediate overflow in the existing Unit Converter's linear conversions by applying direct source/destination ratios. It changes no route, SEO metadata, guide, keyword record, canonical, robots, Sitemap, public copy or locale behavior.
- Post-merge Main CI [#50045361097](https://github.com/yqh-core/dev-tools/actions/runs/50045361097) and independent Verify [#50045361055](https://github.com/yqh-core/dev-tools/actions/runs/50045361055) completed **SUCCESS**. Production Smoke [#50045420446](https://github.com/yqh-core/dev-tools/actions/runs/50045420446) completed **SUCCESS** for the exact fed3a71 deployed revision.
- **Production crawl status is not a quality-gate pass:** [run #50045420387](https://github.com/yqh-core/dev-tools/actions/runs/50045420387) attempt 1 uploaded a 278-byte partial artifact after an intermittent hashed asset 404. The retried Main crawl then completed and generated a 167,653-byte report whose payload had 260 URLs, 260 HTTP 200, zero 404 rows and zero redirect rows. The quality-gate job nevertheless downloaded the stale first artifact and failed with missing reports/main.json. Do not call the overall workflow successful or infer a persistent production 404 from the first transient attempt.

### PR #611 post-merge release follow-through

- Main is now `ffb47f3c213882c72f37a914d84140f238a735ea`; the merge is workflow-control + acceptance documentation only, not an application-source change.
- Post-merge Main CI [#50051252884](https://github.com/yqh-core/dev-tools/actions/runs/50051252884) and independent Verify [#50051252767](https://github.com/yqh-core/dev-tools/actions/runs/50051252767) completed **SUCCESS**.
- Post-deploy SEO smoke [#50051342644](https://github.com/yqh-core/dev-tools/actions/runs/50051342644) and API Studio smoke [#50051342612](https://github.com/yqh-core/dev-tools/actions/runs/50051342612) completed **SUCCESS**.
- Automatic Production SEO crawl [#50051342636](https://github.com/yqh-core/dev-tools/actions/runs/50051342636), including the downstream quality-gate job, completed **SUCCESS** after the gate downloaded the final overwritten artifact (168,856 bytes). Exact gate output: 260 URLs; HTTP 200 = 260; 404 = 0; redirect hops = 0; crawler transport errors = 0; accepted false positives = 0; 41 out-of-scope links skipped. Direct Brotli probes, hashed-asset cache checks and legacy archive noindex checks all passed. This is production technical crawl evidence only, not Google indexation/ranking/traffic evidence.

### Active exact-head work

| PR | Scope | Exact current head / merge | Base relation | Validation at this checkpoint | Disposition |
|---|---|---|---|---|---|
| [#611](https://github.com/yqh-core/dev-tools/pull/611) | Replace an incomplete same-run SEO crawl artifact after a rerun. | fa6b1f3f62d9591346e562e02694ff859c3bcb14 → merged as ffb47f3c213882c72f37a914d84140f238a735ea | Merged to Main | Exact-head CI + Verify and post-merge Main CI + Verify **SUCCESS**; post-deploy SEO smoke #50051342644 and API Studio smoke #50051342612 **SUCCESS**. | Merged; Production crawl #50051342636 and quality gate **SUCCESS**: 260/260 HTTP 200; zero 404, redirects, crawl transport errors and accepted false positives; 41 out-of-scope links skipped. Final artifact 168,856 bytes. |
| [#610](https://github.com/yqh-core/dev-tools/pull/610) | Preserve representable extreme/subnormal Percentage Calculator arithmetic on the existing route. | 19d913d63c83f999ab42eabba1cb50ee1f8cf01d → merged as 091167d688352aea7a1b7d8b5af9dcee62ab8708 | Merged to Main | Exact-head CI #50051484016 + Verify #50051484067, Main Chromium, artifact checks and both Pages Previews **SUCCESS**; post-merge CI #50053929528 + Verify #50053929865 **SUCCESS**. | Merged; Production Main smoke #50054003254 and SEO crawl #50054002956 were awaiting exact deployment at latest checkpoint. |
| [#612](https://github.com/yqh-core/dev-tools/pull/612) | Reconcile SEO continuity README, mainline checkpoint and engineering-session record. | Current PR head after sync to 091167d | Current Main | Branch was synchronized after PR #610; final Dec 15 noindex/JS guidance and PR #610 merge status added. Fresh exact-head CI / Verify are required; superseded runs are not reused. | Open; docs-only, exact-head CI + Verify required before merge. |

Both PR branches compare as 0 commits behind current Main. Their changed paths remain limited to the two existing route/workflow areas and acceptance notes; they do not alter the protected SEO surface.

### SEO and product interpretation

- Preserve the existing 121-route / 121 EN + 121 ZH guide registry, 116 primary keyword records + 5 intentional aliases, 206-URL dated Sitemap baseline, 30% guide novelty rule, English-first single-URL indexation and S1–S12/S1′ page-copy freeze.
- The current useful work is task integrity and evidence reliability: numeric fidelity in existing tools and truthful Production crawl artifacts. This supports the actual utility promise and avoids manufacturing new indexable pages.
- Google Search Central's current people-first guidance prioritizes original, trustworthy value and satisfying task outcomes. Its spam policy identifies large-scale low-value page generation and doorway-like near-duplicate pages as abuse patterns. Internal links should remain real crawlable anchors that help users move to a genuine next task.
- The 2026-12-07 Sitemap documentation update says lastmod is only used when consistently/verifiably accurate and refers to a significant page update; if a time is included, the value must include a W3C Datetime timezone offset. Keep omission where the build lacks an authoritative per-page significant-change timestamp. Do not substitute build time.
- The December 11 UGC Fresh Data / QAPage update concerns forum and Q&A platforms; the current tool catalog is not eligible merely by adopting that schema.

### Commercialisation boundary

- All products and user-facing capabilities remain free/local-first. No paid tier, checkout, paid API quota, account upgrade, cloud storage upsell, sponsored link or affiliate inventory is authorized.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until fresh owner-side Sites/ads.txt status, exact site-detail and Policy Center issues (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence are available. Repository access does not establish the owner's current AdSense account state. No review request, ad placement, Auto ads setting, publisher-account, CMP or consent change was made.
- Current Google AdSense public eligibility guidance expects a publisher to have its own original, high-quality and useful content, with clear site navigation and a good visitor experience. This supports the existing product-first / no-thin-pages approach; it does not make approval predictable or replace the actual Sites status. Sources: https://support.google.com/adsense/answer/9724 and https://support.google.com/adsense/answer/7299563.
- For personalized ads served to users in the EEA, UK or Switzerland, Google requires a Google-certified CMP integrated with IAB TCF. The certified-CMP list is updated by Google; the exact site configuration remains owner-side evidence. The current GA4 analytics consent code is not an advertising CMP. Source: https://support.google.com/adsense/answer/13554116.

- This execution did not inspect GSC, GA4, Bing performance, rankings, traffic, ad performance or earnings. No DNS, Cloudflare, Pages, Worker, production configuration, billing or runner setting was changed.

### Sources

- Google people-first content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google crawlable links guidance: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Google AdSense eligibility requirements: https://support.google.com/adsense/answer/9724
- Google AdSense page-readiness guidance: https://support.google.com/adsense/answer/7299563
- Google publisher CMP / IAB TCF requirements: https://support.google.com/adsense/answer/13554116
- Search Central documentation update log (Dec 7 and Dec 11, 2026): https://developers.google.com/search/updates
- Sitemap guidance last updated 2026-12-07: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

mance, ranking, ad-performance or revenue data accessed.

## Current release identity and evidence

- PR [#606](https://github.com/yqh-core/dev-tools/pull/606) was squash-merged on 2026-12-17 as `071336d9673b6f91d832ab9dd3ebb32323c4aeea`.
- Exact PR head `39e575409dbdb95050709c93942f8d79bd0cdd26`: CI [#49854010117](https://github.com/yqh-core/dev-tools/actions/runs/49854010117) SUCCESS; independent Verify [#49854010094](https://github.com/yqh-core/dev-tools/actions/runs/49854010094) SUCCESS. Main Chromium validation included the existing htpasswd spec and completed 580 passed / 0 failed. Both CoderKit and API Studio Pages Preview deployments succeeded.
- PR #606 changed only the existing `/htpasswd-generator/` route, its existing E2E spec, a source-backed acceptance record, and the dated engineering-session note. It removes the public preset `admin / myPassword`, starts with empty credential fields, fails closed when credentials are omitted, masks both password-entry fields, and reuses the existing rejection-sampling helper for APR1 salt characters.
- Post-merge CI workflow [#49976263078](https://github.com/yqh-core/dev-tools/actions/runs/49976263078) and Verify workflow [#49976263184](https://github.com/yqh-core/dev-tools/actions/runs/49976263184) completed SUCCESS. Verify's aggregate Build succeeded; Main/API Studio validation lanes were skipped by the repository's exact-tree reuse classifier because the exact PR head had already passed their validation.
- Post-merge Cloudflare Pages Production deployment completed for the exact Main commit `071336d9673b6f91d832ab9dd3ebb32323c4aeea`. The deployment wait log confirmed `Cloudflare Pages deployment succeeded for exact commit 071336d...`; the live homepage build marker then returned the same SHA and H1 `Tools for real developer tasks`.
- Production Smoke [#49976378270](https://github.com/yqh-core/dev-tools/actions/runs/49976378270): **SUCCESS**. Production SEO crawl [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328) and its quality-gate job: **SUCCESS**.
- **Verified Production application revision:** `071336d9673b6f91d832ab9dd3ebb32323c4aeea` (PR #606). The exact Cloudflare deployment and live homepage marker both match this revision; PR #606 is now deployed, not merely Preview-tested.
- **Latest Production crawl:** [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328), crawl job [#154048315265](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154048315265), quality gate job [#154050316794](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154050316794): **SUCCESS**. The gate recorded 260 URLs, 260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors, zero accepted false positives and 26 out-of-scope links skipped. SiteOne measured 130 ms average response, 188 ms P90 and 382 ms maximum for the crawl's requests.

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



## Production acceptance details and interpretation — 2026-12-17

### Browser and route smoke

The exact Production revision `071336d` passed:
- Homepage visual captures at 320, 360, 390 and 1440 CSS pixels.
- Unit Converter interactions in English and Chinese across 320–1440px, including the 14-category display and separate SI decimal / IEC binary notation.
- HTTP Status Checker mocked journeys in English and Chinese across 320–1440px.
- Random Port Generator production asset loading plus Generate / Refresh / exact clipboard Copy at desktop and 320px.
- Crontab Generator route, canonical and five-field Unix cron contract.
- Root canonical host, `robots.txt`, `sitemap.xml`, sampled legacy archive `noindex` headers, selected tool/guide pages and six unique 1200×630 route-specific social-card PNGs (all HTTP 200 with expected metadata).
- Production enforces the existing Content-Security-Policy; no Preview-only Report-Only CSP header leaked.

### Crawler diagnostics that must not be over-interpreted

- Five direct Cloudflare edge probes (homepage, `/tools/`, `/api-debugger/`, `/json-workspace/`, and `/guides/token-generator/`) each confirmed Brotli. In the same run, SiteOne's aggregate analyzer marked 251 HTML pages as not supporting Brotli. This is a **tool-vs-direct-probe discrepancy**, not a confirmed site-wide compression failure. Preserve the per-URL evidence; do not change Cloudflare compression or caching based on that aggregate warning alone.
- SiteOne reported 251 page-level warnings for wildcard `Access-Control-Allow-Origin` and 251 for its generic CSP-strength heuristic (502 warning records total). This is **not HTTP 502 status responses**: the crawl's 260 observed URLs all returned HTTP 200. The static-asset wildcard ACAO behavior and CSP threat-model constraints are already tracked in Issue [#195](https://github.com/yqh-core/dev-tools/issues/195). Do not add blanket CORS changes or relax CSP / `unsafe-eval` from a crawler warning.
- The analyzer also reported title lengths outside its suggested 10–60-character band (40 pages) and descriptions outside 50–160 characters (35 pages). These are SiteOne heuristics, not Google's mandatory character limits. Do not mass-rewrite protected S1–S12 / S1′ copy or chase arbitrary counts. Review a specific indexable page only when a concrete relevance, accuracy or snippet-quality issue is established.
- One form-label warning and two main-landmark warnings were reported in aggregate, without affected URL identities in the retained job log. They are not evidence that a named route is broken. No broad HTML/template change was made without route-level evidence.
- Two sampled pages lacked an `html lang` attribute; legacy noindex pages are part of this crawl sample. Do not change canonical indexable pages from this aggregate alone; inspect a specific route before action.

The aggregate SiteOne report's overall score was 9.2/10, with SEO 10/10, Performance 10/10 and Accessibility 9.2/10. These are crawler-tool scores, not Google ratings or ranking evidence. The repository's stricter production crawl quality gate passed independently of the generic analyzer warnings.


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

1. Keep `071336d` as the verified application/Production baseline. Do not repeat the 260-URL crawl just to refresh its date; trigger another Production crawl only after a material deployable source change or a specific release/incident question.
2. Reconcile the remaining existing-route correctness candidates against current Main before implementation. A stale branch or a missing route-local E2E file is not sufficient evidence of a defect. Require a reproducible source-level correctness, security, accessibility, data-integrity or failure/retry problem.
3. Continue route discovery and product-task quality improvements using existing route/keyword/cluster registries. Preserve frozen editorial copy, and add no URL unless all distinct-intent and product-value gates pass.
4. Keep the all-free product path. Resolve AdSense only when owner-side account evidence is supplied; until then, continue product trust and organic acquisition engineering without changing ad or consent settings.

## Unchanged scope and authorization

No production deployment was initiated manually. No DNS, Cloudflare, Pages, Worker, billing, runner, account, AdSense, CMP, consent, analytics, public-copy, route registry, keyword map, canonical, robots, Sitemap or locale setting was changed by this checkpoint. No paid spend was incurred. Repository implementation and PR integration remain within the owner's delegated main-site SEO scope; external production/account actions remain separately gated.
