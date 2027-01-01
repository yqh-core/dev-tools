## Official partner-program recheck — 2027-01-01

This is a program-terms check only. It does not activate monetization, authorize partner outreach, or establish site traffic, audience size, conversion, approval or revenue.

### DigitalOcean: distinguish affiliate links from registered B2B opportunities

- The current official [DigitalOcean Affiliate Program](https://www.digitalocean.com/affiliates) advertises 10% of a referred new paying customer's monthly spend for 12 months.
- The official page's actual “Become an affiliate” link resolves to the Awin merchant profile, even though nearby page copy still says CJ / Commission Junction. The current Awin profile lists a 30-day attribution period and the same 10%-for-12-months commission description. Record the link-target discrepancy rather than guessing which network account is authoritative; confirm the active network and final terms during application.
- Separately, DigitalOcean's [Partner Terms](https://www.digitalocean.com/legal/partner-terms-and-conditions) define Channel Partner and ISV Partner tracks. Approved opportunity registrations may receive 60-day protection for Engaged Partners or 90-day protection for Strategic Partners. Registration requires prospect identity/contact details, workload/use case, estimated opportunity value and the partner's expected role. This is a B2B opportunity-registration process, not a guaranteed pay-per-lead price list; actual compensation is governed by the applicable Program Guide and approval.
- Decision: affiliate link is the lower-friction content referral candidate. Registered B2B leads are a separate later path and must not be submitted without a lawful basis, clear notice and the prospect's explicit permission to share the named contact details with DigitalOcean.

### Zoho Catalyst: current affiliate economics and constraints

- The official [Catalyst Affiliate Program](https://catalyst.zoho.com/affiliate-program.html) currently advertises free enrollment, no minimum sales requirement, 15% of qualifying Catalyst invoice value for the first two years, and a 90-day cookie.
- Commission is conditional: the referral must become a paid production customer; free sandbox use or a project that never produces an invoice does not qualify. The affiliate and referred customer must use the same data center for attribution. The published FAQ says payout can be requested after unpaid commissions reach US$100.
- The [Affiliate Program Agreement](https://catalyst.zoho.com/affiliate-program-agreement.html) also requires clear paid-partnership disclosure and prohibits using affiliate links for the affiliate's own purchases.
- Decision: plausible audience fit for developer tutorials / deployment use cases, but not a pay-per-lead program. Do not imply every signup earns commission.

### Commercial operating boundary

- Keep every DigDevBox product and feature free. Monetization is limited to clearly disclosed, relevant referrals and separately approved lead partnerships; do not insert promotional friction into the core tool workflow.
- Never sell, export or transmit tool inputs, credentials, API requests/responses, uploaded files, browser storage, saved workspaces or code as leads. A future lead form must be separate, optional and user-initiated, with named recipient, exact purpose, minimal contact fields, explicit consent, retention/deletion terms and a revocation route.
- No partner application, email, lead registration, tracking link, CTA, form, ad placement, consent/CMP change or third-party data transfer is made by this research checkpoint. Partner outreach remains gated by site readiness, formal disclosure/privacy clearance and partner-term review.
- Do not fabricate traffic, audience, conversions or case studies in applications. Where an application asks for those, state that the site is in development / early-stage and provide only verified product, content and audience-scope facts.

---

## Latest commercialization status — 2026-12-28 (all-free / SEO-led / future partner channels authorized but gated)

- **Owner decision update:** every DigDevBox-branded product and user-facing feature remains free. Google organic Search remains the primary acquisition channel. This does not authorize subscriptions, paywalls, paid APIs, paid downloads, accounts, checkout or feature gating.
- **Future revenue channels authorized:** in addition to property-specific AdSense, the owner authorizes evaluating affiliate/referral programs and qualified lead generation (including pay-per-lead and pay-per-sale) after real traffic/intent evidence, partner fit and privacy/consent readiness. The previous 2026-12-13 affiliate/sponsorship deferral is superseded only for these future-gated channels.
- **Current implementation state:** no affiliate links, partner CTAs, lead forms, ad placements, publisher review requests, CMP/consent changes or third-party data transfers are being added now. No traffic, GSC, GA4, Bing, ranking, ad-performance or revenue reports were accessed.
- **Lead-data boundary:** never use, sell or forward user-entered tool data, localStorage contents, uploaded files, code, credentials, API request/response bodies or saved workspaces as leads. Any future lead form must be separate, optional and user-initiated; collect only minimum fields and disclose the exact recipient, purpose, data transfer and retention before explicit opt-in.
- **Partner-quality boundary:** disclose affiliate/lead relationships clearly; verify partner program terms, allowed regions and traffic sources, lead qualification, payout/reversal rules, privacy roles and compliance before outreach or implementation. Application emails can be prepared once a suitable program is selected; sending and commercial commitments require owner approval.
- **Site-specific gates remain:** each property must independently pass content, publisher, privacy, consent, legal, rights and release checks. S1′ public-copy freeze remains active; no public disclosure or landing-page copy is changed by this decision.
- **AdSense remains BLOCKED / UNKNOWN** under Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) until current owner-side Sites / ads.txt, Policy Center (including Regulatory / TCF) and Privacy & Messaging / certified CMP evidence is available.

---

## Latest commercialization status — 2026-12-18 (all-free model / current Main readiness)

- **Owner decision remains unchanged:** all DigDevBox user-facing products and features are free. Google organic Search is the primary acquisition channel; AdSense is the intended advertising revenue mechanism only for each property that independently qualifies and is approved. No subscription, paywall, paid API quota, paid download, team tier, checkout, affiliate or sponsorship route is authorized.
- **Current Main / Production baseline:** PR #641 merge SHA `ec43cb3ba1974d9e667da2140a5dbc7cc5505d87` is both Main HEAD and the exact Production application marker. Merge-SHA Main CI #50315823311 and Verify #50315823410 passed. Production Smoke #50318523515 confirmed the exact marker; production-smoke and homepage visual jobs passed. Main-only crawl #50318523367 and downstream quality gate passed: 260/260 HTTP 200, zero 404s, redirect hops, crawler transport errors or accepted false positives (26 out-of-scope links skipped).
- **P0-D active:** Draft [PR #643](https://github.com/yqh-core/dev-tools/pull/643) targets existing Date Converter + Unix Timestamp Converter only; it adds negative pre-epoch integers, explicit seconds-first ambiguity handling and Date-primary workflow / navigation grouping while keeping JWT cross-links. Exact-head validation remains in progress; it is not published.
- **P0-C free-core product quality is accepted:** [PR #641](https://github.com/yqh-core/dev-tools/pull/641) merged as `ec43cb3ba1974d9e667da2140a5dbc7cc5505d87`. Exact PR-head CI / Verify (53/53) / Build / CoderKit + API Studio Preview passed, and the corrected 320px screenshots were manually reviewed. Merge-SHA Main CI / Verify passed; exact Production marker Smoke #50318523515 and Main-only Crawl #50318523367 / quality gate passed. This is product correctness and trust work, not a monetized tier. ULID remains unchanged.
- **AdSense remains BLOCKED / UNKNOWN:** Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) still requires account-owner evidence from AdSense Sites (site approval and ads.txt crawler status as separate states), Policy Center (including Regulatory / TCF state), and Privacy & Messaging (message publication, certified CMP / TCF integration and actual consent signals). Repository AdSense loader / ads.txt content cannot establish site approval or active ad serving; the analytics-only GA4 opt-in is not an advertising CMP.
- **Public disclosures remain held:** About / FAQ / Privacy copy is still protected by S1′. The existing source inventory records 30/121 tool routes with localStorage persistence plus several request families; localStorage must not be described as cloud sync, and unknown platform / provider retention must not be turned into a blanket zero-retention claim. No public copy is changed in this update.
- No traffic, GSC, GA4, Bing performance, ranking, search volume, ad-performance or revenue data was accessed. No AdSense account, review request, ad placement, Auto ads, CMP, consent, DNS, Cloudflare, billing, or Production setting was changed.

---

## Latest commercialization status — 2026-12-14 (API relay identity / retention boundary)

- Source inspection confirms that API Debugger relay abuse protection processes cf-connecting-ip. Default mode uses an in-memory per-isolate Map keyed by raw IP with timestamp buckets and bounded eviction; optional shared mode derives a Durable Object key using HMAC and stores rate timestamps / short concurrency leases. The code defaults to local mode if no mode variable is present, but effective Production mode, binding/secret and Pages edge retention are UNKNOWN.
- This metadata is separate from the relayed request body. The source comment and reviewed Function code do not show application-level request/response body logging or persistence; this is not a zero-retention guarantee for Cloudflare infrastructure.
- The exact behavior and evidence gaps are recorded in [tool-data-flow-inventory-2026-12-14.md](./tool-data-flow-inventory-2026-12-14.md), sections 5.4 and 8. Do not publish a blanket 'no data retained' claim. Public About/FAQ/Privacy remains frozen under S1′.
- All user-facing features remain free. AdSense is still BLOCKED / UNKNOWN pending owner-side Sites / ads.txt, Policy Center Regulatory / TCF, and Privacy & Messaging / certified CMP evidence.
- No traffic, analytics, rankings, ad-performance or revenue data accessed. No CMP, consent, Cloudflare, account, ad or Production setting changed.

---

## Latest commercialization status — 2026-12-14 (separate API Studio CLI boundary)

- A targeted review of 105 likely data-boundary runtime TypeScript helper files found no additional browser-route network sink, but confirmed the separately built API Studio CLI path. It reads local collection / environment / iteration files, writes local reports, and sends requests directly from the user's Node runtime to selected API targets rather than through DigDevBox's browser relay.
- The CLI is not a browser route and is excluded from the 121-route / 30-localStorage-route inventory. Its separately documented child-process sandbox is not a complete malicious-code security boundary; same-account filesystem/direct-network residuals remain. Any public distribution or promotion needs its own disclosure and security review. Repository bin/build configuration does not establish npm publication.
- Full boundary is recorded in [tool-data-flow-inventory-2026-12-14.md](./tool-data-flow-inventory-2026-12-14.md), section 7A. No paid tier, fee, package publication, account or checkout status is inferred.
- All products remain free; AdSense remains BLOCKED / UNKNOWN pending owner-side Sites / ads.txt, Policy Center Regulatory / TCF and Privacy & Messaging / certified CMP evidence. S1′ public copy remains held.
- No traffic, analytics, ranking, ad-performance or revenue data accessed. No ad, consent, CMP, account or Production setting changed.

---

## Latest commercialization status — 2026-12-14 (main-site data-flow inventory)

- The first-pass component inventory now identifies 30/121 main-site tool routes with browser-local persistence, plus global locale, favourites, recent-tool paths and interface preferences. LocalStorage is not cloud sync, but it is still storage; API Debugger credential-bearing values are not encrypted at rest.
- Four request families have been source-mapped: WHOIS/RDAP; HTTP Status with DNS-over-HTTPS and server-side target requests; automatic Today-in-History; and API Debugger's explicit first-party relay. Local browser file, Worker, clipboard and camera paths are distinguished from network requests.
- The inventory is recorded in [tool-data-flow-inventory-2026-12-14.md](./tool-data-flow-inventory-2026-12-14.md). This is a first-pass route-component review, not a final transitive dependency, Production environment or Cloudflare retention attestation. Public About/FAQ/Privacy copy remains S1′-held.
- Plausible's source default is disabled, but its effective Production build flag is UNKNOWN. GA4 is implemented behind explicit analytics consent. The AdSense loader and ads.txt seller declaration do not prove approval or actual serving.
- All products remain free. Google organic Search is the acquisition path; AdSense remains BLOCKED / UNKNOWN pending owner-side Sites / ads.txt, Policy Center Regulatory / TCF and Privacy & Messaging / CMP evidence in Issue #196. No paid tier, subscription, paywall or checkout work.
- No traffic / analytics / ranking / ad-performance / earnings reports were accessed. No public copy, ad, CMP, consent, account, DNS, Cloudflare or Production setting changed.

---

## Latest commercialization status — 2026-12-14 (after PR #551 and crawl artifact review)

- Main is `956765ccc0fe04edf1b2d73804ffce534202202c`; PR #551 integrated only crawler diagnostics and SEO evidence documentation. Post-merge CI and docs-only Verify/Aggregate Build succeeded; this does not claim a new Production release.
- The latest crawl's accessible-form warnings are limited to intentionally noindex legacy pages. Phone-number warnings are on the existing phone parser tool/guide and describe sample numbers, not verified business contact details. No frozen guide copy or ad disclosure text was changed.
- All DigDevBox products/features remain free. Do not create paid tiers, accounts, paywalls, subscriptions, checkout, paid downloads or hosted storage. AdSense remains **BLOCKED / UNKNOWN** until current owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF), and Privacy & Messaging / certified CMP evidence is available in Issue #196.
- Public About/FAQ/Privacy changes remain held by S1′ and the incomplete all-tool data-flow inventory. No ad placement, AdSense review request, CMP/consent, payment, account, DNS, Cloudflare or Production configuration change was made.
- No traffic, GSC, GA4, Bing performance, rankings, ad-performance, earnings or revenue data was accessed. No paid spend.
- Full latest technical/commercial evidence: [2026-12-14 execution checkpoint](../methodology/execution-checkpoint-2026-12-14-follow-up.md).

---
# Current owner decision — all-free products, Google Search acquisition and AdSense revenue (2026-12-13)

**This section supersedes every paid product candidate in the historical plan below.**

- All DigDevBox products and user-facing features are free. No subscriptions, paid tiers, paywalls, paid API quotas, paid downloads, paid templates, paid account upgrades or B2B/team entitlements.
- Google organic Search is the primary acquisition channel. SEO itself does not pay publishers; AdSense is the intended revenue mechanism on each separately approved property.
- DigImg Pro, Blueprint Atlas paid downloads/licences, API Studio B2B/team packaging and JSON Workspace paid continuity are no longer product monetization workstreams. Existing features remain free. Do not implement checkout, account upgrades or paid gates.
- Blueprint Atlas source/package distribution still requires rights-holder attestation and approved licensing. A free release does not waive copyright, third-party asset or redistribution rights.
- AdSense remains BLOCKED / UNKNOWN pending current owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF) and Privacy & messaging / certified CMP evidence. No review request, ad placement or account/consent change has been made.
- The bilingual privacy-disclosure draft remains internal-only and NOT APPROVED FOR PUBLICATION; S1′ clearance and a complete active data-flow inventory are still required.
- Organic discovery, indexing, task completion, ad serving and revenue are different evidence layers. No traffic, GSC, GA4, Bing performance, ad-performance or revenue data was accessed.

Policy: [All-free Google Search / AdSense model](free-first-google-search-adsense-model-2026-12-13.md)


## Engineering and commercialization checkpoint — 2026-12-14 (after PR #549)

**Current Main:** `603dc60f62bbbf345c85b2abb4daebd583386237`.

- PR #548 integrated the Morse converter data-loss correction; exact PR CI/Verify and post-merge Main CI/Verify succeeded.
- PR #549 integrated the Token Generator N/n alphabet correction and shared Web Crypto rejection-sampling helper; exact PR CI/Verify succeeded, including the Main Chromium acceptance cohort, API Studio independent build/browser validation, responsive artifacts and aggregate Build.
- Post-merge Main CI [#49245935104](https://github.com/yqh-core/dev-tools/actions/runs/49245935104) and Verify [#49245935083](https://github.com/yqh-core/dev-tools/actions/runs/49245935083) both **SUCCESS** on `603dc60`.
- These are product/build validation results, not evidence of search growth, ad serving or revenue. No GSC, GA4, Bing performance, ranking, traffic, ad report or revenue data was accessed.
- The all-free decision remains unchanged. AdSense remains **BLOCKED / UNKNOWN** pending owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF), and Privacy & Messaging / certified CMP evidence.
- Public privacy/advertising copy remains PREPARED / COPY RELEASE HELD under S1′ until the full active data-flow inventory and coordinated EN/ZH clearance exist.
- No checkout, subscription, account upgrade, paid API, ad placement, CMP/consent, DNS, Cloudflare, Production or external account setting was changed.


---

## Current commercialization decision state — 2026-12-13 (after PR #535)

Main is `82ec98eb918d77936c7c79b681425b66e87bab24` (PR #538 all-free strategy/docs-only merge; application-code baseline remains `1becd75c34bcbbc935b31dc924233bbc4f1894e2`). PR #535 is merged; its exact candidate passed 1,781 unit tests, 522 Chromium tests, artifact integrity, aggregate Build and exact CoderKit Preview. Main post-merge classifier/aggregate Build passed. Main Production smoke #49090051245 and homepage visual job #151005520809 have now succeeded on the exact Main Git deployment. The technical SEO crawl #49090050754 and quality gate #151006802687 are **SUCCESS** (260/260 observed URLs HTTP 200; 0 404, redirects or transport errors; 29 out-of-scope links skipped). Measurement caveats and source-backed observations are in main-site-technical-crawl-2026-12-13.md. No manual Production release was initiated.

- **Free-core boundary:** JSON Workspace retains nine operations, browser-local workflow and no account. PR #535 improves data-type generation reliability and does not add paid entitlements.
- **API Studio:** all features remain free; Team/B2B packaging, paid administration and paid entitlements are retired by the all-free owner decision. Continue free product-quality work only.
- **AdSense:** BLOCKED / UNKNOWN pending owner-side Sites approval and ads.txt status, Policy Center including Regulatory/TCF evidence, and Privacy & Messaging / certified TCF CMP state. No account review or consent/ad action.
- **Public privacy and advertising disclosures:** the two source audits remain PREPARED / COPY RELEASE HELD under S1′. Do not edit About, FAQ, Privacy Policy, legal metadata or page copy without coordinated EN/ZH clearance.
- **Internal bilingual disclosure draft:** [bilingual-privacy-disclosure-copy-clearance-draft-2026-12-13.md](bilingual-privacy-disclosure-copy-clearance-draft-2026-12-13.md) consolidates candidate About / FAQ / Privacy wording and a source-backed release gate. It is internal preparation only; it does not authorize public-copy changes or claim legal approval.
- **Payment / storage:** no accounts, checkout, payment provider, hosted secrets, remote sync, subscription, cloud persistence, affiliate or sponsorship offer is established or implemented.
- **Evidence boundary:** competitor pricing or a technical release is not DigDevBox willingness-to-pay, paid conversion or revenue. No search performance, traffic, analytics, ad performance or revenue data was accessed.

---

## Latest PR #530 validation update — 2026-12-13 (12:23 Asia/Taipei)

**Main:** `44fba1895b0e6733d677ddafac74fdbf82b0c171`. Latest CSP candidate head: `af59c02636ecf6b13526f420a7b3ca2cd76c2ea6`.

- CI [#49065949317](https://github.com/yqh-core/dev-tools/actions/runs/49065949317): **SUCCESS**.
- Dedicated CSP Preview [#49065949285](https://github.com/yqh-core/dev-tools/actions/runs/49065949285): **SUCCESS**, both browser tests and all job steps passed.
- Artifact [16655966430](https://github.com/yqh-core/dev-tools/actions/runs/49065949285/artifacts/16655966430) was downloaded and inspected. At 390px and 1440px the Worker JS returned HTTP 200 with the path-scoped policy `default-src 'none'; script-src 'unsafe-eval'; connect-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'`. The strict inherited Report-Only policy remained present without `unsafe-eval`; the document enforcing CSP and 29 ordinary same-origin scripts per viewport also had no `unsafe-eval`. Both `pm.test` assertions passed, the mocked host relay was called once per viewport, runner result was PASS / HTTP 200, script-error count was 0, no CSP console error appeared, and direct Worker `fetch()` was rejected by the sandbox.
- **Deployment identity qualification:** the Preview wait observed build marker `9de0172fbb3f01f72529b5cc61f68c1dab871a7f`, the last commit changing Pages CSP build inputs. Between that build-input SHA and `af59c02`, only a Worker-source comment, Preview workflow path filter and SEO documentation changed; executable Worker code did not change. This validates the deployed CSP build-input revision, but is not evidence of a separate Pages deployment/check for comment-only SHA `af59c02`.
- Verify [#49065949276](https://github.com/yqh-core/dev-tools/actions/runs/49065949276): **IN PROGRESS** at the latest read. Typecheck/build and API Studio validation passed; Main Chromium E2E remained in progress. Do not merge PR #530 until full Verify is terminal success.
- No Production deployment or production CSP change. `public/_headers` remains unchanged. No manual dispatch/rerun.

---

## Latest commercialization gate update — 2026-12-13 (after PR #530 terminal Verify)

This update supersedes the older operational snapshots below while preserving their historical evidence.

### Product-quality candidate
- The clean WIP branch `test/p2-hash-json-converters-mainline-20261213` is based directly on Main `44fba1895b0e6733d677ddafac74fdbf82b0c171` and carries 16 changed paths. It proposes 22 existing-route browser cases for Hash Text (4), JSON Minify (4) and JSON to XML (14), with no URL expansion, protected-copy/metadata change or monetization behavior.
- JSON to XML adds optional root-element and array-item naming controls to fulfil the existing frozen English description. Its conservative validator uses Unicode decimal digits (`\\p{Nd}`) for suffixes and rejects XML-invalid symbols such as `valid²`; a browser regression and W3C NameChar rationale are included.
- The branch also carries source-only audits for AdSense disclosure, local storage/request-path privacy and JSON-to-Code generation reliability. These audits do not authorize public-copy edits or establish paid demand.

### PR #530 exact-head gate
- CI #49064583227: **SUCCESS**.
- Verify #49064583229: **SUCCESS**, including Main Chromium E2E, API Studio validation, artifact checks and aggregate Build.
- Dedicated CSP Preview #49064583249: **FAILURE BEFORE BROWSER TESTS** because the exact CoderKit Pages Preview/check did not appear; the fixed URL kept serving the prior build marker through all 36 attempts. No Worker-specific response header or network-containment result was collected. Keep PR #530 open and release-held; do not change Production CSP or accept a stale Preview.

### Monetization decisions remain gated
- **JSON Workspace:** all nine existing operations remain free, local-first and no-account. No account, paywall, cloud storage, subscription or checkout.
- **API Studio:** team/B2B packaging remains deferred until repeatable costly workflow evidence and a real security, privacy, retention, deletion, support and operating-cost design exist.
- **AdSense:** **BLOCKED / UNKNOWN** pending owner-side Sites/ads.txt, Policy Center Policy + Regulatory/TCF, and Privacy & Messaging / certified TCF CMP evidence. The 2026-10-15 TCF-report migration to Policy Center → Regulatory issue is recorded in Issue #196. No review request, auto-ad placement or account/consent change.
- **Public privacy/disclosure copy:** source audits are **PREPARED / COPY RELEASE HELD** by S1′. No About, FAQ or Privacy Policy text was changed.

The P2 branch is not a PR and has not been validated. The previous Actions billing snapshot is owner-reported historical evidence, not a live account-state result; no manual workflow dispatch/rerun was performed. No traffic/performance analytics or revenue reports were queried. No Production deployment, payment or external configuration mutation occurred.

---

## Latest commercialization gate update — 2026-12-13 (04:15 UTC / 12:15 Asia/Taipei)

This update supersedes older operational snapshots below while preserving their exact historical evidence.

### Product quality as the commercialization prerequisite
- The P2 branch `test/p2-hash-json-converters-mainline-20261213` contains 22 proposed existing-route browser cases for Hash Text, JSON Minify and JSON to XML. The XML converter's optional root-element and array-item names now exist in source on that branch to meet the frozen route description. These changes are **not merged, tested or Production-available**. They improve reliability and task completion; they are not paid features or evidence of willingness to pay.
- The same WIP contains source audits of the public trust/privacy disclosure and shared JSON-to-Code generation reliability. S1′ public page copy remains frozen; no EN/ZH About, FAQ or Privacy Policy edit is authorized by the audits alone.

### Security / operational quality gate — PR #530
- Exact candidate `9de0172fbb3f01f72529b5cc61f68c1dab871a7f`: CI #49064583227 **SUCCESS**; API Studio validation #49064583229 **SUCCESS**; Main Chromium Verify #49064583229 still **IN PROGRESS**.
- CSP Preview #49064583249 failed before browser execution because the fixed CoderKit branch URL returned only stale build marker `14582b4f1467d85c99f9bba82a2ade064623ac2d` for all 36 attempts; no exact-head `Cloudflare Pages: coderkit` check was present. Only the API Studio Pages check was in progress. Therefore no new Worker-only response header, no strict non-Worker response, and no direct-network containment result were observed. This is an infrastructure/readiness blocker, not proof of a Worker-policy defect or pass. PR remains open/unmerged; Production header source untouched.

### Monetization decisions remain gated
- **JSON Workspace:** nine operations remain free, local-first and no-account. No paywall, pricing, account, hosted storage, checkout, subscription or collaboration plan is justified by the current product-quality work.
- **API Studio:** team/B2B packaging remains deferred under Issue #303 until repeatable costly workflow evidence and verified backend security, privacy, retention, deletion, support and operating-cost design exist.
- **AdSense:** **BLOCKED / UNKNOWN**. The prepared audit now records Google’s 2026-10-15 change: the former separate TCF error report was removed and TCF-string errors now appear in **Policy Center → Regulatory issue**. The owner evidence still needed is current Sites approval + ads.txt state, Policy Center regulatory/policy/ad-serving status, and Privacy & Messaging / certified TCF CMP integration. See [Issue #196](https://github.com/yqh-core/dev-tools/issues/196). No review request, auto-ad placement, publisher-account action or ad-serving configuration changed.
- GA4 analytics opt-in is not an advertising CMP. It is not a substitute for TCF/CMP evidence or an AdSense approval signal.
- GitHub Actions billing: the previous owner-reported $12/$12 included compute and $0 “Usage blocked” budgets remain a historical snapshot, not a live recheck. Successful CI and API Studio jobs on PR #530 confirm those jobs actually ran, but do not prove every limit is resolved. No manual dispatch/rerun was performed.

No traffic, GSC, GA4, Bing search performance, rankings, analytics, ad-performance or revenue data was accessed. No Production, DNS, Cloudflare/Pages setting, account, consent, ad, payment or public SEO copy change was made.

---

# DigDevBox main-site commercialization execution — 2026-12-12

> Status: decision record and gated execution plan. This is not a pricing announcement, payment launch, AdSense approval, or Production release authorization.

## Product-quality continuation — 2026-12-13

- The active main-site WIP branch `test/p2-hash-json-converters-mainline-20261213` now includes a source-side correction for the existing JSON to XML route: optional root-element and array-item naming controls, Unicode-aware XML-name validation, reserved-key handling, root-array wrapping, combined root/array naming and fourteen proposed browser assertions. This aligns the shipped-candidate behavior with the existing frozen page description without rewriting public copy or adding a URL.
- The work improves task completeness and searcher trust, but is **not** evidence of paid demand, conversion, revenue or Production availability. No price, account, cloud storage, paywall, checkout or payment change is included.
- JSON Workspace remains free/local-first/no-account; API Studio team/B2B monetization remains deferred; AdSense remains BLOCKED/UNKNOWN until current owner-side Sites/ads.txt, Policy Center and Privacy & Messaging / certified TCF CMP evidence is recorded under Issue #196.
- The code/test branch is not a PR and has not been run through CI, lint, typecheck, build or browser tests. Keep all commercial gates intact; no ad, consent, account or payment action is authorized by this product-quality improvement.

## Current status superseding older execution snapshots — 2026-12-13

This status supersedes earlier Main/PR release snapshots below. Historical check results remain attributed to their exact heads.

- Current Main is `3a052e4112a25a618e6054203cc86f748bdcb3f6`, merged through PR #532. PR #532 is a documentation-only child of `f426e0796ec62eec104bea11f0bebc962ec5248d`; it does not change application/runtime source, validation workflows or monetization behavior.
- PR #527 is integrated as `f11f7fa1c98e738797ece80626696c16b51d154a`; exact Verify [#48989992975](https://github.com/yqh-core/dev-tools/actions/runs/48989992975) passed Main validation, including the targeted Chromium E2E step, on exact candidate `55a4e0abb12cf08f0c501557b83ce6dd2916f118`. PR #529 is integrated as `18d33b95a851f132f9f243170ff2de72704fa21c`; PR #531's docs-only merge follows it.
- A recursive source audit found 121 tool entry directories and 92 local Playwright E2E spec files. All 92 spec files are wired into the existing Verify Chromium command and ownership check. The six-route cohort described as “next” in earlier backlog text is already covered and passed in #527's exact Verify run. The remaining 29 folders without a same-folder spec are candidates for review, not automatically proven test gaps; three PDF siblings are included in the shared PDF E2E suite.
- The next proposed source-backed acceptance batch is Hash Text, JSON Minify and JSON to XML. These remain existing URLs; no page copy, URL, keyword map, canonical, robots, Sitemap or locale-indexation change is included.
- PR #530 remains unmerged. At recorded head `11b236a044ae5383da4f79a9af876e0d23498b63`, CI failed six quote-style lint errors in the CSP E2E file; Verify cancelled the Main/API Studio validation jobs; the dedicated Preview browser job failed because it expected `Tests 2/2` but the runner showed `Tests 0/0 · pm.test 2/2` and `1/1 sent · 0 failed`. This suggests the two `pm.test` assertions executed, but the failed Playwright assertion prevented the later Worker response-policy and network-containment checks. The candidate is not a passing security acceptance and is not merge-ready.
- **AdSense:** still BLOCKED/UNKNOWN until current owner-side Sites/ads.txt, Policy Center and Privacy & Messaging / certified TCF CMP evidence is recorded in Issue #196. No review request, ad placement, Auto ads, consent or account mutation.
- **JSON Workspace:** keep all nine operations free, local-first and no-account. Saved-workspace continuity, cloud sync, durable sharing and collaboration remain hypotheses only; no willingness-to-pay evidence, price, paid wall, account, remote storage or checkout is established.
- **API Studio:** team/B2B monetization remains deferred under Issue #303 pending repeated costly-workflow evidence and a real security, privacy, retention, deletion, support and operating-cost design.
- The last owner-reported Actions Billing Overview showed included compute usage at $12.00/$12.00, five $0 “Usage blocked” budgets (Actions AI Credit SKUs, Codespaces, Packages, Actions and Git LFS), and an earlier job-start block about failed recent account payment or spending-limit requirements. Its reset estimate was near 2027-01-01 at the time of that snapshot. This is not a live account recheck: do not dispatch or rerun blocked workflows until the owner confirms the account/billing condition is resolved.
- No traffic, GSC, GA4, Bing, rankings, search-performance, analytics or revenue-report data was accessed. No AdSense/account, payment, cloud-storage, consent, Production, DNS, Cloudflare/Pages setting or S1′ content mutation occurred.

- A source/test WIP branch `test/p2-hash-json-converters-mainline-20261213` prepares browser acceptance for three existing tools (Hash Text, JSON Minify and JSON to XML). It adds no price, entitlement, account, storage, checkout, ad, consent or revenue capability and is not merged or validated. The free/local-first JSON Workspace decision and all current monetization gates remain unchanged.
## CSP Worker candidate status — 2026-12-13 (latest recorded head)

- Earlier dedicated Preview evidence confirmed the API Debugger Worker failed under the page's strict Worker CSP with an explicit `EvalError` when its isolated script runtime invoked the `Function` constructor. The Worker asset and the synthetic same-origin relay returned HTTP 200; this was a Worker policy compatibility issue, not proof of a relay outage.
- The latest recorded candidate head is `11b236a044ae5383da4f79a9af876e0d23498b63`. Its source proposes a path-limited `/assets/script-worker-*` policy: Worker-only `script-src 'unsafe-eval'` under `default-src 'none'`, with `connect-src 'none'` and `worker-src 'none'`; page and non-Worker scripts remain without `'unsafe-eval'`. These are candidate assertions, not yet accepted security evidence.
- Exact CI #48999851465 failed Lint on six double-quote style violations at lines 350–355 of `src/csp-report-only.e2e.spec.ts`. Verify #48999851470 cancelled both Main and API Studio validation before product E2E. Dedicated Preview run #48999852035 failed because the browser test expected `Tests 2/2`, but the real runner summary was `1/1 sent · 0 failed · Tests 0/0 · pm.test 2/2 · Iterations 1`. The two `pm.test` callbacks therefore appear to have passed, but the test stopped before its final assertions about Worker headers, non-Worker scripts and direct-network containment. The Preview result is not an overall pass.
- Fix the expected label (`pm.test 2/2`) and six quote-style errors in one coherent candidate. Then, only after the owner confirms billing has been unblocked, run one exact-head CI/Verify/Preview set. Do not add `'unsafe-eval'` to site-wide policy, do not weaken other scripts, and do not change Production response headers or Cloudflare settings.

## Executive decision

DigDevBox should continue as a useful free developer-tool product while preparing one evidence-backed paid-value candidate. Do **not** add a checkout, subscription, paid wall, account requirement, remote JSON storage, extra ad placement, or new SEO landing page at this checkpoint.

The commercial sequence is:

1. Make existing product tasks reliable, discoverable and worth reusing.
2. Keep the current free experience complete and privacy-conscious.
3. Validate a repeated, costly workflow problem before defining paid entitlements.
4. Build only the smallest optional capability that removes that verified friction.
5. Choose a price and payment provider only after capability, demand, operating cost, privacy and support requirements are established.
6. Treat AdSense as a separate monetization path blocked on current owner-side Sites and Policy Center evidence.

This prevents a competitor's pricing page or an assumed future feature from becoming false evidence of DigDevBox demand.

## Current evidence

### VERIFIED — current JSON Workspace capability

The existing `/json-workspace/` route is a linked, local-first workbench with nine pipeline operations: Format/Validate, Minify, Tree, Query (a documented JSONPath subset), Transform, Infer Schema, Generate Types, Diff and Parse to JSON. It supports YAML/CSV/XML/TOML/.env parsing, YAML/CSV/XML/TOML transform targets, and TypeScript/C#/Java/Go type output.

The pipeline can pass one step's output to the next, isolate step errors, retain state in browser `localStorage`, import/export state JSON, and share a state-bearing URL fragment. The implementation does not currently provide cloud sync, server-backed collections, version history, access-controlled shares or team collaboration. Base64URL share fragments are readable encoding, not encryption.

Source-backed capability details and the dated competitor source list are in [JSON Workspace commercial position](../market-research/json-workspace-commercial-position-2026-12-12.md).

### VERIFIED — current commercialization blockers

- AdSense account authentication and the public ads.txt declaration do not establish site approval or ad serving. Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) still lacks current owner-side Sites and Policy Center evidence for the sites. The old 2026-10-30 “Low value content” screenshot is historical and is not current status.
- The connected reporting result previously recorded as `NO_REPORT_ROWS_RETURNED` is not proof of zero revenue, no ad serving or rejection. Do not refresh reporting or substitute traffic metrics for the missing account evidence.
- Current repo constraints keep AdSense review, payment setup, Production deployment, external configuration and paid spend separately gated.
- No DigDevBox price, paid entitlement, checkout, payment provider, willingness-to-pay result or verified revenue is established.

## Monetization route decision

| Route | Current decision | Why |
|---|---|---|
| AdSense on existing site | **BLOCKED — owner evidence needed** | Approval and Policy Center status are unknown. Do not request review, alter consent or add placements without the current account evidence and required site work. |
| JSON Workspace paid continuity | **CANDIDATE — not validated** | Competitor products show persistent saved work, collections, version history and collaboration as possible paid-value patterns. DigDevBox has no such cloud features and no evidence that its users require or would pay for them. |
| Paid access to today's local editor | **DO NOT BUILD** | A complete local editor alone does not justify a recurring subscription; gating existing free operations would weaken the product before a distinct paid job exists. |
| Affiliate/referral and qualified lead generation | **AUTHORIZED — FUTURE-GATED** | Owner decision 2026-12-28; no implementation until real traffic/intent, partner fit, disclosure, data-minimization and privacy/consent gates are satisfied. |
| Sponsorship, paid listings or paid promotion | **DEFER** | Not authorized by the 2026-12-28 decision; requires a separate owner decision and clear disclosure / partner fit. |
| One-off template/download pack | **DEFER** | No source-backed evidence yet that templates are a repeated pain point or that a paid download is more valuable than the existing state export/import. |

## Candidate offer — JSON Workspace Continuity

This is a **future hypothesis**, not a feature promise or a price plan.

The candidate is not “more JSON formatting.” It is reliable continuity for people who repeat multi-step data workflows across sessions, devices or collaborators.

Potential paid value, only after evidence:
- named, durable workspaces and saved pipeline collections;
- opt-in cross-device sync and version history;
- private, access-controlled sharing with revocation and expiry;
- predictable recovery, backup and export;
- team handoff or shared reusable workflows, if the repeated task truly requires it.

The free baseline should remain useful without an account:
- all existing pipeline operations;
- browser-local persistence;
- local state import/export;
- clear limits and transparent share-link behavior.

Do not implement remote storage until the product has a defined data-flow and security design covering explicit opt-in, storage location, encryption model, retention, deletion, access controls, export, account recovery, abuse handling, incident response and support ownership. Do not promise “private”, “encrypted”, “secure” or “team-ready” beyond what is independently designed and verified.

## Evidence gate before paid-feature implementation

The next research input should be a concrete repeated workflow, not search traffic or a generic survey.

Acceptable evidence includes:
- a specific user-requested workflow that cannot be reliably resumed with current local state export/import;
- repeated, independent reports of the same continuity problem;
- a reproducible workflow showing the cost of losing state, sharing an unprotected URL, or recreating a pipeline;
- explicit opt-in feedback that identifies the job, frequency, current workaround and consequence.

Do not treat competitor pricing, pageviews, impressions, a keyword-map priority, a hypothetical persona or a single vague feature request as willingness-to-pay evidence. Do not run broad outreach or acquisition experiments as a substitute for product evidence.

Before a paid feature is approved, record:
1. the exact user job and current workaround;
2. how often the job recurs and what failure costs;
3. why local export/import is insufficient;
4. the minimum optional paid capability that solves it;
5. the security/privacy and support cost of operating it;
6. a free/paid boundary that does not degrade the existing core;
7. a measurable acceptance test for the shipped capability.

## Pricing and payment gate

No price is recommended here. Do not anchor a DigDevBox price to JSON Hero, JSONata Studio or any competitor plan.

Choose one-time versus recurring pricing only after the product's ongoing cost and value cadence are understood. Remote storage, sync, history and team collaboration create recurring infrastructure, security, support and deletion obligations; a subscription must not be introduced merely because competitors have one.

Payment implementation requires a separate approved decision covering provider/account ownership, merchant jurisdiction, taxes, refunds, cancellation, receipts, fraud/chargebacks, entitlement enforcement, webhook authentication, secret storage, data deletion and rollback. No provider account, product, plan, checkout or transaction is created by this document.

## SEO and release boundaries

- Keep `/json-workspace/` as the single canonical route for the integrated workflow. Do not split individual pipeline steps into thin pages.
- Preserve S1′ protected titles, H1s, descriptions, body copy, FAQs and examples until the formal clearance record exists.
- Do not change canonical, robots, Sitemap, locale, analytics-consent, Cloudflare/DNS/Pages settings or Production configuration as part of this decision.
- Keep search discovery, successful task completion, reuse, paid conversion and actual revenue as distinct evidence layers.
- Do not access or refresh traffic, GSC, GA4, Bing, rank, search-performance or analytics data to advance this plan.

## Immediate execution order

1. **Integrate only exact-head-validated changes.** PR #527 was squash-merged as `f11f7fa1c98e738797ece80626696c16b51d154a` from exact candidate `55a4e0abb12cf08f0c501557b83ce6dd2916f118`; CI #48989992984 and independent Verify #48989992975 both passed. Post-merge Main CI #48991761941 is SUCCESS and Main Verify #48991762046 remains IN PROGRESS at the latest observation. Production publishing remains a separate release decision.
2. **Finish the README/SEO documentation integration on current Main.** PR #517's former head `59c53409aad988d2350ae0f2ce0d836e5bcc55bd` passed its own CI #48985160012 and Verify #48985159986, but became stale when Main advanced. A clean replacement branch is based on current Main and preserves the README positioning, canonical links, existing JSON Workspace entry, canonicalUrl-derived list generator and commercial/SEO decision records. The new candidate must pass its own CI/Verify, including the existing `build:main` `scripts/sync-readme.mjs --check` gate; former head results are not reused.
3. **Keep the post-deploy smoke fix consolidated.** PR #528 is closed unmerged as superseded; its two changed paths were included and tested on #527's exact head. No duplicate PR or extra E2E run is needed.
4. **AdSense remains blocked** until current owner-side Sites/ads.txt, Policy Center and Privacy & messaging / certified TCF CMP evidence is available under Issue #196. Do not request review from stale screenshots, public ads.txt or empty report rows.
5. **Keep JSON Workspace complete/free/local-first/no-account.** Saved-workspace continuity remains a hypothesis. Do not add remote persistence, account systems, pricing or payment code until repeated concrete workflow friction and the required privacy/security/support/cost design are evidenced. API Studio team monetization remains deferred under Issue #303.

## Evidence classification

- **VERIFIED:** JSON Workspace source capability boundaries and current repository release constraints.
- **VERIFIED:** dated public competitor product claims in the linked 2026-12-12 research note.
- **BLOCKED:** current AdSense Sites/Policy Center status; owner-side screenshots/export are not in the repository.
- **RECOMMENDATION:** keep the existing free core and preserve optional continuity as the only current paid-value candidate.
- **NOT ESTABLISHED:** user willingness to pay, DigDevBox price, paid conversion, revenue, market size, SEO lift or Production approval.

Documentation-only decision record. No product code, public page copy, route, account system, remote storage, payment, ad setting or Production configuration changed. No tests, build, workflow, live crawl or traffic/analytics query was run.


## Commercial execution addendum — 2026-12-12 14:10 UTC

This addendum supersedes stale workflow wording in the earlier immediate-execution list below. It is written on the open documentation candidate branch, not Main.

### Current monetization route priority

1. **AdSense — first viable route, currently blocked by account-side evidence.** Google documents the site approval and ads.txt state in the AdSense **Sites** list, and site/account policy issues in **Policy center**. A site can serve ads only after it has passed review and shows a **Ready** status. The repository still has no current owner-side Sites/Policy Center capture for the relevant domains, so their live approval/restriction state remains UNKNOWN. The historic “Low value content” screenshot, ads.txt presence and empty reporting rows do not resolve that unknown. Do not request review or add placements until the current account evidence is checked and any listed issue is handled. Official references: [Check the status of your AdSense sites](https://support.google.com/adsense/answer/12170222), [Overview of the Policy center](https://support.google.com/adsense/answer/9485926), [Connect your site to AdSense](https://support.google.com/adsense/answer/7584263), [Make sure your site's pages are ready for AdSense](https://support.google.com/adsense/answer/7299563).

2. **API Studio — later, higher-complexity B2B/team route; not a current paid offer.** The existing API Studio roadmap (#303) keeps personal HTTP testing, collections and data portability usable without an account, and defers shared workspaces, team sync, hosted secrets, governance and paid administration until measured demand and a real server-side security, retention, support and cost model exist. Its collection-scoped variable isolation work is product correctness/portability, not proof of demand or willingness to pay. Do not add sign-in, billing, hosted secrets or team gates as part of this SEO/commercial checkpoint. Roadmap: https://github.com/yqh-core/dev-tools/issues/303.

3. **JSON Workspace — retain the free local-first workflow; continuity is only a hypothesis.** Keep all nine existing pipeline operations, local persistence and file import/export free. Durable cloud collections, cross-device sync, revocable shares and team collaboration remain unbuilt and unvalidated. Do not price or paywall current local functionality, and do not infer DigDevBox willingness to pay from competitor packaging.

The 2026-12-13 affiliate/sponsorship deferral is superseded only for future affiliate/referral and qualified lead-generation paths by the 2026-12-28 owner update above. Sponsorship, paid listings, paid promotion and paid template/download packs remain deferred; no implementation or user-data transfer is authorized now.

### Current release / evidence boundary

- Main remains `b843328aff38e37ac9d7d6fefb6146e21aabe1ef`.
- PR #517 includes this monetization addendum and a subsequent checkpoint synchronization commit. The code-bearing parent `1eaab2b943eab9c9589a83ac8d78c7bc92f78381` passed the recorded source/build checks, but neither those parent results nor results from any predecessor PR tip substitute for CI/Verify on the PR's current exact head. Use the live PR head SHA and only its matching workflow runs for release validation.
- PR #527 remains open/Ready for Review/unmerged at `d5160819b97110aec771f0bd5a2c66ad0b6ee1d6`; exact-head CI #48947296610 and Verify #48947296623 succeeded (490 Chromium passed, 0 failed).
- PR #528 is **Ready for Review**, not Draft, at `838501f529de57d1303b0f5d0f81d38d3477f84e`; exact-head CI #48949773832 and Verify #48949773830 succeeded (445 Chromium passed). It changes only the bounded, fail-closed post-deploy smoke wait and its test; it is not a Production deployment.
- All three PRs remain unmerged. This documentation amendment does not merge, deploy, change Cloudflare/Pages/DNS, alter ads/consent, or create billing/account/storage functionality.
- No traffic, GSC, GA4, Bing, ranking, search-performance or analytics data was accessed.

### Immediate execution boundary

Continue source-backed work on the existing product routes and technical discovery while preserving the S1′ content freeze and single-canonical-URL policy. The only external prerequisite for the AdSense route is the current owner-side Sites and Policy Center state already tracked in Issue #196; do not replace it with inference or reporting data. Keep payment and hosted-feature implementation deferred until their product, legal, security, support and operating-cost gates are actually met.


## Execution status update — 2026-12-12 15:40 UTC

- Main is `f11f7fa1c98e738797ece80626696c16b51d154a`; PR #527 is integrated after all exact-head checks passed. Post-merge CI is successful; post-merge independent Verify is still in progress.
- The README/documentation batch is being re-based from current Main because the previous #517 branch is no longer mergeable. The candidate is a documentation/build-generator integration only; the build's existing README drift guard must pass on the new exact head.
- Competitor plan features and prices remain market-positioning evidence, not DigDevBox willingness-to-pay. No price, paid entitlement, payment provider, checkout, conversion or revenue is established.
- No traffic, GSC, GA4, Bing performance, rankings, search-performance or analytics data was accessed. No Production publish, ad/consent change, payment/account/storage implementation or paid spend occurred.


## Public privacy disclosure reconciliation — 2026-12-13

**Status: PREPARED / PUBLIC-COPY RELEASE HELD.** A Main-source audit identified stale Privacy Policy statements in both EN and ZH: the pages say Google Analytics is not deployed, describe only one local-storage preference and state that the site does not use cookies to track behavior, while the current Main `analytics-consent.js` implements GA4 loading and path-only page views after explicit analytics acceptance and stores a separate consent choice. The Privacy Policy also names two backend-query features while the current FAQ and source identify a third, automatic first-party `/api/today` request.

Audit and source blob SHAs: [AdSense public-disclosure audit](adsense-public-disclosure-audit-2026-12-13.md). This is source-level evidence only; no runtime visitor, cookie population, ad-serving or account approval state is inferred.

Keep #196 **BLOCKED / UNKNOWN** pending current owner-side Sites, ads.txt, Policy Center (including Regulatory / TCF) and Privacy & Messaging / CMP evidence. Keep all affected Privacy Policy and FAQ text **NOT AUTHORIZED FOR EDITING** under the S1′ copy freeze. No public content, GA4, AdSense, CMP, account, consent or Production configuration changed. No tests or build were run.


## JSON generation reliability — P1 product-trust candidate (2026-12-13)

A current-Main source audit found correctness gaps in the shared JSON-to-code generator used by both the standalone `/json-to-code/` tool and JSON Workspace's existing **Generate Types** pipeline operation: unescaped JSON property names can corrupt C# attributes / Go struct tags; lossy identifier normalization can collide or emit reserved/invalid identifiers; and heterogeneous arrays are typed from only their first element. Full source paths, blob SHAs and acceptance scope are recorded in [JSON to Code generation reliability audit](json-to-code-generation-reliability-audit-2026-12-13.md).

Disposition: **P1 PRODUCT RELIABILITY / IMPLEMENTATION QUEUED AFTER THE ACTIVE P2 BATCH**. Keep the shared implementation single-source and improve it before considering any paid continuity feature. This is not evidence of market demand, a Production incident or a paid feature. JSON Workspace stays free/local-first/no-account. No page copy, URL, keyword map, account, remote storage, payment, runtime source or test was changed by this audit.


## Privacy, browser storage and request-path disclosure audit — 2026-12-13

A second, broader source audit is recorded in [privacy-data-handling-disclosure-audit-2026-12-13.md](privacy-data-handling-disclosure-audit-2026-12-13.md). It identifies additional EN/ZH About and FAQ issues beyond the GA4 mismatch already recorded:

- About says user input is never stored, but JSON Workspace intentionally persists pipeline inputs in browser localStorage; HTTP Status stores the entered URL; WHOIS stores the entered domain; API Debugger persists request fields, environment data, history, saved requests, assertions and scripts. These are browser-local, not cloud storage, but they are still storage. JSON Workspace explicitly warns it is not encrypted.
- About / FAQ blur the request chain: WHOIS sends the entered domain to a first-party Pages Function that then calls public RDAP / IANA infrastructure; HTTP Status sends the entered URL to a first-party Pages Function that fetches the selected destination; Today in History automatically calls the first-party `/api/today` function, which uses an in-code dataset and does not forward a user-entered value to a third party.
- About's "we collect nothing" and the FAQ's blanket "not stored" statements need careful reconciliation with optional GA4 analytics, browser-local persistence and route-specific request behavior. Analytics consent is not AdSense advertising consent.

This is source-level documentation only. No public About/FAQ/Privacy copy or storage/network behavior was changed. Preserve S1′ and keep all copy edits **PREPARED / NOT AUTHORIZED** until formal clearance. Do not claim the three known routes exhaust every network-capable tool; the full 121-tool request inventory is not complete. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center (including Regulatory/TCF) and Privacy & Messaging/CMP evidence.


---

## Latest main-site continuation — 2026-12-17 (htpasswd trust correction and release boundary)

- Mainline PR [#606](https://github.com/yqh-core/dev-tools/pull/606) was squash-merged as `071336d9673b6f91d832ab9dd3ebb32323c4aeea`. It removes the publicly visible default `admin / myPassword` credential from `/htpasswd-generator/`, starts with empty username/password fields, fails closed when omitted, masks both password-entry fields and reuses the shared unbiased rejection-sampling helper for APR1 salt characters.
- Exact PR-head CI [#49854010117](https://github.com/yqh-core/dev-tools/actions/runs/49854010117) and independent Verify [#49854010094](https://github.com/yqh-core/dev-tools/actions/runs/49854010094) passed; Main Chromium completed 580 passed / 0 failed, and CoderKit / API Studio Preview deployments succeeded.
- Post-merge CI [#49976263078](https://github.com/yqh-core/dev-tools/actions/runs/49976263078) and Verify [#49976263184](https://github.com/yqh-core/dev-tools/actions/runs/49976263184) completed SUCCESS. Production SEO smoke [#49976378270](https://github.com/yqh-core/dev-tools/actions/runs/49976378270) and crawl / quality gate [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328) subsequently completed SUCCESS. Cloudflare deployed exact application SHA `071336d`, confirmed by the live homepage build marker; the earlier `48c6a67` pointer is superseded.
- All user-facing products remain free. No paid tier, account, checkout, hosted storage, paid API, affiliate or sponsorship work was introduced.
- AdSense remains BLOCKED / UNKNOWN under Issue #196 pending current owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, account, CMP or consent setting changed.
- Public About / FAQ / Privacy copy remains held by S1′. The 121-route data-flow inventory is a source review, not a complete transitive dependency or Cloudflare/provider retention attestation; do not publish universal “nothing is stored” or “all tools are local-only” statements.
- No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed. No manual Production deployment, DNS, Cloudflare, Pages, Worker, billing or runner setting changed.
- Detailed release identity, Google Search Central review and next execution order: [2026-12-17 main-site SEO checkpoint](../methodology/execution-checkpoint-2026-12-17-mainline-current.md).



---

## Production verification after PR #606 — 2026-12-17

- Exact Main application commit `071336d9673b6f91d832ab9dd3ebb32323c4aeea` is now confirmed deployed to Cloudflare Pages. The wait job recorded the exact commit; the live homepage build marker returned that same SHA.
- Production SEO smoke [#49976378270](https://github.com/yqh-core/dev-tools/actions/runs/49976378270) **SUCCESS**. It verified the production root and canonical host, robots, Sitemap, sampled legacy noindex directives, tool/guide routes, unique social-card files, Unit Converter, Crontab Generator, Production enforcing-only CSP and the responsive browser flows.
- Production crawl [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328), crawl job [#154048315265](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154048315265), and quality gate [#154050316794](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154050316794) all **SUCCESS**: 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport failures, zero false positives, 26 out-of-scope links skipped.
- Tool-level diagnostics remain separately classified: five direct edge Brotli probes passed, while SiteOne's aggregate analyzer reported Brotli warnings for 251 HTML pages; its 502 security warning records are 251 wildcard ACAO and 251 generic CSP-strength warnings, not 502 HTTP responses. Existing Issue #195 is the source/security track; no CORS, CSP, Cloudflare or compression setting was changed.
- No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed. AdSense remains BLOCKED / UNKNOWN; all user-facing products remain free, and no account, CMP, consent or advertising setting changed.

