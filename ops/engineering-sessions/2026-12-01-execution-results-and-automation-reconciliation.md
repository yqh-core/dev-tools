## Latest continuation — 2026-12-01 after API Studio Runner PR #380 Production acceptance

**Current Main:** e89d5613f6d6c522f947f0c177d6ce223225b366.

### API Studio Runner feature shipped

- PR #380 merged at e89d5613f6d6c522f947f0c177d6ce223225b366 from exact tested head 458198bac8a159957afe889da92dc6284493f345.
- Exact-head CI #46611721283, Verify #46611721230 and both CoderKit/API Studio Pages Preview checks SUCCESS.
- Main merge CI #46613674516 and Verify #46613674460 SUCCESS via the exact-tree reuse path; classifier logs prove the Main tree matched the tested PR head and both required exact-head checks passed.
- Shipped result-to-request navigation for PASS/FAIL/NOT SENT, ancestor expansion, keyboard focus/selection, no extra Relay calls, retained historical result after deletion, and rename-draft consistency fix. Guides, tests and methodology changed with the code.
- API Studio exact merge-SHA production smoke #46613720311 SUCCESS. Main post-deploy smoke #46613720271 SUCCESS, including homepage visual check. Main CoderKit Pages deployment SUCCESS.
- SEO production crawl #46613720436 passed exact deployment wait but was still crawling Main at this record. Do not state the crawl is complete until its final gate succeeds.

### Efficiency lesson

Seven feature branch heads triggered 14 CI/Verify runs, with six cancellations and five intermediate-head failures. No queue delay was evidenced. One active product-code WIP, batch implementation/tests/docs/method, push one final head, and inspect workflows at meaningful milestones. Do not poll continuously.

Main CI contains 22 Chromium spec files and uses one worker/two retries. Record isolated E2E time and memory before a controlled same-runner two-worker trial. Do not change stable defaults or retry policy by guesswork.

### Automation reconciliation

- Exactly two enabled tasks remain unchanged.
- Weekday Product UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d covered API Studio's local/read-only readiness at 320/390/1440 with zero Relay calls; it was not a ten-site QA run.
- API Studio Product Execution run 87c53430-1df0-8330-9bf2-bc2b93c7624c failed generically, with no chat or deliverable.
- No weekly SEO Growth Review existed in the live inventory. No task ID, schedule, timezone, recurrence, enabled state or manual rerun was changed.

### Cross-site backlog

See [portfolio Issue #325](https://github.com/yqh-core/dev-tools/issues/325) for exact open PR/check reconciliation across all nine core repositories. StreamPlay #1 is stale/large and requires rebase/review; ImageForge #16 has production /index.js trace failure and remains HOLD; Forge Notes #36/#37 have green previews but failed content/build CI; Fangdai MAINTAIN ONLY; IP Locator #29 selective mobile target; DigTTSReader #23 old build failure and HOLD; DigImg #41 owner-gated on Windows Runner audit A-D; design-system #28 remains blocked by confirmed C18; Geek Typing FROZEN.

No billing, runner, DNS, WAF, secrets, account or production configuration was changed.

---
# Execution results and automation reconciliation — 2026-12-01

**Repository:** `yqh-core/dev-tools`  
**Main baseline after API Studio production-label test correction:** 49c81532e585d786539a0a5c37c9cff13566f471  
**Related backlog:** [API Studio #303](https://github.com/yqh-core/dev-tools/issues/303), [portfolio UX #325](https://github.com/yqh-core/dev-tools/issues/325), [Relay owner gate #221](https://github.com/yqh-core/dev-tools/issues/221), [Main CSP/CORS #195](https://github.com/yqh-core/dev-tools/issues/195) and [accessibility follow-up #259](https://github.com/yqh-core/dev-tools/issues/259).

## 1. What shipped in this continuation

### PR #371 — production first-request acceptance

- PR: https://github.com/yqh-core/dev-tools/pull/371
- Merged: `2026-12-01T04:20:26Z`
- Squash merge SHA: `ab3ffcf04f5eeea34f0a17822e23481085354b92`
- Changed file: `src/api-studio-product/production.e2e.spec.ts` only. This is a test-only change; it does not change product runtime code, relay behavior, SSRF policy, Pages bindings or production configuration.
- Exact PR-head CI: run [#46569506461](https://github.com/yqh-core/dev-tools/actions/runs/46569506461) — SUCCESS.
- Exact PR-head Verify: run [#46569506477](https://github.com/yqh-core/dev-tools/actions/runs/46569506477) — SUCCESS.
- The final exact head was `3ed3cab14b5591e7e27efbf9579ec2a7b73a3ea6`.

The production-only Playwright journey now verifies:
1. A clean `/app/` load sends no Relay request.
2. An unresolved `{{baseUrl}}` produces the local Collection readiness warning.
3. The user resolves the variable through the visible Environment manager; the warning clears without a network call.
4. The only request is a deliberate user-initiated GET to `https://example.com/` through one same-origin `POST /api/apiproxy`.
5. The UI reports either the public upstream 200 result and body/timing or the actual existing SSRF 403 refusal. It does not weaken or bypass the policy.
6. There is no automatic retry, and the result remains usable at 390px and 1440px without horizontal overflow.

**Post-merge Production acceptance — confirmed on 2026-12-01:**
- API Studio Production smoke [#46575544883](https://github.com/yqh-core/dev-tools/actions/runs/46575544883) — **SUCCESS**, exact Main SHA `ab3ffcf04f5eeea34f0a17822e23481085354b92`. The workflow waited for the exact `Cloudflare Pages: apistudio` check for this SHA to conclude SUCCESS, then confirmed the custom production host release markers on `https://apistudio.digdevbox.com`.
- The production Playwright suite passed **6/6 Chromium tests**. The sixth test is the actual first-request journey added by #371.
- The user resolved `{{baseUrl}}` through the visible Environment manager without a Relay call, then deliberately sent one GET to `https://example.com/`. Actual response: **HTTP 200 in 16 ms**; body assertion for “Example Domain” passed; the exact one-Relay-call assertion and no-automatic-retry observation passed. No credentials or user data were used. This was one idempotent request, not a load test.
- Responsive checks passed at 390px and 1440px. Screenshots are in artifact [#15452497993](https://github.com/yqh-core/dev-tools/actions/runs/46575544883/artifacts/15452497993), including `production-first-request-mobile-390.png` and `production-first-request-desktop-1440.png`.
- Main post-deploy smoke [#46575544792](https://github.com/yqh-core/dev-tools/actions/runs/46575544792) — **SUCCESS**, same Main SHA. Its exact step “Assert Production is enforcing-only (no Preview Report-Only CSP header)” passed both `https://digdevbox.com` and `https://www.digdevbox.com`: existing enforcing CSP present and no Report-Only header. The run also passed crawler-facing pages and homepage visual capture at 390px/1440px (artifact [#15451239628](https://github.com/yqh-core/dev-tools/actions/runs/46575544792/artifacts/15451239628)).
- Main post-merge CI [#46575029328](https://github.com/yqh-core/dev-tools/actions/runs/46575029328) and Verify [#46575030034](https://github.com/yqh-core/dev-tools/actions/runs/46575030034) both **SUCCESS** on exact SHA `ab3ffcf...`.

The formerly UNKNOWN #371 first-request and #370 live CSP-guard stages are now accepted. This does **not** certify owner-gated Relay capacity, multi-network/IP, account spend/storage/CPU or rollback semantics under #221.

### CI repair history (preserve as a method lesson)

- First head `d72adc7240e97c9454daf1e7b7d5459d9819fc42`, CI run [#46569101380](https://github.com/yqh-core/dev-tools/actions/runs/46569101380), failed Lint on brace style, console logging and trailing blank lines.
- Intermediate head `2e2e4b70e08ac77315cef1a0e0045a1450b45009`, CI run [#46569365701](https://github.com/yqh-core/dev-tools/actions/runs/46569365701), reduced the failure to one trailing blank line.
- Final head `3ed3cab14b5591e7e27efbf9579ec2a7b73a3ea6` passed CI and Verify. The diagnostic output was moved to a Playwright test attachment instead of `console.log`; style was corrected instead of disabling lint.
- No review threads or inline review comments were present before merge; merge was made against the exact final head SHA.

## 2. Historical UX QA automation result — corrected attribution

Live task ID: `6b07931b2678819186ee54e818945c69` (`Weekday Product UX QA`).

- Scheduler run ID and current `latest_result.run_id`: `81ac3d01-4118-8328-a735-03bab4bd105d`.
- Recorded status: **completed**.
- Scheduled for: `2026-11-30T21:00:00Z`.
- Started: `2026-11-30T21:45:45.111406Z`.
- Completed: `2026-11-30T21:54:50.816709Z`.
- Task chat: `6b08a3e8-dd64-83e8-88c1-d61be635159f`.

Actual task scope: API Studio Collection request readiness, not ETA Calculator and not all ten sites.

- Fixture: `GET {{baseUrl}}/users`, nested Admin request with empty Bearer token, empty Default environment.
- Expected and tested: collection has 2 requests needing attention; Users folder has 2; nested Admin folder has 1.
- Tested updating the selected request draft, adding/removing `baseUrl`, collapsed-folder ancestor aggregation, and keyboard focus / ArrowDown.
- Responsive cases: 320×844, 390×844 and 1440×900.
- Critical privacy/network result: readiness remains local; the test observed zero Relay requests during diagnostics and environment correction.
- The automation cross-checked Main CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS, Main Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS, and earlier API Studio Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) SUCCESS with 5/5 checks on the then-current `d4d5a7c` product merge.
- The 5 Production checks covered public routes, privacy guide, `/app/` noindex/empty state/no automatic send, product homepage layout and Guide 03. They did **not** exercise the new readiness badges or a real explicit Send. The automation correctly marked that manual Production journey UNKNOWN.
- The run found Issue #221 had been incorrectly closed while owner-side production acceptance remained incomplete, and restored the issue to OPEN. This was a GitHub tracking-state correction only; no Cloudflare, Worker, DO, WAF, billing, DNS or secret configuration changed.

**Attribution correction:** the automation's generated report text captured an in-progress lookup of an older surfaced result `e7fcdae2-5814-8329-9901-01c6c9be6b2f`. The current authoritative automation record now shows both `last_run.id` and `latest_result.run_id` as `81ac3d01-4118-8328-a735-03bab4bd105d`, with `recorded_status=completed`. Do not label the API Studio readiness run as an ETA run.

## 3. Earlier automation results — keep scopes separate

### Older Weekday Product UX QA result `e7fcdae2-5814-8329-9901-01c6c9be6b2f`

- Covered Main ETA Calculator issue #250.
- Historical counts: 1,416 unit tests and 167 Chromium E2E tests; Verify 19/19.
- Found a cookie-consent overlap later tracked in #257.
- It did not cover API Studio or all ten product experiences.

### Earlier API Studio Preview run `3831f5e8-8a18-8323-8697-d84c8e89ed33`

- Tested API Studio PR #215 on Preview.
- Historical counts: 1,363 unit tests and 132 Chromium E2E tests.
- It surfaced the important distinction that secret masking is not encryption. The current privacy and authorization guides now correctly disclose that browser `localStorage` is not encrypted at rest.
- Preview evidence is not Production acceptance.

### API Studio Product Execution latest run

Live task ID: `6b07931a698c8191a5a948c912d627ba`.

- Scheduler run and latest-result ID: `87c53430-1df0-8330-9bf2-bc2b93c7624c`.
- Scheduled for `2026-11-29T14:00:00Z`; started `2026-11-29T15:24:20.267258Z`; failed at `2026-11-29T15:24:23.613538Z`.
- Recorded status: **failed**; no task chat reference; returned only: “There was a problem with your scheduled task.”
- No code, test, documentation or issue outcome can be attributed to that automation run. Do not claim it completed work.

### Live automation inventory and schedule snapshot

Exactly two enabled automations were present on this audit:
- Weekday Product UX QA `6b07931b2678819186ee54e818945c69`; timezone `America/Chicago`; next stored schedule `2026-12-01T15:00:00-06:00`.
- API Studio Product Execution `6b07931a698c8191a5a948c912d627ba`; timezone `America/Chicago`; next stored schedule `2026-12-01T08:00:00-06:00`.

No automation ID, enabled state, schedule, recurrence or timezone was changed, and no manual rerun was made. Weekly SEO Growth Review was absent from the live inventory; its existence/current state is UNKNOWN. The historical 2026-11-23 run failed without a report. Do not recreate it. Low-sample GSC/GA4/AdSense stays monitor-only.

## 4. Main / portfolio release outcomes rechecked

- PR #368 merged at `adfac2c170658ff9c15fcd2f17f4fb2731842112`: long-term UX/content method and ten-product handoff.
- PR #370 merged at `2bab51864099fc9fe2dd14fe18023c2762ca959f`: Preview-only CSP observation isolation and permanent post-deploy Production response-header guard for Main host aliases. Its merge-SHA CI [#46561706843](https://github.com/yqh-core/dev-tools/actions/runs/46561706843) and Verify [#46561706911](https://github.com/yqh-core/dev-tools/actions/runs/46561706911) both SUCCESS.
- PR #365 is CLOSED and not merged; do not cite it as current documentation source. PR #368 is the merged long-term method handoff.
- Earlier Main post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) was SUCCESS, and homepage visual job 142029736810 passed 8/8 Chromium checks at 390px and 1440px. This predates PR #370's new live response-header guard and must not be used as proof that the new guard itself was exercised.
- Earlier nine-site technical production crawl [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) passed all nine core sites and its technical quality gate. It is release QA, not traffic/indexing/revenue evidence.
- Earlier API Studio independent-host smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) passed 5/5 for the prior release. It is not evidence that PR #371's new first-request scenario has run on the post-merge custom host.

## 5. Current main and next execution order

Current Main after PR #371: `ab3ffcf04f5eeea34f0a17822e23481085354b92`.

1. **Completed:** PR #371's exact merge-SHA Main CI/Verify, independent API Studio Pages deployment and Production smoke. The real first-request GET returned HTTP 200 in 16 ms; see run #46575544883 and artifact #15452497993.
2. **Completed:** PR #370's Main Production CSP guard passed both aliases in post-deploy run #46575544792; no Preview Report-Only header leaked.
3. **Next API Studio code WIP:** address Collection tree readiness text truncation with concise visible labels and complete accessible descriptions; preserve the fixed sidebar width and test keyboard/320/360/390/1440 layouts. Resolve the `v2026.01.22-v2` header label by defining actual release/build identity, not by arbitrary package-version bump.
4. Do not rebuild OpenAPI refresh: `src/api-studio-product/openapi-refresh.site.e2e.spec.ts` already covers source association, second-source behavior, duplicate replacement protection, conflict review, server selection, script/assertion retention, acknowledged conflict idempotence, atomic cancel, mobile scroll/Apply visibility and zero Relay calls; unit tests cover stale-preview rejection and field-level preservation. Extend only if new evidence shows a missing journey.
5. Main CSP/CORS remaining read-only check is the Pages Function `/api/apiproxy` final response (plus preflight/unsupported method) and any account Transform Rule. Static asset wildcard ACAO is corroborated by artifact #15403950352 (260/260 public static resources) and Cloudflare Pages defaults; no global removal or header mutation by assumption.
6. Continue the ten-product matrix in investment order and keep each site's art direction distinct. DigImg remains owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial support; Fangdai maintain-only; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

## 6. Safety and evidence boundaries

- API Studio shared Relay capacity, account usage/spend, second-real-network path, multi-IP test, deployed lease/expiry, cross-product quota and rollback remain owner-gated under #221. No load tests, IP spoofing, WAF/Cloudflare/billing/secret changes.
- API Studio naming/trademark/CNIPA issue #219 is closed as a focused screen, but legal clearance remains UNKNOWN; no licensed/cleared claim.
- DigImg Windows Runner security audit A–D remains owner-gated. Do not rebase/push/dispatch PR #41 or execute PR-controlled code on the persistent runner until the owner gate is evidenced.
- Preserve all HOLD / MAINTAIN ONLY / FROZEN boundaries and the ten distinct product identities.
- One active product-code WIP at a time. Keep production, Preview, CI, Verify, manual browser and scheduler outcomes separate.


## 7. Main CSP/CORS source map — 2026-12-01

A read-only source audit plus current Cloudflare documentation narrows the wildcard CORS finding.

| Layer | Exact evidence | Finding |
|---|---|---|
| `public/_headers` | Current Main source contains HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options, CSP, asset cache and legacy noindex. No ACAO directive exists. | Not the source in the repository header file. |
| `functions/_middleware.ts` | Only canonical apex-to-`www` HTTPS redirects and `context.next()`. | No CORS response header mutation here. |
| `wrangler.toml` | Only the Pages Functions compatibility date. | No repository-level Pages response-header setting here. |
| `functions/api/apiproxy.js` | First-party same-origin relay; no explicit ACAO header in the inspected response path. | Pages Function responses must be evaluated separately. |
| Cloudflare Pages static asset defaults | Official documentation says Pages adds `Access-Control-Allow-Origin: *` on static asset responses by default. Production crawl artifact [#15403950352](https://github.com/yqh-core/dev-tools/actions/runs/46469660407/artifacts/15403950352) independently shows the header on **260/260** resources: **251 HTML, 5 CSS, 3 JS and 1 image/icon**, all HTTP 200. | **High-confidence source attribution for the crawled static resource set:** it matches the Pages static-asset default exactly. The API-labeled paths in this set are HTML guides, not the dynamic `/api/apiproxy` Function. This is not evidence of private data exposure. |

Official docs:
- [Cloudflare Pages — Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) documents the default static-asset response headers including wildcard ACAO.
- [Cloudflare Pages — Headers](https://developers.cloudflare.com/pages/configuration/headers/) says `_headers` can override default static-asset headers, but explicitly does not apply to responses generated by Pages Functions.
- [Cloudflare Response Header Transform Rules](https://developers.cloudflare.com/rules/transform/response-header-modification/) documents account-level add/set/remove behavior and ordered rule evaluation; this remains a possible additional layer if the observed header is present outside static asset responses.

This is a more specific explanation than the initial “source unknown” label, but it is not a live header capture. Container DNS resolution failed for the production hostnames. The web reader loaded the public Main homepage content but does not expose HTTP response headers. No Pages setting, Cloudflare Transform Rule, Worker, `_headers`, CORS or CSP policy was changed.

**Next read-only check:** capture the final response headers after redirects for one HTML route, versioned JS/CSS, font/image assets and the Pages Function `/api/apiproxy` (including OPTIONS / unsupported-method response). The 260-resource crawl already corroborates wildcard ACAO for static assets; the remaining open question is whether Function responses or account-level Transform Rules add any further behavior. Do not remove the documented static default globally or label it private-data exposure. If Function responses also carry wildcard ACAO, trace their Function/edge layer separately. Keep CORS and CSP separate.

## 8. Accessibility scope disposition

The successful nine-site crawl [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) was reclassified by exact URLs, not aggregate score:
- missing main landmarks and heading/H1 findings map to the existing legacy noindex archive;
- form-label findings map to legacy controls;
- the one missing image alt is `/legacy/checkkeyword/`, also noindex;
- indexable Main routes retained title, description, canonical and expected semantic structure.

Preserve the legacy `X-Robots-Tag: noindex, follow` boundary; do not add headings or reindex legacy routes solely to improve a generic crawler score. Shared CSP/CORS investigation remains in #195. No active Main tool/page accessibility retrofit is supported by this crawl snapshot.

## 9. Public Main homepage live text read

The current public homepage at `https://www.digdevbox.com/` was readable in the web renderer. Its first-fold text confirms a task-first promise (“Tools for real developer tasks”), accurate local-vs-network disclosure, a search entry, three local sample demos and a primary API Studio link. The five task groups and full directory remain present, with 121 tools reported by the live page. This is page-content evidence, not visual screenshot or interaction acceptance. The independent API Studio host was not readable in the same web renderer; that is a tool-access limitation, not proof the host is down.


## 10. Latest production visual and workflow review — 2026-12-01

The live Main homepage Production visual artifact [#15451239628](https://github.com/yqh-core/dev-tools/actions/runs/46575544792/artifacts/15451239628) was downloaded and reviewed:
- Light and dark desktop at 1440×900, mobile at 390×844, plus Chinese/English saved-locale versus browser-locale fixtures were captured.
- The first fold remains task-first: task promise, search, three no-API-call samples and primary API Studio CTA; the sample workspace is visible on mobile after the primary action.
- Privacy choices remain non-blocking with clear Accept/Reject actions and purpose disclosure. Main's own light-first neutral/violet art direction and dark theme keep their hierarchy; do not reopen the broad homepage layout without a reproduced gap.

API Studio's Production artifact [#15452497993](https://github.com/yqh-core/dev-tools/actions/runs/46575544883/artifacts/15452497993) confirms the actual response banner `Received HTTP 200 in 16 ms` at both mobile and desktop widths after the real request. The header still displays `v2026.01.22-v2`; retain as a small, evidence-based polish item.

OpenAPI refresh was re-audited before deciding the next product slice:
- The local source-aware sync engine exists in `src/tools/api-debugger/openapi-sync.ts`.
- Unit coverage is in `src/tools/api-debugger/openapi-sync.test.ts` (operationId path rename mapping, folder/node/scripts/assertions retention, local-edit preservation, explicit Use spec, source-removed operations retained, stale-preview refusal and pure planning).
- Browser coverage already exists in `src/api-studio-product/openapi-refresh.site.e2e.spec.ts`: source association, one-source rule, linked-operation duplicate replacement guard, per-field conflict preview/choice, server switch, scripts/assertions preservation, conflict acknowledgement/idempotence, cancel byte-for-byte, mobile sidebar scroll/Apply visibility and zero Relay calls.
- Therefore do not create duplicate OpenAPI features or tests. The next bounded UI improvement is Collection tree visible readiness text/accessibility and truthful product/build identity.


## 8. Follow-up — PR #376, workflow efficiency and API Studio competitor work (2026-12-01)

- PR #373 merged as 05d87371fbd1f0beea35b12ad8380fd259b5bded, delivering accessible Collection readiness and exact build identity.
- The first post-merge API Studio smoke #46582344676 failed one stale visible-label assertion; five of six tests passed. PR #376 updated only the test expectation to Setup and retained the full diagnostic. Exact-head CI #46583617667 and Verify #46583617533 passed; both Pages Preview checks passed. PR #376 merged as 49c81532e585d786539a0a5c37c9cff13566f471. The corrected merge-SHA Production smoke remains to be confirmed.
- The workflow audit found 32 production crawl starts in the latest 100 runs, many classifier-only; 28 PR CI runs averaging about 8.5 minutes; 28 PR Verify runs averaging about 3.9 minutes. Exact evidence is in 2026-12-01-github-actions-efficiency-audit.md.
- PR #375 is rebuilt on current Main. It contains Main-only crawl triggering, per-PR cancellation, a fail-closed docs-only classifier / job-level skip and refreshed method / handoff. The next docs-only PR must prove required contexts are green / not Pending.
- API Studio competitor research is stored in strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md. Next P1 is homepage Send / Organize / Test shortcuts, accurate theme-color metadata and accessible Settings chrome; response diagnosis follows.
- UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d was a bounded Collection readiness test, not a ten-site audit. Product Execution run 87c53430-1df0-8330-9bf2-bc2b93c7624c failed with no deliverable. Schedules remain unchanged.
- Low-sample analytics remains monitor-only. No Relay, account, DNS, billing, secrets, WAF, runner or automation schedule settings were changed.

## 9. Follow-up — API Studio homepage P1 + second efficiency pass (2026-12-01)

- Main after PR #377: `874bb1b86130cbe4540c63bc602ee3e2aded89bf`.
- PR #377 exact-head CI #46589115813 / Verify #46589115806 passed; both Pages Preview checks passed. Screenshots at 320 / 390 / 1440 confirmed first-fold task shortcuts and responsive Settings layout.
- The first merged-SHA API Studio Production smoke #46591009655 failed one stale expectation for theme-color `#08111d`; actual light marketing canvas is `#f8f8fc`. Five other tests passed. The assertion correction is in PR #378; no runtime request / Relay / SSRF defect was observed.
- Main CI #46590413748 and Verify #46590413932 passed on Main 874bb.
- PR #375's second efficiency observation: API Studio-only Main change still started Main Post-deploy SEO smoke #46591009694 and SEO crawl #46591009610. PR #378 scopes Main smoke to deployable Main files or its own guard controls; API Studio remains on its dedicated Production smoke.
- PR #378 also extends docs-only classification to Main `before...after` pushes. Unknown / mixed / initial / force-push / truncated / unavailable file scope stays full CI / Verify.
- The next proof after PR #378 merges is a pure Markdown-only PR and Main push showing required `ci` / `build` contexts green / not Pending while heavy jobs skip; a deployable Main change and a smoke-guard change must still trigger the appropriate Production acceptance.
- Next API Studio product batch: response diagnosis / recovery, then safe Collection / Environment contextual actions. No Relay account/capacity, billing, SSRF or storage changes.
