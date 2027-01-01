# Dynamic Rule Maintenance

Search policies, Search Console reports, rich result eligibility and AI search interfaces change. For policy-sensitive work, verify current Google Search Central/Search Console official docs and change logs. Record URL, title, check date, scope, summary and site impact. Do not rely on old tutorials, forum claims or AI memory. Update this file and CHANGELOG; never modify a website automatically.

## Google Search Central — December 2026 applicability and community cross-check (checked 2026-12-29)

**Official changelog reviewed:** https://developers.google.com/search/updates

- **2026-12-11 — UGC Fresh Data Program:** Google clarified eligibility for public forum and Q&A platforms, including creator attribution and QAPage examples. This does not apply to DigDevBox's developer-tool product; do not add forum/Q&A features or structured data merely to pursue this program.
- **2026-12-09 — explicit video file crawling:** the update concerns sites hosting significant amounts of explicit video content. It is not relevant to DigDevBox's current product or content; no video SEO implementation is indicated.
- **2026-12-07 — Sitemap correctness:** preserve valid XML and W3C Datetime semantics; when a time is included in `lastmod`, include its timezone. Update `lastmod` only for significant, verifiable page changes, not routine deployments.
- **2026-12-02 — AI documentation consolidation:** Google consolidated AI feature guidance into its AI optimization guide. Continue ordinary people-first SEO; do not create AI-only schema, query-fanout pages, generic AI claims or a separate SEO subsystem.

### Recent Search Central Community cases (qualitative only)

- **2026-12-27 — discovered URLs without a recorded crawl despite sitemap processing:** https://support.google.com/webmasters/thread/482827204/two-urls-remain-discovered-with-no-recorded-crawl-despite-successful-sitemap-processing?hl=en-CA . The discussion distinguishes a current live test from a stored inspection snapshot and highlights referring-page discovery. Treat this as an example of diagnostic questions, not a Google rule or diagnosis of DigDevBox.
- **2026-12-25 — relaunched site with crawled-not-indexed pages:** https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december?hl=en-GB . The accepted answer discusses unique page value and avoiding templated/scaled content. It is anecdotal and does not establish the cause for another site.

**DigDevBox operational decision:** keep important existing pages linked through descriptive crawlable HTML anchors; maintain canonical/indexable/useful Sitemap entries; preserve one canonical page per real task; improve an existing tool only when it materially improves task completion or unique explanation. Do not repeatedly resubmit Sitemap, bulk-request indexing, create near-duplicate routes or infer a site-specific cause from community cases. No GSC, traffic, ranking or indexing data is required for this rule update.

**Maintenance boundary:** official documentation determines policy; Community answers are qualitative user-language and diagnostic context only. This update changes knowledge documentation only and authorizes no site, route, metadata, Sitemap, public-copy or Production change.

## Google Search Central — JavaScript canonicalization and noindex (checked 2026-12-29)

**Scope:** Google Search crawling, rendering, canonical selection and indexability for JavaScript-powered HTML pages. These rules are current platform guidance, not a ranking guarantee.

### 2025-12-17 — canonical URL consistency before and after rendering

Google's canonicalization guidance says to make the preferred URL clear in the original HTML and keep JavaScript from changing that canonical link. For indexable JavaScript pages:

- Prefer one absolute, self-consistent canonical in the original HTTP HTML response.
- After rendering/hydration, retain exactly one canonical element with the same canonical URL; do not append a competing canonical or change its `href`.
- If the canonical genuinely cannot be provided in the original HTML, omit it there and add it only after rendering. Do not emit a temporary or conflicting source canonical.
- Align canonical signals where applicable: redirects, internal links, `rel="canonical"` and Sitemap entries should point to the same preferred URL. A canonical is a signal, not a command to Google.
- Keep the canonical in the HTML `head`, use an absolute URL, and inspect the actual initial response and rendered document rather than relying on source-code intent alone.

**DigDevBox application:** the Main SSR/prerender and hydrated tool layout share `canonicalUrl()`. PR #613 adds a browser regression for the existing `/json-workspace/` route that compares the original response and post-hydration canonical, requiring exactly one in both states and identical absolute URLs. This confirms the existing design; it does not authorize a canonical policy or route change.

### Reconciled operational acceptance — Google updates dated 2025-12-17 and 2025-12-15 (reviewed 2026-12-29)

Google's documentation update history dates the canonicalization clarification to 2025-12-17 and the JavaScript `noindex` clarification to 2025-12-15. This 2026-12-29 entry records a current re-check and translates those existing rules into Main acceptance checks; it is not a new December 2026 Google policy update:

- **Canonical:** Prefer one canonical in the original HTML. If JavaScript also sets a canonical, it must match the original HTML URL. If the canonical cannot be emitted in the original HTML, omit it there and inject it during rendering. Do not emit multiple or conflicting canonical elements. Keep redirects, internal links and Sitemap aligned with the chosen canonical.
- **Initial noindex:** Google may skip rendering and JavaScript execution after it sees `noindex`. An indexable page must not ship initial-HTML `noindex` expecting hydration to remove it. For a genuinely non-indexable error state in an SPA, a client-injected `noindex` can be used as documented; prefer a meaningful HTTP status when the server can return one.
- **Acceptance evidence:** inspect raw HTTP HTML, response headers, rendered DOM and Sitemap membership as separate surfaces. Assert the intended canonical is singular and consistent, and the initial robots directive matches the route's explicit indexability policy. Do not treat a successful render as permission to reverse a source-level `noindex`.

**DigDevBox application:** keep the existing canonical registry and app-shell exceptions. Public tool/guide pages intended for indexing must not inherit `/api-studio/`'s intentional app-shell noindex policy. This is a QA clarification only; no canonical, robots, route or Sitemap behavior is changed by this note.

### 2025-12-15 — noindex and JavaScript rendering

Google may skip rendering and JavaScript execution after it encounters an initial `noindex` directive; changing or removing that directive later with JavaScript is not a reliable indexability strategy. Therefore:

- A page intended to be indexed must not ship `noindex` in its initial HTML expecting hydration to remove it.
- A deliberately non-indexable app shell may use source-level `noindex` when that is the approved product/indexation design. Keep its canonical and Sitemap treatment consistent with that design.
- Test robots directives in the original HTTP response, not only the hydrated DOM. Treat source HTML, HTTP `X-Robots-Tag`, rendered output and Sitemap membership as separate evidence.

**DigDevBox application:** `/api-studio/` is deliberately an app-only, non-indexable shell. Its source `noindex,follow`, no-canonical and no-Sitemap treatment is intentional; do not copy that rule to public tool or guide pages.

### 2025-12-09 — smaller core updates

Google clarified that smaller core updates can happen continuously, not only during named broad core updates. Do not treat a named update as the only time content improvements can matter, and do not attribute a site's change to a particular update without evidence. Continue improving usefulness, task completion and technical integrity; do not make reactive bulk changes based only on update timing.

- **2026-12-27 discovered-not-indexed discussion:** [Only homepage indexed; most pages discovered but currently not indexed](https://support.google.com/webmasters/thread/482788433/only-homepage-indexed-most-pages-discovered-currently-not-indexed?hl=en) contains a Product Expert's site-specific checklist covering old/new URL references, sitemap/internal links, low-value archive/parameter URLs and original content. It is a WordPress example, not a diagnosis for DigDevBox.
- **2026-12-28 crawled-not-indexed discussion:** [Previously visible pages now crawled but not indexed](https://support.google.com/webmasters/thread/482974269/why-did-previously-visible-cast-and-drama-pages-become-%E2%80%9Ccrawled-%E2%80%93-currently-not-indexed%E2%80%9D) reports successful fetches and self-canonicals alongside sitemap processing errors for some URLs. It is unresolved and does not prove a Google defect or a cause for another site.

### Official sources reviewed

- [Latest Search Central documentation updates](https://developers.google.com/search/updates) — JavaScript canonicalization (2025-12-17), JavaScript `noindex` clarification (2025-12-15), crawling documentation migration (2025-12-18), and separate December 2026 updates including Sitemap guidance (2026-12-07).
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — canonicalization and `noindex` handling for JavaScript pages; the relevant update dates are 2025-12-17 and 2025-12-15.
- [Canonicalization best practices](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) — canonical signals, source/rendered HTML and URL consistency.

**Maintenance rule:** re-check these sources before future JavaScript rendering, canonical, robots/noindex, URL consolidation or Search update-sensitive work. This knowledge update does not authorize website, page-copy, canonical, robots, Sitemap or Production changes.

## Google Search Central — Sitemap, 404 and AI-search guidance (checked 2026-12-28)

**Scope:** official documentation updates relevant to existing DigDevBox routes, Sitemap generation, removed URLs and future AI-search discovery. These updates do not authorize traffic-report inspection, new URLs or automatic website changes.

### 2026-12-07 — Sitemap lastmod and XML correctness

Google's documentation now explicitly restates W3C Datetime requirements for the Sitemap lastmod value:

- A date-only value is valid; if a time is included, include a timezone offset.
- lastmod must reflect the last significant page update (main content, structured data or links), not a build timestamp, copyright-year change or routine deployment.
- Manually maintained XML must use valid XML characters and quotes; do not paste typographic curly quotes into markup.
- Keep sitemap index and child sitemap timestamps semantically accurate; do not touch generated Sitemap output merely to make it look newer.

**DigDevBox application:** retain the existing generated Sitemap source of truth. Only change its date semantics if a source-level test proves a real mismatch; do not stamp every route with the latest deployment time.

### 2026-11-27 — removed URLs and 404/410 handling

Google consolidated its crawling-error guidance:

- Remove permanently removed URLs from XML Sitemaps.
- Let removed URLs return a real 404 or 410; Google treats them equivalently for indexing, while 410 may reduce repeat crawling sooner.
- Do not block a removed URL with robots.txt, because Google must be able to fetch it and observe the status.
- Do not redirect unrelated removed URLs to the homepage or serve fake placeholder content; these patterns can become soft 404s. Redirect only to a genuinely equivalent replacement.
- Update internal links when a destination is removed or replaced.

**DigDevBox application:** keep true 404/410 behavior, route inventory and Sitemap membership aligned. A successful 200 crawl of current routes does not justify catch-all redirects or retaining dead URLs in the Sitemap.

### 2026-12-02 and 2026-12-01 — AI Search documentation consolidation

Google consolidated its AI features documentation into the AI optimization guide and reiterated that generative AI features use core Search ranking and quality systems. Existing Search best practices remain relevant:

- Build content around real user tasks, useful first-hand expertise and accurate answers.
- Do not create separate pages for every query/fan-out variation or mass-generate pages without added value.
- Fact-check assisted/generated material, including titles, descriptions, structured data and image text.
- There is no separate AI-only schema, guaranteed AI citation technique or shortcut that replaces indexability and usefulness.

**DigDevBox application:** no AI-generated route expansion, query-fanout guides or generic AI-powered positioning. Demonstrate tool behavior, supported inputs, edge cases, output correctness and meaningful limitations on the existing canonical page. Do not query Search Console AI reporting during the current no-traffic-inspection phase.

## Google Search Central Community — qualitative field signals (checked 2026-12-29)

Community responses are not official Google policy and may be incomplete or incorrect. Use them only to identify recurring questions and possible diagnostic dimensions, not as ranking evidence or a reason for bulk changes.

- **2026-12-25 relaunch / tool-page discussion:** a Diamond Product Expert described Crawled — currently not indexed as an index-selection decision rather than a direct crawl error, and pointed to unique value and scaled/templated content as possible factors. The original poster discussed a tool-heavy site; anecdotal page counts are deliberately not repeated here.
- **2026-06-28 tool/converter discussion:** a Gold Product Expert noted that similar converter/tool pages can be technically crawlable yet still offer insufficient distinct value, and that a Sitemap is only a discovery hint; natural internal links and genuinely useful page differences still matter.

**Operational rule:** if a future, explicitly authorized indexation investigation is needed, compare a small representative set of existing pages by task completeness, unique functionality, outputs, examples, supported formats, failure handling, first-hand evidence, canonical consistency and meaningful internal links. Do not mass-rewrite pages, repeatedly request indexing, or infer the cause from a forum post. This is a future diagnostic rubric only; no GSC or traffic data was accessed in this update.

### Official sources reviewed

- [Latest Search Central documentation updates](https://developers.google.com/search/updates) — December 17/15/9, December 7, December 2 and November 27 entries.
- [Build and submit a Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) — W3C Datetime and significant-change semantics for lastmod.
- [Troubleshoot crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors) — 404/410, robots.txt and removed URL handling.
- [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) — core SEO remains foundational; avoid scaled query-fanout content.
- [How to be heard within the AI search conversation](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation) — unique expertise and useful experiences.
- [Google Search Central Community — relaunch / tool-page discussion, 2026-12-25](https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december?hl=en).
- [Google Search Central Community — tool/converter page discussion, 2026-06-28](https://support.google.com/webmasters/thread/445453192/google-is-not-crawling-my-website-completely-and-many-pages-are-not-indexed?hl=en).

**Maintenance rule:** re-check official docs before changing Sitemap, 404/410, robots, canonical, JavaScript rendering or AI-search-sensitive work. Forum signals may guide questions but never override official docs or current source/test evidence.



## Google Search Central — consolidated ranking principles (checked 2026-12-31)

The official Search Central changelog records a **2026-11-24** addition of a consolidated ranking section, including [Our principles for ranking results](https://developers.google.com/search/docs/ranking/principles-for-ranking-results), [How to stay informed on Google Search ranking updates](https://developers.google.com/search/docs/ranking/updates) and [Submit feedback about ranking changes](https://developers.google.com/search/docs/ranking/feedback). The ranking-principles page is marked last updated 2026-12-01 UTC.

The principles reinforce three points relevant to DigDevBox: users come first; ranking systems evaluate usefulness across classic Search and generative AI result experiences without a preferred result type; and Google evaluates changes through usefulness testing and quality evaluation. These are platform principles, not a deterministic ranking formula, site score or new technical requirement.

**DigDevBox application:** continue measuring product quality through source-backed task completion, correct outputs, edge cases, actionable errors, recovery, accessibility and truthful data-flow disclosure. Do not invent an E-E-A-T score, target word count, AI-specific ranking tactic, special schema layer or query-fanout page set. Preserve the existing route/cluster architecture and six-video methodology. No route, content, metadata, canonical, robots, Sitemap or Production change is authorized by this knowledge update.

**Sources checked 2026-12-31:** [Search Central documentation updates](https://developers.google.com/search/updates); [Our principles for ranking results](https://developers.google.com/search/docs/ranking/principles-for-ranking-results); [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide); [Helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).


## Google Search Central — 2026 year-end review and current applicability (checked 2027-01-01)

**Official sources reviewed:**
- [Latest Search Central documentation updates](https://developers.google.com/search/updates)
- [Thank you, 2026! — Search Central year-end recap (2026-12-29)](https://developers.google.com/search/blog/2026/12/thank-you-2026)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Troubleshoot crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)
- [Google Search Central Community — indexing and ranking FAQ](https://support.google.com/webmasters/community-guide/368537385/google-search-indexing-and-ranking-faq?hl=en)

### What changed / what did not

- The Dec 29 year-end recap summarizes 2026 Search and Search Central work, including the generative-AI optimization guide, attribution/factuality guidance, AI-related reporting, crawling documentation and refreshed fundamentals. It is a recap, not a new DigDevBox-specific ranking rule.
- The live documentation changelog's latest 2026 entries remain Dec 11 (UGC Fresh Data Program), Dec 9 (explicit video file crawling) and Dec 7 (Sitemap XML / timezone-qualified W3C Datetime `lastmod`). The UGC and explicit-video changes do not apply to DigDevBox's current developer-tool product.
- The Dec 7 Sitemap clarification remains applicable: use valid XML; when a time is included in `lastmod`, include a timezone; only report significant, verifiable page changes. Do not set `lastmod` to routine build/deploy time.
- Google's JavaScript SEO guide reiterates the crawl → render → index processing model, crawlable `href` links, consistent original/rendered canonical URLs, caution with initial `noindex`, and the practical value of server-side/pre-rendered HTML for users and crawlers. A successful HTTP 200 or render does not guarantee indexing.
- Google's crawling troubleshooting guide reiterates that Sitemap inclusion is a hint, not a guarantee; standard crawlable internal links and useful page content remain important. Avoid repeated unchanged Sitemap submissions, irrelevant URLs, redirect chains and low-value duplicate/parameter pages.
- Community FAQ material is useful for interpreting common questions, but individual cases are not authoritative diagnoses or ranking evidence. Do not turn anecdotal reports into bulk site changes.

### DigDevBox operating decision

1. Keep the existing 121 canonical routes / 26 clusters and current keyword-to-URL map; no route expansion or parallel AI SEO layer.
2. Preserve crawlable HTML links, canonical/source/render parity, meaningful status codes and accurate Sitemap entries.
3. Prioritize actual task completion and product truth on existing routes. The open #787 persistence/privacy/source-to-copy reconciliation is a content-quality and trust prerequisite; do not publish piecemeal copy while its integrated acceptance and formal-copy gates remain open.
4. Keep #730 deployment-transition marker parity fail-closed; docs-only checks are not Production acceptance.
5. Continue all-free/local-first. No GSC, GA4, traffic, rankings, clicks, impressions, query-volume, advertising-performance or revenue data was accessed for this update.

**Maintenance boundary:** this is a knowledge-base update only. It authorizes no application code, route, public/legal copy, canonical, robots, Sitemap, consent, ad, infrastructure or Production change. Official documentation determines policy; Community posts provide qualitative context only.


## Google Search Central — 404/410 handling and removed URLs (rechecked 2027-01-01)

The Search Central documentation changelog records a 2026-11-27 expansion of its 404 troubleshooting guidance. The current [Troubleshoot Google Search crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors) page was last updated 2026-12-07 UTC and gives the following operational rules:

- A genuine 404 or 410 for a URL that never existed or has been permanently removed is normal; it does not by itself cause a manual action or harm the site's overall indexing/ranking. Unknown, mistyped URLs can generally remain 404.
- Known 404/410 URLs do not reduce Google's crawl-capacity limit or meaningfully consume crawl budget. Do not treat every reported 404 as a defect or redirect target.
- Remove permanently removed URLs from XML sitemaps. Do not block those URLs in robots.txt when Google still needs to fetch the response and observe the 404/410.
- Do not redirect unrelated removed URLs to the homepage and do not replace them with fake placeholder pages; Google may treat these as soft 404s. Use a permanent 301 only when an equivalent replacement page exists.
- A custom 404 page may help users discover valid destinations, but the HTTP response must remain 404. A missing page returning 200 is a soft-404 risk.
- For soft 404s where content still exists, inspect the rendered page, critical resources and response status before changing indexability.

**DigDevBox application:** retain URL-intent-based disposition and exact HTTP/canonical/sitemap evidence. Preserve legitimate 404/410 responses; restore only accidentally removed content; use a one-hop 301 only for a genuinely equivalent replacement; remove retired URLs from the sitemap; never use a homepage catch-all or robots.txt block as a shortcut. Do not infer a current defect or make bulk changes from historic reason counts. This guidance supplements the existing URL-level reconciliation workflow; it does not authorize a crawl, Search Console inspection, route change, redirect, robots, sitemap or Production mutation.

**Official sources checked 2027-01-01:**
- [Search Central documentation updates — 2026-11-27](https://developers.google.com/search/updates)
- [Troubleshoot Google Search crawling errors](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors) (last updated 2026-12-07 UTC).
