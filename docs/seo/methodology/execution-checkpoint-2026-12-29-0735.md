# DigDevBox Main SEO execution checkpoint — 2026-12-29 07:35 +08

## Scope and operating constraints

- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Mainline documentation HEAD at checkpoint: `799db9ad11236f9b08c4c65990aed83110049acf`, following merged PR #729.
- Do not inspect or use GSC, GA4, traffic, impressions, clicks, rankings, search volume, ad performance or revenue data.
- Preserve the six-video methodology, S1–S12 / S1′ freeze, current keyword map / route / cluster architecture, all-free and browser-local-first product boundary. Sister-site SEO implementation remains queued until Main closure.
- Never transmit, sell or forward free-tool inputs. Any future lead referral must be a separate optional, explicit, user-initiated and revocable submission disclosing recipient, purpose and exact fields.

## Verified Mainline changes

- PR #729 merged at `799db9ad11236f9b08c4c65990aed83110049acf`: current Google AI Search guidance addendum and updates to the SEO entrypoint / Main batch plan.
- PR #729 post-merge Main CI #52408735959: SUCCESS.
- PR #729 post-merge Verify #52408735956: SUCCESS.
- PR #728 merged at `3bd50ece553fd8ccadcf0e2a8528b50bac80c8b4`: dated Main-only execution checkpoint and plan reconciliation.
- These are documentation / governance updates. Do not infer a new application deployment from them.

## Production acceptance: keep the three gates separate

- Latest confirmed Production application marker: `f0fbf14838160225c07bdf046c437f9d893b08c7`.
- Main-only Production Crawl run #52406662096: PASS; 260/260 URLs HTTP 200, zero 404, redirect hops or crawler transport errors; 26 out-of-scope links skipped.
- Production Smoke run #52406662093: FAILED / unresolved. The first concurrent homepage pair returned HTTP 200 but different build markers for Googlebot and a normal browser. Four immediate sequential probes then returned the accepted marker for both user agents. The deployment-specific Preview returned 404 for Googlebot and 200 for a normal browser; this is Preview-only evidence and does not prove a Production-domain Googlebot block.
- Homepage Production Visual: not freshly accepted in that Smoke run; its job was skipped.
- Root cause remains UNKNOWN. Do not attribute this to Cloudflare cache, DNS, Pages, billing or a serving component without reproducible evidence. Do not purge cache, change Cloudflare/Pages/DNS, weaken the fail-closed marker check, or rerun hosted Actions merely to reproduce it.

## WSL identity and next diagnostic gate

- The connected owner inventory currently exposes 18 `yqh-core` repositories; an owner-scoped repository search for WSL returned no repository. The separately mentioned open-source WSL environment therefore remains unidentified in the connected GitHub account.
- The in-repo `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is a local-validation runbook, not proof that the separate open-source WSL project was identified or executed.
- DigImg's `digimg-wsl2` runner and private runner instructions remain repository-scoped to DigImg; do not reuse them for Main or alter runner routing.
- The prior conversation record also contains no exact WSL repository URL or entrypoint. No WSL execution is claimed.
- Required next evidence: exact repository URL (or owner/name) and entrypoint for the user's open-source WSL environment. Once identified, inspect its README, scripts, dependencies and network/credential handling, then use only its documented read-only probe path.
- Probe Production homepage in multiple concurrent and sequential rounds with Googlebot and normal-browser user agents. Record UTC time, status, final URL, marker, body size, CF-Ray, cache headers and user agent. Probe Preview separately. Do not log secrets or user data.
- Acceptance: either stable cross-UA Production markers across repeated rounds, or reproducible timestamped mismatch evidence with CF-Ray data. WSL output is diagnostic evidence only, not a GitHub check, Production acceptance or Google indexing evidence.

## Current Google Search Central guidance checked

- 2026-12-15: JavaScript `noindex` handling clarification. Do not put an initial-HTML `noindex` on a page that may need indexing.
- 2025-12-17: JavaScript canonicalization clarification. Keep the rendered canonical identical to the initial HTML canonical; if parity cannot be guaranteed, omit the initial canonical rather than emit a conflict.
- 2026-12-11: UGC Fresh Data Program eligibility clarification for forum and Q&A platforms. Not a reason to add a forum or UGC feature to DigDevBox.
- 2026-12-09: documentation on smaller core updates. Continue shipping meaningful user-facing improvements; do not wait for a named broad update.
- 2026-12-07: sitemap date/time guidance; when `lastmod` includes a time, use a W3C Datetime value with a timezone offset. Update it only for significant page changes.
- 2026-12-02: AI Search documentation consolidated into the AI optimization guide. Prioritize original, accurate, useful content, crawlability, readable structure and page experience; do not build query-variant page farms or unsupported AI-specific ranking shortcuts.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

## Commercialization boundary

- All tools remain free. Organic search remains the primary acquisition channel; no paid product gating is planned.
- Affiliate and third-party lead partnerships are future monetization paths, not permission to repurpose tool inputs. Any lead form must be separate, transparent, optional, user-initiated and revocable.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending current owner-side Sites approval, Policy Center (including regulatory/TCF issues), and Privacy & Messaging / CMP evidence. No review request, ad placement, CMP, consent or account setting was changed.
- Do not write partner outreach using invented traffic, conversion, customer or revenue claims. Prepare applications only against a real program and truthful site/product evidence.

## Next action

1. Obtain the exact open-source WSL repository URL / owner-name and entrypoint.
2. Review that environment read-only; then run the bounded Production / Preview marker probes described above.
3. Keep the Production Smoke gate fail-closed until evidence supports a narrow correction.
4. After the release gate closes, select the next existing Main route based on source-confirmed user-task gaps and competitor evidence, not traffic metrics or page-count targets.
