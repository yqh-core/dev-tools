# DigDevBox main-site SEO profile

Profile owner: DigDevBox project owner  
Last verified against repository source and exact PR #542 build: 2026-12-13  
Repository: `yqh-core/dev-tools`

## Site identity

- Product/site: DigDevBox, a collection of practical developer utilities and task-focused workspaces.
- Positioning: **Fast, privacy-friendly developer tools for everyday workflows.**
- Canonical origin: `https://www.digdevbox.com` (source: `src/seo/site.ts`, `SITE_ORIGIN`).
- Canonical host: `www.digdevbox.com`; non-root canonical paths use a trailing slash through `normalizePath()`.
- Main audience: developers and technical users who want to complete a concrete everyday workflow quickly.
- Current content strategy: English-first for the US/EU search scope, with Chinese runtime localization where the product and guides support it.
- Locale registry facts checked 2026-12-09: `DEFAULT_LOCALE = 'en'`; `ENABLED_LOCALES` currently contains `en` and `zh`; `PLANNED_LOCALES` lists `es`, `ja`, `de`, and `fr` but these are not enabled. Recheck `src/i18n/languages.ts` before reusing these values.

## Locale delivery and indexation boundary — verified 2026-12-09

The application supports English and Chinese runtime localization, but the current SEO delivery model is **single-URL / English-prerendered**, not a separate indexable URL set for each locale:

- `src/i18n/languages.ts` has `URL_LOCALIZED = false` and `DEFAULT_LOCALE = 'en'`.
- `scripts/build-seo.mjs` prerenders the default locale, so the generated crawl-facing HTML is English by default.
- A visitor can switch the client-side interface and available guide copy to Chinese, but that switch does not create a distinct `/zh/` canonical route or a separately crawlable Chinese document.
- `buildAlternateLinks()` deliberately emits the English self-reference and `x-default` to the same canonical URL in single-URL mode. It does not emit a Chinese `hreflang` pointing at that same English HTML.
- Open Graph `og:locale:alternate` can describe a social locale alternative; it does not establish an independently indexable Chinese page.
- Therefore describe current SEO indexation scope as **English-first, single-URL**. Do not claim that Chinese search landing pages or full multilingual SEO are live. The presence of Chinese UI/guide strings alone is not evidence of localized search coverage.

This boundary is intentional and protected against false alternates. A future multilingual SEO project must meet the separate-URL requirements in `CONSTRAINTS.md` before changing `URL_LOCALIZED` or expanding the sitemap.
 
## Product and page model

The main site is a product-led utility site, not a generic article directory. A successful tool task is the primary user outcome; reuse and commercial outcomes are downstream measures, not assumptions to insert into copy.

Use the actual application registry and product implementation as the source of truth:

- `src/tools/index.ts` and the tool modules — available tools and implemented behavior.
- `src/seo/routes.ts` — static SEO route registry.
- `src/seo/tool-page.ts` — generated tool-page SEO entries and their guide data.
- `src/tools/guides.en.ts` and `src/tools/guides.zh.ts` — localized usage guidance.
- `src/seo/guide-articles.ts` — indexable guide-article registry.
- `src/seo/keyword-map.ts` — intent hypotheses, candidate/landed state and protected title mappings.
- `src/seo/clusters.ts` — task-based related-tool and workflow relationships.
- `src/seo/site.ts` — canonical origin and URL normalization.

Tool pages should help a visitor perform the task immediately. Explain the actual input, output, important options, steps, examples, limitations and privacy/data flow only where verified from the implementation. Guides must also solve an independent learning or debugging task; they are not filler added to support a tool URL.

## Free product, search acquisition and revenue model

Owner decision effective 2026-12-13: all DigDevBox products and user-facing features are free. No paid tier, subscription, paywall, account upgrade, paid API usage, paid download or B2B/team monetization is part of the product strategy.

For the main site, Google organic Search is the primary discovery/acquisition channel. SEO does not itself pay a publisher; Google AdSense is the intended advertising revenue mechanism, only on properties that individually qualify and are approved. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, ads.txt, Policy Center and Privacy & messaging / CMP evidence. Ads must not obscure task controls or masquerade as product UI.

This is a portfolio-wide pricing decision, but this profile remains scoped to yqh-core/dev-tools. DigImg and Blueprint Atlas are separate repositories and retain their own implementation, rights, privacy and release gates. See [All-free Google Search / AdSense model](commercialization/free-first-google-search-adsense-model-2026-12-13.md).

## Existing strategy and dated baseline

The current operating synthesis is `methodology/digdevbox-seo-operating-model-v1.1.md`. It treats SEO as a chain:

Search demand → intent → genuine product capability → canonical page → discoverability → task completion → reuse → commercial value.

Issue #64 and the 2026-12-13 source reconciliation confirm 121 tool routes, mapped by 116 primary keyword-map records plus 5 intentional `alsoPaths` aliases, covering 121 unique routes. The five aliases inherit their owner record's intent and are not independent primary keyword targets. These are repository registry facts, not Sitemap counts, indexed-URL counts, search-demand estimates or traffic forecasts.

## Guide uniqueness and Sitemap baseline — verified 2026-12-13

The exact PR #542 Verify build [#49107806970](https://github.com/yqh-core/dev-tools/actions/runs/49107806970), Main validation job [#151060433472](https://github.com/yqh-core/dev-tools/actions/runs/49107806970/job/151060433472), reports:

- 121 tool routes have matching English and Chinese guide records (121 / 121 keys, identical).
- 121 guide article pages are generated; 121 include FAQ sections; average guide structure is 5.09 sections.
- 547 guide-to-guide links all resolve; 121/121 tool-page guide-entry links exist; 0 generated guides are orphaned.
- Rendered sentence novelty versus each corresponding tool page ranges from 9.9% to 50.6% (median 33.3%). The existing internal 30% threshold includes 78/121 guides in the Sitemap. The other 43 pass the structural rule but fail novelty only; they remain generated, accessible and self-canonical, but omitted from the Sitemap.
- This threshold is an internal duplicate-content safeguard, not a Google ranking factor or indexation signal. It must not be lowered or met through bulk paraphrasing/word-count padding.
- The Sitemap contains 206 URLs: 7 static pages + 121 tool pages + 78 eligible guides. This is a build registry count, not a Google crawl/index count.

The next editorial investment is source-backed independent guide material for the P0/P1 tasks listed in [the guide content readiness audit](methodology/guide-uniqueness-content-readiness-audit-2026-12-13.md) and the [P0 guide page-quality briefs](methodology/p0-guide-page-quality-briefs-2026-12-13.md). The briefs flag product-claim mismatches for review; they do not authorize public edits. Public guide text remains held under S1′ until formal EN/ZH clearance.

## Current P0 product correctness finding — Password Generator

Source review on 2026-12-13 found that the lowercase character literal omitted `t` even though lowercase was an enabled character class. PR [#542](https://github.com/yqh-core/dev-tools/pull/542) is merged as `3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4`: it factors testable alphabet construction, restores the complete lowercase alphabet, preserves the default exclusion of visually ambiguous glyphs and adds deterministic default/ambiguity-enabled regression tests. Exact CI passed 158 files / 1,783 unit tests; Verify passed 526/526 Chromium and build. Exact Main Production smoke/crawl remain pending the Cloudflare Pages `coderkit` deployment check at this profile update.

## Evidence and decision principles

- Use current source, reproducible tests and dated SERP observations to support decisions.
- Label findings VERIFIED, BASELINE, TO_VERIFY, RECOMMENDATION or BLOCKED.
- Keyword-map priority is qualitative; it is not search volume, CPC, ranking probability or revenue forecast.
- Match one primary intent to one canonical page. Check SERP format and cannibalization before proposing a new URL.
- Prefer improving an existing page or product experience when it solves the same intent.
- Technical correctness enables discovery; it does not guarantee crawling, indexing, rankings, clicks or revenue.
- Separate search visibility, tool starts, successful tasks, reuse and revenue.

## Scope isolation

This profile covers only the DigDevBox main-site implementation in `yqh-core/dev-tools`. Do not mix changes from other repositories, sub-sites or products into this work. A cross-site reference may be documented when relevant, but it does not authorize changing another system.
