# Main-site guide uniqueness and content readiness audit — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Source baseline:** application code at PR #535 merge `1becd75c34bcbbc935b31dc924233bbc4f1894e2`; current documentation Main at audit time `34e79aa9a0bc5798ff81acce6602cd1b05c7f13a`.  
**Build evidence:** PR #535 exact-head Verify run [#49074506978](https://github.com/yqh-core/dev-tools/actions/runs/49074506978), Main validation job [#150955468314](https://github.com/yqh-core/dev-tools/actions/runs/49074506978/job/150955468314).  
**Methodology:** six-video integrated method + SEO Growth Engineering Skill v1.0, with the v1.1 operating model's SERP/intent, URL ownership, product-fact lock, content proof and release gates.  
**Scope:** DigDevBox main site only. No Search Console, GA4, Bing performance, traffic, ranking, ad-performance or revenue data accessed.

## Executive finding

The main site does **not** have a missing-guide-count problem. The verified source baseline has complete guide records and discovery wiring. The material content-quality constraint is **independent information value**:

- 121 tool routes have a guide record in both English and Chinese; both key sets are identical.
- The keyword map has 116 primary records plus 5 `alsoPaths`, covering all 121 unique tool routes. Five related JSON routes intentionally inherit the primary JSON Diff intent record; they are not separate keyword targets.
- Build output confirms 121/121 guide descriptions are distinct from their corresponding tool-page meta descriptions, 121/121 guide articles are generated and include FAQs, and the average article has 5.09 sections.
- All 121 guides are discoverable from their corresponding tool pages; 547 guide-to-guide links resolved to generated articles; the guide reachability check found 0 orphan guides.
- Only 78 of 121 guides pass the current internal Sitemap rule. The remaining 43 all pass the structural rule but have less than 30% measured sentence novelty versus their tool page.

**Interpretation:** 43 pages are generated, accessible and self-canonical; they are simply omitted from the Sitemap because the current editorial safeguard finds too much sentence-level overlap. This is not a `noindex` rule and does not prove search engines have or have not indexed them. The 30% novelty threshold is a local duplication safeguard, not a Google ranking factor.

## Exact build evidence

| Check | Exact result | Meaning |
|---|---:|---|
| Tool routes | 121 | Current source route registry |
| English / Chinese guide keys | 121 / 121, identical | No locale-key coverage gap |
| Primary keyword records + `alsoPaths` | 116 + 5 = 121 unique routes | Full route mapping; aliases inherit the owner record |
| Tool-page vs guide-page meta description distinction | 121/121 PASS | Each guide has a distinct meta description |
| Generated guide articles | 121 | One guide article for each tool with guide data |
| Guide pages with FAQ | 121 | FAQ section present on all generated guide pages |
| Average article sections | 5.09 | Structural richness, not proof of uniqueness |
| Guide-to-guide links | 547/547 resolve | No dangling guide links in this build |
| Tool-page guide entry links | 121/121 | Every guide is linked from its tool page |
| Guide discoverability | 121/121; 0 orphan | Every generated guide has a path from the tool entry |
| Novelty ratio | min 9.9%, median 33.3%, max 50.6% | Compared rendered guide text to its matching tool page |
| Sitemap-eligible guides | 78/121 | Structural rule + measured novelty >=30% |
| Omitted from Sitemap | 43/121 | All 43 fail novelty only; 0 fail structural shape |
| Sitemap route integrity | 206 URLs; 0 orphan | 7 static + 121 tool + 78 guide routes |
| Internal link inbound-count distribution | 21 with 1–2; 70 with 3–6; 115 with 7+ | Diagnostic only; 7+ is not a ranking-factor guarantee |

The job also reports 249 prerendered HTML routes plus one noindex application shell (250 registered HTML routes). Sitemap inclusion is 206 URLs; these are source/build counts, not Google crawl or indexation counts.

## The 43 guide exclusions and qualitative route priorities

P0 page-level source fact locks and editorial briefs are maintained separately in [P0 guide page-quality briefs](p0-guide-page-quality-briefs-2026-12-13.md). The briefs flag several existing claims needing review (notably custom format-token wording on Date Converter, the microseconds/2038 boundary on Unix Timestamp, and unconditional password-strength statements); no public text was changed.

All ratios below are from the same exact-head build. Keyword priority is the existing source-map qualitative priority, **not** search volume, traffic prediction or revenue potential.

### P0 — first editorial evidence cohort (5)

| Guide | Novelty | Existing target intent | Evidence-backed independent task direction |
|---|---:|---|---|
| `/jwt-parser` | 15% | JWT decoder / parser | Explain compact JWS segments, Base64URL decoding versus cryptographic verification, JOSE header and registered claims, NumericDate seconds, and safe handling. The product deliberately leaves the signature opaque and unverified. |
| `/date-converter` | 25% | Date format conversion | Explain when to choose ISO 8601, ISO 9075, RFC 3339, RFC 7231/UTC, Mongo ObjectId or Excel serial formats; use tested timezone-offset examples. |
| `/basic-auth-generator` | 25% | Basic Authorization header | Explain UTF-8 credential encoding, first-colon delimiter, control-character rejection, HTTPS, and the tested cURL / Node fetch / Python Requests examples. |
| `/unix-timestamp-converter` | 26% | Unix timestamp conversion | Explain seconds (up to 10 digits in the current detector) versus milliseconds (up to 13 digits), JS Date milliseconds, UTC output and the distinction from the broader date-format converter. |
| `/password-generator` | 27% | Password generator | Explain the real Web Crypto source, character-class controls, default ambiguous-character exclusion, length bounds and the distinction from the ordinary-random Token Generator. Do not claim passphrase mode; it is not implemented. |

### P1 — next editorial evidence cohort (26)

| Guide | Novelty | Source-map intent |
|---|---:|---|
| `/json-workspace` | 10% | JSON workspace / integrated data workflow |
| `/crontab-generator` | 17% | Five-field Unix cron expression generation |
| `/text-to-unicode` | 19% | Text-to-Unicode conversion |
| `/hmac-generator` | 20% | HMAC generation |
| `/image-resize` | 22% | Image resizing |
| `/image-to-pdf` | 22% | Image-to-PDF conversion |
| `/nanoid-generator` | 23% | Nano ID generation |
| `/image-compress` | 23% | Image compression |
| `/image-color-picker` | 23% | Image colour inspection |
| `/favicon-generator` | 23% | Favicon generation |
| `/color-converter` | 24% | Colour conversion |
| `/html-entities` | 24% | HTML entity encoding / decoding |
| `/html-wysiwyg-editor` | 24% | Visual HTML editing |
| `/prepare-deployment` | 24% | Deployment readiness checks |
| `/color-contrast-checker` | 25% | Colour contrast inspection |
| `/json-minify` | 25% | Inherits the P1 JSON Diff primary record as an `alsoPaths` sibling; not an independent keyword target |
| `/qrcode-generator` | 27% | QR-code generation |
| `/image-crop` | 27% | Image cropping |
| `/git-memo` | 27% | Git command / workflow reference |
| `/text-diff` | 27% | Text comparison |
| `/csv-to-json` | 28% | CSV-to-JSON conversion |
| `/bcrypt` | 29% | bcrypt hash generation / verification |
| `/rsa-key-pair-generator` | 29% | RSA key-pair generation |
| `/json-to-toml` | 29% | JSON-to-TOML conversion |
| `/list-converter` | 29% | List transformation |
| `/toml-to-json` | 29% | TOML-to-JSON conversion |

### P2 — preserve as supporting content candidates (10)

`/camera-recorder` (24%), `/mac-address-generator` (24%), `/text-to-nato-alphabet` (25%), `/rmb-uppercase` (25%), `/ipv4-address-converter` (25%), `/roman-numeral-converter` (26%), `/mime-types` (27%), `/random-port-generator` (27%), `/phone-parser-and-formatter` (27%), and `/morse-code-converter` (29%).

### P3 — do not prioritize for acquisition content (2)

`/http-status-checker` (17%) and `/http-status-codes` (18%). The keyword map already records these as low-return / poor primary acquisition targets under its qualitative SERP assessment. Preserve their genuine product/reference role; do not make editorial work a volume quota.

## First P0 source review — Password Generator correctness

Source review found a concrete character-pool bug in `src/tools/password-generator/password-generator.service.ts`: the lowercase source literal is `abcdefghijklmnopqrsuvwxyz`, which omits the letter `t`. Therefore, with lowercase enabled, the generator can never produce `t`, despite promising the lowercase alphabet.

This is separate from the guide novelty issue, but both affect this P0 route's task quality. The current working branch:
- factors deterministic character-pool construction into `buildPasswordAlphabet()`;
- restores the full lowercase alphabet while preserving the existing default exclusion of visually ambiguous `l` and `o`;
- adds deterministic unit regressions for default and ambiguity-enabled lowercase pools.

No unit test, build or browser test has been run on this branch yet. Treat the change as a source-reviewed candidate until exact-head validation passes.

## Editorial and release policy

Do **not** lower `GUIDE_MIN_NOVEL_RATIO` to 0.25 merely to admit the 43 excluded pages. Do not bulk paraphrase, pad word count, add new URLs, clone guide pages or add FAQ blocks that merely restate the tool UI.

The useful route is to enrich selected existing guide records with original, task-specific material (primarily `articleOnlySections`) only when it demonstrably solves a distinct learning/debugging job: tested workflows, accurate examples, edge cases, format interoperability, output interpretation and explicit limitations. Every statement must be supported by current product source or a reproducible test.

The S1′ public-copy freeze still applies. This audit is an **internal planning/evidence artifact only**. It does not authorize edits to public English or Chinese tool/guide copy, titles, H1s, descriptions, FAQs, Sitemap policy or indexation metadata. Prepare page-specific evidence and briefs; publish only after the formal coordinated EN/ZH copy-clearance gate is recorded.

## Internal-link follow-up

The build's internal link graph has 21 Sitemap routes with only 1–2 inbound links, despite zero orphan routes. First review the following exact low-inbound guide set and decide whether a genuinely relevant link already exists but is missing from the task graph; do not add links solely to reach seven:

- 1 inbound: `/guides/json-to-get-params/`, `/guides/keycode-info/`, `/guides/lorem-ipsum-generator/`, `/guides/markdown-to-html/`, `/guides/og-meta-generator/`, `/guides/svg-placeholder-generator/`, `/guides/today-in-history/`.
- 2 inbound: `/guides/ascii-table/`, `/guides/base-converter/`, `/guides/base64-string-converter/`, `/guides/benchmark-builder/`, `/guides/email-normalizer/`, `/guides/eta-calculator/`, `/guides/iban-validator-and-parser/`, `/guides/math-evaluator/`, `/guides/percentage-calculator/`, `/guides/reaction-time-test/`, `/guides/regex-memo/`, `/guides/sql-prettify/`, `/guides/wifi-qrcode-generator/`, `/random-port-generator/`.

This is a source/build-level discovery diagnostic only. The build itself labels 7+ inbound links a heuristic, not a ranking signal.

## Reconciliation and next order

1. Complete PR #540's direct `/api-debugger/` route acceptance. Initial CI and API Studio validation passed; first Main Verify failed because four new tests targeted the `c-input-text` wrapper instead of the native input/textarea (the 522 pre-existing Chromium tests passed). Commit `f1be8aaac692b6bf9bb4014ccbf81fbafaf9901e` fixes those selectors; new exact-head CI/Verify is pending. Do not merge until both corrected exact-head workflows pass and the PR is re-fetched at the same SHA.
2. Validate the Password Generator character-pool fix in this working branch, then run the existing exact-head CI and Verify gates once as a cohesive batch.
3. Prepare P0/P1 guide evidence briefs; do not edit protected public copy under S1′.
4. Review the 21 low-inbound Sitemap routes for genuine missing task-context links only; no indiscriminate related-link expansion.
5. Keep AdSense BLOCKED / UNKNOWN until owner-side Sites, ads.txt, Policy Center and Privacy & messaging / CMP evidence is available. No request, account, consent, ad-placement or public disclosure change is authorized by this audit.

No traffic, rankings, Search Console, GA4, Bing performance, ad-performance or revenue metrics were accessed.
