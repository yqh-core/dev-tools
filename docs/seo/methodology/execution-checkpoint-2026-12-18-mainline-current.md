# DigDevBox Mainline execution checkpoint — 2026-12-18

**Repository:** yqh-core/dev-tools  
**唯一范围：** https://www.digdevbox.com/  
**Main docs HEAD (before PR #641 merge):** b806d53a47f0f607709edae13992ca6c9854fce0 (PR #640 merged)  
**Latest Main application / browser-test source:** 2f4420b7c65a84c46e75adb1442facf451f11a61 (PR #638 merged)  
**Last user-visible Production application marker:** 2f4420b7c65a84c46e75adb1442facf451f11a61 (PR #638; Production Smoke and Main-only crawl accepted)

## 1. Current delivery state

### Completed and accepted
- **Batch 0 Production acceptance:** Issues [#622](https://github.com/yqh-core/dev-tools/issues/622) and [#627](https://github.com/yqh-core/dev-tools/issues/627) are CLOSED under their respective evidence. Route-marker smoke, Phone Parser Production 6/6, fresh Main-only crawl, Production homepage visual 8/8 and 320/360/390/1440px geometry checks passed.
- **P0-A JSON Formatter:** PR #636 regression suite merged; PR #638 JSON5 parser line/column diagnostics merged. Exact PR-head checks and Main merge-SHA CI #50274180771 / Verify #50274180775 passed. This is not a claim of a dedicated JSON Formatter interaction assertion in Production.
- **P0-B JWT Parser:** PR #637 merged the null-claim display correction with regression coverage. Decode-only scope, no-signature-verification warning, signature segment display and no-token-in-request checks remain.
- **Production marker:** Smoke #50276139928 confirmed exact marker 2f4420b7; production-smoke and homepage visual lanes passed. Main-only crawl #50276140185 passed deployment wait, Crawl Main and quality gate: 260/260 HTTP 200, zero 404, redirect hops, crawler transport errors or accepted false positives; 26 out-of-scope links skipped. This is technical release evidence, not organic search performance.

### Single active product-code batch — P0-C
[PR #641](https://github.com/yqh-core/dev-tools/pull/641) — Password Generator and UUID v1 correctness:
- Password character alphabet is de-duplicated at construction and sampling boundaries; every output position is independently sampled via the existing Web Crypto + rejection-sampling helper.
- UUID v1 delegates to locked uuid@9.0.0 default browser RNG rather than injecting Math.random-derived node/timestamp values; browser tests assert no Math.random use, UUID version/variant and random-node bit.
- ULID remains KEEP. No dependency upgrade, route, public copy or expanded product scope.
- Exact head 8686135402d2d15385f229468a0e5e3cd19fb7bd: CI #50301301276 SUCCESS; Verify #50301301548 SUCCESS, including Main production-mode typecheck/build, broad Chromium E2E, screenshot artifact uploads and aggregate build gate. 37 responsive/visual artifacts were uploaded. Password and UUID 320px screenshots were manually reviewed; no visible page-level horizontal overflow was evident in those captures. The Unix Timestamp screenshot still shows the current JWT-primary workflow, which is a P0-D issue rather than a P0-C regression.
- CoderKit Preview passed on commit 521944734abd370161b7063625fe8c31d7698284; the later 8686135 commit changed only a commercialization Markdown file, so the deployable app tree is identical. Preview is not Production acceptance.
- **PR #641 remains Draft / unmerged** while current checkpoint documentation is reconciled and the resulting exact head is revalidated. Do not mark Production accepted.

## 2. Next product batch — P0-D, queued behind P0-C

Audit: [P0-D Date / Epoch Converter audit](p0-d-date-and-epoch-converters-audit-2026-12-18.md).

One coherent batch after P0-C is accepted:
1. Permit a leading minus in existing Unix seconds / milliseconds matchers without expanding digit limits or adding fractional, microsecond or nanosecond formats.
2. Keep seconds-first auto-detection. Short negative values can be ambiguous; manual milliseconds selection remains available and must be tested.
3. Make the date cluster the primary workflow for Date Converter and Unix Timestamp Converter, while retaining both routes' JWT membership so JWT Parser remains a useful secondary related task.
4. Test shared predicates, exact pre-epoch values, manual ambiguous-unit selection, strict invalid dates, timezone behavior and 320/390px layouts.
5. Verify Date-primary EN/ZH rendered links, canonical targets and unchanged route inventory.

Read-only Production homepage evidence recorded in [Issue #64](https://github.com/yqh-core/dev-tools/issues/64): the Date & time homepage category currently exposes ETA Calculator and Chronometer only, while Date Converter is listed under JWT tools. This confirms that cluster precedence has a visible discovery / information-architecture consequence. No route or public-copy expansion is authorized.

## 3. Technical SEO and content system — unchanged controls

- Preserve the existing 121 routes, 116 keyword main records + 5 JSON alsoPaths, EN/ZH tool guides, 26 task clusters, keyword map, route/cluster resolution, prerender, canonical, robots, Sitemap and internal-link sources of truth.
- No parallel registry, route multiplication, thin/near-duplicate pages, translated URL multiplication or feature-count chasing.
- Keep initial HTML indexability, canonical parity, truthful structured data, static HTML task links, accessible controls and reliable real task completion.
- Keep Sitemap lastmod omitted until per-URL meaningful modification timestamps can be generated and verified; never use build/deploy time as a proxy.
- Public title/H1/description/guide/FAQ/About/Privacy/Terms remain frozen under S1–S12 / S1′. Do not edit without formal recorded clearance.

## 4. Current Google Search Central execution guidance

Google's current generative-AI Search guidance (guide last updated 2026-12-02) says normal SEO fundamentals remain the basis. Apply it as follows:
- Improve original, non-commodity value on existing pages: accurate supported formats, tested edge cases, useful explanations and complete task workflows.
- Keep pages crawlable, semantically structured, accessible and clear in rendered UI / DOM; use meaningful headings and controls.
- Do not add LLMS.txt or special AI-only markup, artificially chunk content, rewrite pages only for AI, or create long-tail/query-variant page farms. No special schema is required for AI features; keep only truthful structured data eligible for its normal features.
- Browser-agent observations of screenshots, DOM and accessibility trees reinforce the existing browser, responsive and accessibility quality gates; they do not justify special markup or routes.

Official reference: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

## 5. Commercialization and privacy state

- **Owner decision:** all DigDevBox user-facing products and features remain free. Google organic Search is the acquisition channel; AdSense is a potential publisher-revenue layer only after independent site approval and policy/consent checks.
- **AdSense:** Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN pending owner-side evidence: exact Sites approval and ads.txt crawler states, Policy Center issues including Regulatory/TCF, Privacy & Messaging settings, certified CMP/TCF identity where applicable and actual consent signals.
- Do not infer approval from an ads.txt line, global AdSense loader, publisher account authentication, repository source or a successful technical crawl.
- Do not assume all 121 tool routes are automatically ad-eligible. Evaluate actual publisher content and task context; Google policy excludes no-content / low-value and navigation/behavioral surfaces and prohibits deceptive or intrusive placements. No ad units, Auto ads, CMP, consent, account, review, DNS, Cloudflare or Production setting changed.
- S1′ public disclosures remain held until data-flow inventory, platform/retention evidence and coordinated EN/ZH clearance are complete.
- No paid tier, subscription, paywall, paid API, paid download, checkout, affiliate or sponsorship route.

## 6. Measurement and operating boundaries

No traffic, Search Console, GA4, Bing performance, rankings, search volume, ad performance, earnings or revenue reports were accessed or used. Technical builds, E2E, screenshots, exact deployment lineage and crawler quality gates are implementation/release evidence only, not organic performance or revenue evidence. Main site only; no sibling-site work.

## 7. Immediate execution order

1. Reconcile the P0-D audit and current Batch Plan / competitor-matrix notes in PR #641.
2. Run exact-new-head CI and Verify; review new artifacts. Keep Draft until terminal success.
3. Mark ready / merge only when the PR acceptance contract and repository checks are satisfied.
4. Independently validate merge-SHA Main CI / Verify, exact Production marker, browser smoke and Main-only crawl quality gates.
5. Only then start the one coherent P0-D code batch. Continue P1 by existing task-cluster order after P0-D.
6. Keep AdSense owner-side evidence and protected disclosure work separately gated.

## Evidence links

- [SEO continuity and current operating record — Issue #64](https://github.com/yqh-core/dev-tools/issues/64)
- [AdSense owner-side readiness — Issue #196](https://github.com/yqh-core/dev-tools/issues/196)
- [P0-C implementation — PR #641](https://github.com/yqh-core/dev-tools/pull/641)
- [P0-C source and product audit](p0-c-password-and-id-generators-audit-2026-12-18.md)
- [P0-D source and product audit](p0-d-date-and-epoch-converters-audit-2026-12-18.md)
- [Production homepage visual acceptance](acceptance-2026-12-18-production-homepage-visual.md)
