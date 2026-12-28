# DigDevBox Main SEO execution checkpoint — 2026-12-29 00:25 JST

**Scope:** `yqh-core/dev-tools` / `https://www.digdevbox.com/` only. Sibling sites remain deferred.  
**Main baseline:** `0ffb3ea03267e23f57f14808f2b56432704b8f81`.  
**Latest deployable application revision:** `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f` (PR #650 / P0-E).  
**Traffic boundary:** no GSC, GA4, Bing performance, visits, impressions, clicks, rankings, search volume, ad performance or revenue data was accessed.

## Batch 0 — Production acceptance

- PR [#679](https://github.com/yqh-core/dev-tools/pull/679) merged as docs-only Main commit `0ffb3ea03267e23f57f14808f2b56432704b8f81`; exact-head CI #52335420357 and Verify #52335420368 passed. Main push CI #52335633444 and Verify #52335633381 completed successfully; docs-only classification correctly skipped application validation.
- Production marker Issue [#622](https://github.com/yqh-core/dev-tools/issues/622) is CLOSED / completed. The single post-merge Production Smoke [#52335555227](https://github.com/yqh-core/dev-tools/actions/runs/52335555227) passed its fail-closed marker check across 32 priority pages, comparing Googlebot and normal-browser responses to the accepted Production homepage build. Accepted deployed build marker: `b682438a83d03ab97f7ee9c9743ce983a74689f6`. The conditional deployment-pinned Preview comparison was not invoked because no mismatch occurred. Historical serving-layer root cause remains UNKNOWN.
- The same Production Smoke's homepage visual job passed 8/8, including HTTP Status Checker, Random Port Generator, IPv4 Subnet Calculator, Phone Parser and homepage checks. Screenshot artifact: [#18067826016](https://github.com/yqh-core/dev-tools/actions/runs/52335555227).
- The independent Main-only Production crawl [#52335555095](https://github.com/yqh-core/dev-tools/actions/runs/52335555095) was still running at this checkpoint; do not claim its outcome yet. Previous crawl #52322998438 remains historical evidence only.

## P0-F — Regex Tester correctness batch resumed

- Parent [Issue #657](https://github.com/yqh-core/dev-tools/issues/657) is unblocked by #622 closure.
- Old Draft [PR #662](https://github.com/yqh-core/dev-tools/pull/662) is stale (head `0ca87ba44e99791b0c23a439143a6309cd293a5a`, 32 commits ahead / 11 behind current Main); its prior checks are invalid. The current candidate was transplanted onto new branch `fix/p0-f-regex-current-main-20261229` based exactly on `0ffb3ea03267e23f57f14808f2b56432704b8f81`.
- Source scope: active-flag validation for JavaScript Unicode property escapes, mutual exclusion of `u` / `v`, empty-pattern replacement preview consistency, and focused service/E2E regressions. The current branch has no public-copy, route, keyword-map, canonical, sitemap or locale change.
- Preserve `/regex-tester` as the JavaScript RegExp debugger and `/regex-memo` as the syntax lookup. Do not add regex engines/flavor selector, cloud sync, accounts, paid features or new URLs. Sticky `y` is separate Issue #664.
- No old branch check is reused. Fresh exact-head CI / Verify / Build / Preview are required before merge.

## WSL2 / runner boundary

- DigImg Issue [#79](https://github.com/yqh-core/digimg/issues/79) latest 2026-12-28 snapshot: 6 queued / 0 running; the repository-scoped `digimg-wsl2-01` runner is not a shared DevTools runner. Keep DigImg source pushes paused until owner-side runner health is verified.
- DigImg PR [#143](https://github.com/yqh-core/digimg/pull/143) documents a dynamic NAT gateway proxy for codeload / objects downloads; service-level environment and endpoint checks are recorded, but full WSL shutdown/restart with a changed gateway is unverified and the PR is unmerged.
- `dev-tools` is public; continue the existing public-repository GitHub-hosted workflow route. Do not migrate Main CI to the private DigImg runner. The DevTools local WSL runbook PR #674 remains stale and must be reconciled before use; no local WSL command was run or claimed in this session.

## Commercialization and editorial constraints

- All user-facing tools remain free. Google organic Search is the primary acquisition channel; future affiliate / relevant advertising / third-party lead referral remains gated by Main quality, partner fit and privacy readiness.
- Lead referral must be separate, optional, user-initiated, explicitly disclose recipient/purpose/fields and be revocable. Never sell, forward or monetize user-entered tool inputs.
- AdSense #196 remains BLOCKED / UNKNOWN; no review, account, ad, CMP or consent action.
- Preserve S1–S12 and S1′ public-copy freeze, 121 existing tool routes, English-first single-URL indexation, current canonical / sitemap / route registries, and existing 30% guide novelty floor.

## Next evidence-led sequence

1. Let existing Main-only crawl #52335555095 reach terminal status; inspect crawl and downstream quality-gate artifacts, record only the verified result.
2. Complete the current-main P0-F code PR with focused tests, then require exact-head CI / Verify / Build / Preview. Do not merge stale PR #662.
3. After P0-F acceptance, revisit the separate sticky `y` finding only if it still reproduces on current Main; then continue the existing P0/P1 batch queue.
4. Do not inspect traffic or analytics. Do not change Production infrastructure, billing, consent or AdSense.

## Evidence references

- [PR #679](https://github.com/yqh-core/dev-tools/pull/679) · [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) · [Issue #657](https://github.com/yqh-core/dev-tools/issues/657) · [PR #662](https://github.com/yqh-core/dev-tools/pull/662)
- [Production Smoke #52335555227](https://github.com/yqh-core/dev-tools/actions/runs/52335555227) · [Production crawl #52335555095](https://github.com/yqh-core/dev-tools/actions/runs/52335555095)
- [DigImg WSL2 Issue #79](https://github.com/yqh-core/digimg/issues/79) · [PR #143](https://github.com/yqh-core/digimg/pull/143)
