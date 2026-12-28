# DigDevBox Main SEO execution checkpoint — 2026-12-29

## Scope and exclusions

- Implementation scope: DigDevBox Main only, `yqh-core/dev-tools` / `https://www.digdevbox.com/`.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed.
- All user-facing tools remain free and local-first. S1–S12 / S1′ and public URL/metadata/copy freezes remain intact.
- No Production, Cloudflare, DNS, analytics, runner or workflow configuration changes.

## Repository and plan reconciliation

- Connected GitHub inventory: 18 repositories under `yqh-core`.
- Main HEAD: `009b1c7e40952408edb6fae2b90c6634b148e0ce`, after docs-only PR #702. Accepted Production application marker remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`; later documentation commits do not imply a deployment.
- Six-video methodology v1.0 and SEO Growth Engineering Skill v1.0.5 remain the operating method: demand/task → SERP evidence → cluster/URL mapping → existing page decision → source-backed implementation → On-Page and technical QA → authorized release. No thin-page expansion, fabricated competitor feedback or keyword-density targets.
- Google Search Central official documentation continues to emphasize people-first usefulness, crawlable anchors, JavaScript crawl/render/index separation, and consistent canonical signals. Community discussions remain qualitative hypotheses, not ranking rules or site diagnoses.

## P0-G Basic Auth Generator

- PR #701 exact head `fc2336db631511e4af1a5b9365e5e42538ff089d` had CI and Main Verify success; its API Studio validation was skipped as out of scope. The branch was based on stale Main `bb28588a215aacfc68de1a194f35a33bd71ee991`, so those checks were not used as acceptance for the current-Main change.
- The bounded three-file patch was transplanted onto current Main `009b1c7e40952408edb6fae2b90c6634b148e0ce` as Draft PR #704, head `6ae6dbaa7cba8c8cd1578c49876e4bcd09ced450`.
- Scope remains existing `/basic-auth-generator`: explicit UTF-8 Base64 construction for Python Requests, environment-variable credentials, ASCII/non-Latin-1 regression fixtures, matching browser assertions, and an inline RFC 7617 `charset="UTF-8"` server-support caveat. No live requests, credential persistence/transmission, telemetry, new route, metadata or public copy changes.
- PR #701 was closed as superseded by #704. The #704 head was refined to add the RFC 7617 charset caveat, creating a new exact head; its prior checks do not validate this latest SHA. Keep #704 Draft and do not merge until fresh exact-head CI/Verify and final diff review succeed.
- Preserve the RFC 7617 interoperability caveat: UTF-8 credentials require the server to support/advertise the UTF-8 charset; Basic authentication does not make credentials encrypted, so HTTPS remains required.

## P0-H and following work

- Issue #698 Safe Links remains research/acceptance only and stays behind P0-G. Pasted email/HTML must be treated as inert text; never render active HTML, fetch or follow destinations, or make a security verdict.
- Once P0-G is accepted, complete P0-H design/privacy/testability review before any implementation. Then continue the existing BATCH-PLAN order; do not start overlapping product-code batches.

## WSL environment boundary

- The separately described open-source WSL repository was not found in the connected 18-repository inventory or an organization-scoped repository search.
- `yqh-core/digimg` and its private `digimg-wsl2` runner are DigImg-specific and must not be reused for public `dev-tools`.
- Do not inspect/use an assumed repository or alter runner/workflow routing. The exact WSL repository URL is required before verifying its license, scripts, reproducible setup, tests/Chromium, artifact/log handling and scope. WSL can provide local validation; it cannot bypass GitHub API/service limits or create GitHub required checks.

## Commercialization boundary

- Keep every user-facing tool free. Organic Search remains the primary acquisition channel.
- Future affiliate/referral/qualified-lead partnerships require relevant partner fit, clear disclosures and privacy readiness. Lead capture must be separate, optional, explicit and user-initiated, with recipient/purpose/fields disclosed.
- Never sell, transmit or reuse data entered into free tools. AdSense Issue #196 remains BLOCKED / UNKNOWN.

## Evidence and next action

- Current Main: `009b1c7e40952408edb6fae2b90c6634b148e0ce`.
- P0-G current-Main candidate: [PR #704](https://github.com/yqh-core/dev-tools/pull/704).
- P0-G superseded candidate: [PR #701](https://github.com/yqh-core/dev-tools/pull/701), closed without merge.
- Main SEO handoff: [PR #703](https://github.com/yqh-core/dev-tools/pull/703).
- Next action: monitor PR #704's exact-head CI/Verify to terminal state; if green, review its three-file diff and proceed through the existing P0-G acceptance. No duplicate workflow dispatch.


## Basic Auth competitor workflow notes

- Current competitor pages commonly expose copy-ready cURL / fetch / Python snippets and a decoder workflow; some also foreground local/browser-only processing, offline use or token-only copying. Examples reviewed: https://tools.msar.me/basic-auth, https://instantly.tools/tools/basic-auth-generator, https://dartbrowser.com/tools/basic-auth-generator/.
- DigDevBox already provides local generation/decoding, masked decoded-password display, validated request URL input and cURL/Node/Python examples. The current P0-G change is a correctness fix, not a feature-count exercise.
- Public competitor pages are feature evidence, not verified customer-review sentiment. Do not invent ratings, user quotes, market share or customer feedback. Token-only copy, downloads and offline readiness are future hypotheses only; require a real task/acceptance case before building.
- A concrete compatibility signal exists in Requests issue #6094: Requests string credentials use Latin-1 in its Basic Auth helper, creating non-Latin-1 interoperability issues. See https://github.com/psf/requests/issues/6094 and RFC 7617 https://www.rfc-editor.org/rfc/rfc7617/. The current Python example uses explicit UTF-8 bytes with an inline server `charset="UTF-8"` caveat; do not imply all servers accept UTF-8.
