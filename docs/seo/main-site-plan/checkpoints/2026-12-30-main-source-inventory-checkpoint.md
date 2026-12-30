# DigDevBox Main SEO continuation — 2026-12-30 (post-PR #855)

## Scope and operating constraints
- Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains deferred until Main release and privacy gates close.
- Preserve the six-video methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, and frozen S1–S12 / S1′ public copy.
- All tools remain free and local-first. Organic search remains the acquisition strategy. No thin URL expansion, parallel keyword system, speculative AI-search architecture or public-copy rewrite.
- Do not inspect GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue.

## GitHub state and completed documentation work
- PR #854, source-linked competitor / Google Search evidence delta, merged as `c50f842ea30801d71ff70e829353acd1a49b68ed`. Its findings are research signals, not verified DigDevBox defects or representative user research.
- PR #855, GitHub-first autonomous work discipline and 09:45 continuation checkpoint, merged as `c028467b239352f6d0156b67f8b2b949fb91bf08`.
  - Exact final PR head: `107ce05736b0d069eabfd72ec57b2d9c0e234ea1`.
  - Exact-head CI #52656558183: SUCCESS.
  - Exact-head Verify #52656558088: SUCCESS.
  - Post-merge push CI/Verify were not yet visible at the time of this checkpoint; do not claim them complete.
- Main application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. These documentation-only merges do not constitute an application release, new Production deployment, crawl, visual test or indexation evidence.

## Production acceptance remains split
- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200. Historical technical crawl evidence only.
- Homepage Production visual: Issue #627 CLOSED, 8/8.
- Googlebot/browser deployment-transition marker parity: Issue #730 OPEN / fail-closed. Collect paired before/during/after probes only at the next naturally occurring Main application deployment, using Windows system-proxy and WSL2-direct paths; keep deployment-specific Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, Cloudflare/DNS mutation or weakened assertion.

## Privacy/trust source inventory — bounded pass, not complete
Source basis: Main application baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Read-only static scan covered all 134 `src/tools/**/*.vue` single-file components and 15 `src/composable/**/*.{ts,js,vue}` files. This is not yet a complete repository-wide dependency, runtime, browser or Production audit.

### Newly confirmed persistence classes
- User-entered or content-bearing values persisted via VueUse storage include CSV-to-JSON input, Fullwidth Converter input, HTML WYSIWYG content, HTTP Status Checker URL, IPv4 converter/range/subnet inputs, JSON-to-Code input/root name, JSON-to-GET-params input, JSON Formatter raw JSON, JSON Workspace pipeline/pinned inputs, Morse input, PX-to-REM input, Regex Tester pattern, RMB uppercase input, Text Replacer source, WHOIS domain and YAML raw input.
- API Debugger persists request method/URL/headers/body, environments, history, saved requests, assertions and collection scripts in browser localStorage. Headers may contain credentials; storage is plaintext and is not encrypted.
- Additional persistent configuration/history includes ASCII drawer font/width; Base64 URL-safe options; Benchmark Builder suites/unit; color contrast foreground/background; List Converter configuration; MAC generator settings; MIME row preference; Nano ID options; ULID options; UUID options; XML formatter options; and Percentage Calculator batch history written directly to localStorage.
- Regex Tester persists the pattern both in URL query `regex` and localStorage key `regex-tester:regex`; the inspected component did not persist its sample text, replacement text, flags or test-case collection through that helper. Do not generalize beyond inspected source.

### Network, file and sharing distinctions retained
- JSON Workspace share fragments encode workflow/input state as reversible Base64URL in the URL fragment; this is not encryption. The one-time large-response handoff uses localStorage key `digdevbox:ws-handoff` and removes it when consumed.
- API Debugger imports CSV/JSON with browser FileReader. When the user explicitly runs a collection, substituted row values are sent through the first-party relay to the selected upstream API. This is distinct from uploading the source file to DigDevBox.
- Browser Blob/object-URL downloads and local file import/export are user-controlled browser operations, not evidence of server-side storage.
- Image Compress queues anonymous funnel event names and a random session identifier for the metrics hostname. Existing source review found that numeric `extra` values are validated but not serialized into the queued event payload. Collector deployment and retention remain unverified.
- These findings do not establish that DigDevBox sells tool inputs, that all user inputs are transmitted, or that Cloudflare/provider/collector logs are absent.

### Remaining privacy work and gate
- Issue #787 remains OPEN. Complete the remaining non-Vue source, dependency, route, network, clear/reset and provider-retention review; verify owner-only Pages/Worker/collector and platform retention evidence.
- Keep published EN/ZH privacy text and protected S1–S12 / S1′ copy unchanged until the inventory is complete and formal review is recorded.
- Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to advertisers, affiliate partners or lead buyers.
- Any future lead must be separate from tool execution, optional, explicitly user-initiated, minimal, and disclose the named recipient, purpose, fields, retention/deletion and onward sharing before affirmative submission.

## WSL environment boundary
- The connected GitHub owner inventory exposed 18 repositories; WSL/Linux-name searches did not identify a separate open-source WSL environment.
- `yqh-core/netparse-ops-lab` is a separate network packet/protocol analysis product repository, not evidence of the new shared WSL environment. Do not repurpose it.
- `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` describes the existing owner-local WSL2 Ubuntu 24.04 runbook; it does not identify the new environment. `digimg-wsl2` remains DigImg-scoped.
- The GitHub connector cannot execute the owner's local shell. New WSL integration is `SKIPPED_NO_HUMAN_WORK` until its repository or accessible entrypoint is discoverable. No local execution is claimed.

## Google Search and competitor decisions
- Google Search Central's current changelog was rechecked. The latest 2026 entry shown is Dec 11; forum/Q&A-specific UGC freshness guidance is not applicable to this tool site. The Dec 7 Sitemap guidance supports timezone-aware W3C Datetime only when a reliable `lastmod` is supplied; continue omitting it until meaningful per-route significant-change timestamps exist.
- Google’s JavaScript SEO guidance describes crawl, render and index phases and still recommends server-side/pre-rendering for speed and bots that cannot execute JavaScript. Preserve prerendering and crawlable `<a href>` links; keep original and rendered canonical signals aligned.
- Google’s AI-search guidance does not justify a separate SEO architecture, `llms.txt`, special AI schema or mass content chunking. Continue standard SEO and original, non-commodity, people-first content.
- Public IT-Tools / developer-community feedback surfaced anecdotal candidate pain points: Unicode correctness, JSON/CSV fidelity, log redaction, precise diagnostics, task speed, keyboard navigation and deep links. Adopt these as product-quality review prompts only, not proof of DigDevBox defects.
- No new routes, broad public-copy/title rewrite, clipboard auto-read or API/automation expansion is authorized by this research.

## Commercialization status
- All tools remain free and local-first; organic search is the primary acquisition channel.
- Affiliate and qualified-lead outreach remains NOT SENT. DigitalOcean and Zoho Catalyst are research candidates; Cloudways remains on hold because of tracking/IP/cookie implications; Kinsta is deferred pending stronger original content. This is not partner approval or an application decision.
- Affiliate links, if later approved, must add genuine user value and use `rel="sponsored"` (preferred) or `nofollow` for paid links. Do not create thin affiliate pages or paid ranking links.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, ads.txt, Policy Center (including Regulatory/TCF) and certified-CMP evidence. No review request, ad placement or consent setting changed.

## Next executable order
1. Continue the remaining #787 non-Vue source and dependency inventory, separating browser persistence, URL exposure, user-triggered network, upstream transfer, downloads, clear/reset and third-party retention.
2. Keep #730 fail-closed until the next natural Main application deployment supplies the required paired transition evidence.
3. Do not change protected public privacy copy, partner outreach, ads, consent or Production settings while owner-only evidence and formal review are outstanding.
4. After both gates close, select one evidence-backed existing-route quality batch with behavior, tests, accurate guide content, crawlable contextual links and exact-SHA acceptance.
5. Only after Main closeout, sequence sister-site SEO and partner applications.

## Official references
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- https://developers.google.com/search/docs/essentials/spam-policies
