# DigDevBox execution control board

**Snapshot date:** 2026-11-30  
**Repository:** `yqh-core/dev-tools`  
**Main SHA reviewed:** `073c4861b9e5421f5c7e0c4362572f3bd28be976`

This is a decision and sequencing board, not a claim that every workstream is green. It records the strongest state supported by current mainline files, GitHub issue comments and the supplied 2026-11-29 production evidence. GitHub issue comments remain the detailed evidence record; refresh them before changing production.

## 1. Portfolio intent and non-negotiable direction

DigDevBox should be a portfolio of useful, reliable, task-focused developer tools. The main CoderKit site is the discovery/acquisition surface. API Studio is the tenth independent product surface, not just another main-site landing page.

The owner-confirmed API Studio identity is **API Studio — by DigDevBox**, hosted at **https://apistudio.digdevbox.com**. It uses the existing DigDevBox domain zone; a separately registered domain is not required and must not be revived as a launch gate. The product retains its own homepage, `/app/` workspace, `/docs/`, dedicated build output and independent Pages Production project. See [#212](https://github.com/yqh-core/dev-tools/issues/212) and [#214](https://github.com/yqh-core/dev-tools/issues/214).

API Studio's product promise is a short, useful personal workflow:

`create/import request → send → inspect response → assert → save in collection → reuse safely`

Keep that core useful without an account. Preserve browser-local data ownership and export/migration controls. Do not imitate the entire Postman/Hoppscotch/Bruno feature set or introduce accounts, telemetry, hosted secrets, team sync or paid gates before their security, user demand and operating costs are real. The current competitor review in `docs/api-studio/COMPETITOR_REVIEW_2026-11-28.md` supports this boundary.

## 2. Current verified state

| Workstream | State at this snapshot | What is proven | What is not proven / next closure condition |
|---|---|---|---|
| API Studio independent host — [#214](https://github.com/yqh-core/dev-tools/issues/214) | **Production deployed; issue remains open** | Pages project `apistudio`, custom domain active, successful production deployment, seven public routes and workspace route return 200, canonical/robots/sitemap checks, 1440×900 and 390×844 browser acceptance, public HTTPS relay and private-loopback rejection. Legacy main-site route remains 200. | Complete post-launch follow-up; keep old route until migration/rollback policy is explicitly accepted. The latest #221 comment supersedes the earlier #214 note that the product relay was still in local mode. |
| Shared Relay limiter on API Studio — [#221](https://github.com/yqh-core/dev-tools/issues/221) | **Enabled on independent `apistudio` project; partial production proof** | SQLite-backed Durable Object deployed; Pages binding and HMAC secret configured; `API_RELAY_RATE_LIMIT_MODE=shared`; burst, 429/Retry-After, restart-persistent counter and fail-closed negative control measured. Zone WAF rule also observed enforcing edge throttling. | Direct second-network/two-isolate proof, realistic multi-IP test, deployed-production four-lease/20-second expiry assertions, and account spend/alert/storage/CPU limits remain open. The repository unit suite already has explicit four-lease, 20-second expiry and concurrent-serialization tests; those do not substitute for the deployed Worker checks. WAF rule is keyed by IP **and colo**, so it is an edge burst layer, not the globally shared per-IP counter. |
| Main CoderKit Relay — [#221](https://github.com/yqh-core/dev-tools/issues/221) | **Hold in local mode for now** | The independent API Studio project uses shared mode. Main `coderkit` was intentionally not changed. | Do not flip main globally until spend controls, multi-isolate/multi-IP evidence, traffic-impact review and a rollback/canary plan are documented. A shared IP key may make users' requests across the two products consume one combined quota; decide whether that is intended before binding the main project. |
| Product-name/trademark screen — [#219](https://github.com/yqh-core/dev-tools/issues/219) | **Preliminary screen recorded; no legal clearance** | Dated USPTO/WIPO/EUIPO wordmark searches reported no exact `API STUDIO` matches in the searched fields; IBM's official product material uses “IBM API Studio”; IBM also has a live adjacent `IBM API CONNECT` registration in software-related classes. | CNIPA is **UNKNOWN**; design/near-similar and common-law searches are incomplete; qualified trademark counsel has not cleared the name. Keep the approved identity for now, lead with DigDevBox, and never say “cleared” or “available.” |
| User-controlled backup/migration — [#220](https://github.com/yqh-core/dev-tools/issues/220) | **Closed / implemented** | Versioned, user-controlled export/import and cross-origin migration work is recorded in the issue and merged history. | Do not force redirect or remove the fallback until migration/rollback acceptance is confirmed in #214. |
| Safe OpenAPI refresh — [#280](https://github.com/yqh-core/dev-tools/issues/280) | **Closed / implemented** | Local source association, preview/conflict handling, keep-current default, explicit apply and cancel invariance; browser acceptance covers no accidental Send side effect. | Treat future enhancements as new scoped decisions; do not reopen this to pursue broad bidirectional spec parity. |
| Collection-run inspection — [#222](https://github.com/yqh-core/dev-tools/issues/222) | **Closed / implemented** | Live progress, cancellation and structured results were already specified and subsequently closed. | Regressions belong in targeted tests, not a duplicate implementation track. |

### API Studio release evidence details

See [the production evidence record](../ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) and the exact comments:
- [#214 production-host evidence](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464)
- [#221 shared limiter evidence](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7256712661)
- [#221 WAF/capacity addendum](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7257455711)
- [#219 trademark screen](https://github.com/yqh-core/dev-tools/issues/219#issuecomment-7256893732)

## 3. Priority order — do less, close the right things

### P0 — reconcile authoritative release records

This PR does that documentation-only correction: update the product README, preserve production measurements in a durable evidence file, distinguish API Studio shared mode from CoderKit local mode, and publish this control board. Do not treat this documentation PR as an application release or production mutation.

### P0 — finish Relay safety proof before main-site rollout

1. Read and record Cloudflare Workers/DO spend limits, alert thresholds, storage/CPU/request quotas and current usage from the account console.
2. Confirm the production binding and secret read-back for the independent project; do not print or store secret values.
3. For same-IP cross-isolate proof, preserve the same actual `cf-connecting-ip` (the Worker HMACs this value into the Durable Object name) while observing requests through distinct Worker execution contexts/edge paths; record timestamps, `cf-ray`/colo and a privacy-safe identity fingerprint, not the raw IP or secret. `cf-ray`/colo indicates edge path, not necessarily an isolate ID. A second egress network normally changes the IP and DO identity, so classify that separately as a multi-IP distribution/isolation test, not same-IP counter continuity. The WAF is independently keyed by IP+colo; distinguish its burst responses from DO decisions. Do not spoof the production client-IP header.
4. Run a bounded multi-IP distribution test only after setting an explicit test ceiling and monitoring cost. Record per-IP outcomes, throughput and p50/p95/p99 latency; avoid request/response-body capture.
5. Separately assert the four-concurrent-lease cap, lease release and 20-second expiry behavior.
6. Only after those tests, decide whether to bind shared mode to main `coderkit`. Review current traffic patterns, cross-product quota semantics, user-facing 429/503 behavior and rollback first.

**Decision for this snapshot:** do **not** change `coderkit` to shared mode yet. The API Studio deployment is a meaningful success, but the direct isolate/multi-IP and spend-control proof is not complete, and main-site impact has not been assessed. This is a reversible hold, not an indefinite rejection.

### P1 — close the actual product/customer gap

API Studio already has a substantial personal workflow: request editing/sending, collections, environments/variables, authorization, assertions/scripts, history, Postman/OpenAPI import and a conflict-aware local OpenAPI refresh. The next step is not broad feature-count parity.

Use structured task-based acceptance and small real-user sessions to learn where users fail in the sequence above. Prioritize reliability, clear error recovery, data portability, secret-handling clarity and accurate documentation. Keep the homepage demo explicitly illustrative; do not imply it sends a live request or invent user, customer, uptime or usage metrics. A product walkthrough video is a post-release enhancement, not a security/release gate.

### P1 — protect the main DigDevBox site and accessibility

- [#259](https://github.com/yqh-core/dev-tools/issues/259): production-crawl CSP/CORS and accessibility follow-up. Trace the wildcard CORS source and actual consumers before changing it; preserve ads/consent, browser tools and API relay behavior.
- [#195](https://github.com/yqh-core/dev-tools/issues/195): CSP/CORS source and legacy active mixed-content audit. Keep legacy noindex; do not blindly add/remove headers or broaden policies. Coordinate with #259 to avoid duplicate work and conflicting header changes.
- Main CI and Verify are separate from production crawling. Current main snapshot `82fc98d` has CI #46232911416 and Verify #46232911432 SUCCESS; post-deploy SEO smoke #46233191313 and production crawl #46233191340 SUCCESS. These runs do not close #259/#195.

### P1 — restore evidence-led organic acquisition

- [#64](https://github.com/yqh-core/dev-tools/issues/64): the recorded route map has 115 primary records plus five aliases for 120 routes; 78 records are landed/title-locked and 37 remain candidate-only in the issue's 2026-11-25 snapshot. Refresh GSC data before making page or title changes. Advance only genuine tool-intent gaps; no doorway pages or fabricated search-volume claims.
- [#197](https://github.com/yqh-core/dev-tools/issues/197): Percentage Calculator had a 224-impression/0-click page-family diagnostic subtotal in a 2026-11-25 cached 90-day GSC report. Verify current HTTP/canonical/snippet and current GSC before changing copy; do not infer CTR lift from deployment.
- [#58](https://github.com/yqh-core/dev-tools/issues/58) / [#59](https://github.com/yqh-core/dev-tools/issues/59): the 411 excluded-URL total is from a 2026-11-21 snapshot, not 411 defects. Of 411, URL-level details remain absent for 124 rows in the recorded drilldown. Obtain the missing exports and classify URLs before changing canonical/noindex/redirect behavior. Do not optimize toward zero excluded URLs or request bulk indexing.

### P2 — commercial readiness with owner-side evidence

- [#196](https://github.com/yqh-core/dev-tools/issues/196): AdSense reports returning no rows is not proof of no earnings or approval state. Owner-side current Sites and Policy Center evidence is required. Do not claim readiness or request review from empty reports alone.
- [#57](https://github.com/yqh-core/dev-tools/issues/57): the historic commercial-overhaul PR #1 is closed and unmerged; its 2026-11-21 comparison said 4 commits ahead / 52 behind and mergeable=false. Do not merge or restore the old branch as-is. Reconcile only the still-useful changes against current main with current build, crawl and browser checks.

## 4. CI, workflow and PR-state integrity

At the reviewed `yqh-core/dev-tools` main SHA, `.github/workflows/` contains `ci.yml`, `e2e-tests.yml`, `gsc-redirect-audit.yml`, `mobile-nav-preview-check.yml`, `post-deploy-seo-smoke.yml`, `seo-production-crawl.yml` and `verify.yml`. It does **not** contain `audit-gate.yml`. This is expected: the governance gate lives in the separate `yqh-core/digdevbox-design-system` repository, not in the product-code repository.

The relevant open governance PR is [`digdevbox-design-system#24`](https://github.com/yqh-core/digdevbox-design-system/pull/24), branch `docs/api-studio-release-evidence-20261129`, head `d337bc56027531cce5ed9f9eb7571d49f48aacd8`. This is the PR described in the uploaded note. It is distinct from the unrelated `yqh-core/dev-tools#24` SEO/CSP PR, which merged on 2026-11-19.

### Governance audit-gate queue — refreshed 2026-11-30

The latest GitHub Actions query returned **222 queued `audit-gate` workflow runs**, down from the 230-run snapshot measured on 2026-11-29. Governance PR #24 still has **10 queued runs** across five commit SHAs; its latest head `d337bc560275` still has separate `push` and `pull_request` runs. The count change is a queue snapshot, not proof that the scheduler has recovered.

The current `.github/workflows/audit-gate.yml` listens to `push.branches: ['**']` **and** unfiltered `pull_request`, with no concurrency group. Four independent jobs (`unit-tests`, `gate-fixture-clean`, `selfcheck-selftest`, `enforce-gate`) target the same self-hosted Windows/X64/`design-system-ci` labels. A completed historical run shows runner ID 21 / `design-system-win11-x64-01` executing those jobs sequentially. This is trigger amplification plus constrained runner throughput, not evidence that the gate ran green. Runner-list permissions were unavailable, so this review does not assert the account has exactly one registered runner.

A main-branch run (`#2630`, SHA `f48bdeb4505a`) completed: the three preliminary checks passed, `enforce-gate` failed with exit 1, and `release` was skipped as configured. Its JSON reported 19 candidates, one confirmed blocker, and `unknownDisposition=block`. The confirmed baseline item is `C18 / BASE-01` in `审稿-批次二-技术方案-2026-10-10.md`; the 2026-10-12 adjudication (§C18) limits it to T4′ and T5 negative-test executions lacking a pre-load clean-baseline assertion. The adjudication explicitly excludes T1 and does not claim every T4′/T5 comparison is false. The dual-tree comparison for governance PR #24 reports the same baseline outcome on pristine `origin/main` and the PR branch, with no candidate pointing to a file changed by that PR. This supports “PR did not introduce the baseline finding”; it does **not** make the mainline gate green. UNKNOWN candidates remain blocked by policy.

**C18 evidence/remediation is now tracked separately in [governance issue #26](https://github.com/yqh-core/digdevbox-design-system/issues/26).** It requires recovery or explicitly labeled reconstruction of the historical Windows test scripts, clean-state exit 0 before payload, a targeted exit 1 after each payload, clean restoration exit 0, and independent adjudication. The historical finding and ledger must not be deleted or converted to FALSE_POSITIVE to force a green gate.

Queue remediation remains a separate workflow-operations change in [governance issue #25](https://github.com/yqh-core/digdevbox-design-system/issues/25): deduplicate PR push/pull-request execution, add per-PR concurrency to supersede stale PR-head runs, preserve main history, and review runner capacity. Keep all four substantive checks, fail-closed semantics, confirmed ledger, UNKNOWN blocking and release dependency unchanged. **Sequencing: resolve/independently adjudicate C18 first; then land the scheduler improvement.** Scheduling throughput alone does not resolve the enforce blocker.

The product-repository CI/Verify/SEO checks are independent of the governance audit gate. Do not substitute one repository's green checks for the other's enforcement state.

The product documentation reconciliation [dev-tools PR #298](https://github.com/yqh-core/dev-tools/pull/298) is now **MERGED** at `073c4861b9e5421f5c7e0c4362572f3bd28be976`. Exact PR-head CI [#46280707624](https://github.com/yqh-core/dev-tools/actions/runs/46280707624) and Verify [#46280707617](https://github.com/yqh-core/dev-tools/actions/runs/46280707617) both completed SUCCESS; its Cloudflare branch Preview succeeded. The merge was documentation-only. GitHub returned no post-merge workflow run for the merge SHA, so post-merge checks are UNKNOWN rather than assumed green.

## 5. Status vocabulary

Use these terms consistently:
- **Source-verified:** repository code/config/test exists at the named SHA.
- **CI-verified:** exact-head checks completed with terminal success.
- **Preview-verified:** exact branch Preview deployment succeeded; this is not Production.
- **Production-verified:** exact Production project/config and live HTTP/browser checks were measured.
- **Externally UNKNOWN:** account/register/traffic condition could not be inspected or proven.
- **Decision pending:** an owner/operator must decide after evidence is presented.

Do not mark an issue complete because a PR merged if its production or owner-side acceptance criteria remain open.
