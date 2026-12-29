# P0-H: Outlook Safe Links whole-message extraction

Date: 2026-12-29
Repository: `yqh-core/dev-tools`
Route: existing `/safelink-decoder/`
Decision: DIFFERENTIATE (Issue #698)

## User problem and product decision

Users commonly copy a complete email, forwarded message, or raw HTML source rather than extracting every rewritten link first. The existing decoder supports one URL per line and a single-link path, but it cannot discover multiple wrappers embedded in prose. Add a separate, explicitly invoked message-extraction action while preserving both existing workflows.

## Implementation contract

- Treat pasted plain text and pasted HTML source as inert text. Never parse or render active HTML, use DOMParser/innerHTML, load resources, fetch wrappers or destinations, navigate, follow redirects, or transmit pasted content.
- Discover Outlook Safe Links wrapper candidates only. Reuse `inspectSafeLinksURL` as the sole final URL validator/decoder; do not duplicate or weaken exact-host, HTTPS-wrapper, HTTP(S)-destination or five-layer nesting rules.
- Preserve source order, duplicate occurrences, 1-based line/column and zero-based JavaScript UTF-16 code-unit offsets. Handle LF, CRLF and CR-only line breaks. Use an occurrence identity because multiple wrappers may occur on one line.
- Keep existing one-URL-per-line and single-link workflows unchanged. The message workflow has its own collapsed input area, explicit extract/copy controls, empty/limit states and an adjacent local-only/no-fetch/no-safety-verdict notice.
- Bound message input to 100,000 UTF-16 code units, candidates to 100, and each candidate to 8,192 code units. Show explicit errors rather than silently truncating.
- Decode only `&amp;` inside the extracted candidate URL; do not HTML-decode or interpret the pasted document.
- Keep decoded destinations inert, non-clickable text. A decode is not a reputation check, safety scan, or safety verdict; users should retain Microsoft Safe Links protection.

## Changed files

- `src/tools/safelink-decoder/safelink-decoder.service.ts`: bounded inert-text extraction and source-position metadata.
- `src/tools/safelink-decoder/safelink-decoder.service.test.ts`: multiple links, UTF-16 positions, inert HTML source, entity handling, duplicate occurrences, malformed rows, size/count bounds and punctuation cases.
- `src/tools/safelink-decoder/safelink-decoder.vue`: explicit extraction action, occurrence-safe rendering and visible extraction errors.
- `src/tools/safelink-decoder/safelink-decoder.e2e.spec.ts`: browser-level no-network/no-navigation assertion plus 320px/390px overflow checks for the dedicated message UI.
- `locales/en.yml`, `locales/zh.yml`: English and Chinese UI labels.

## Validation and release state

- **Merged:** PR [#712](https://github.com/yqh-core/dev-tools/pull/712) merged as `97407954a1c931e4ce309a97db806a9943548a5e`; Issue #698 is CLOSED.
- **Exact-head acceptance:** CI #52380914317 and Verify #52380914389 both completed SUCCESS on the final PR head `0393e60f4e544a330f8d7daa6c5ebfefba79cde3`.
- **Preview / Production checks:** Cloudflare Pages CoderKit Preview completed SUCCESS on the final PR head. The merge commit's Production Smoke and homepage visual checks completed SUCCESS; homepage visual passed 8/8. The latest independent Production Crawl #52406662096 also passed 260/260 in-scope URLs, but the separate Production marker-parity Issue #730 remains OPEN / fail-closed.
- **Local WSL:** no WSL command is claimed by this ChatGPT session; the GitHub connector cannot execute the owner's local shell. Do not substitute DigImg's private runner.
- **Search outcome:** no Google indexing, ranking, traffic or revenue impact is claimed.
- **SEO and privacy boundary:** existing `/safelink-decoder/` only. No route, title, H1, description, public guide copy, keyword map, canonical, Sitemap, locale URL scheme, consent, analytics, ad or infrastructure changes. Pasted content remains local/inert and is never sold, transmitted or forwarded.

## SEO rationale

This is a task-completion improvement on an existing canonical URL, not a new keyword page. It preserves the S1–S12 / S1′ freeze and the one-canonical-page-per-real-task model. No sitemap `lastmod` update is warranted for a feature-only change unless the page's significant public content is later updated and the value can be verified.
