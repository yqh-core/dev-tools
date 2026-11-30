# API Studio request-history privacy delivery and portfolio visual review — 2026-11-30

**Repository:** `yqh-core/dev-tools`  
**Feature PR:** [#307](https://github.com/yqh-core/dev-tools/pull/307)  
**Feature head:** `d71c8689e342976c55466f1a95def1f192fbdb62`  
**Merge SHA:** `10ec572bc42e2341e86ca70fb57d005634dd0af6`  
**Portfolio roadmap:** [90-day execution roadmap](../../strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md)  
**API Studio product backlog:** [Issue #303](https://github.com/yqh-core/dev-tools/issues/303)

## 1. Portfolio priorities recovered

This remains a ten-product portfolio, not ten simultaneous redesigns. Each product keeps its own art direction and user promise.

| Product | Post-review posture | Current guardrail |
|---|---|---|
| DigImg | ACTIVE / Tier A reliability | PR #41 is blocked by owner-side Windows Runner security audit A–D. Do not rebase, push, dispatch or run PR-controlled code on the persistent host until identity, credential, cleanup, service and proxy-readiness evidence is closed. |
| DigDevBox Main | ACTIVE / focused discovery maintenance | Preserve the five existing task groups: API, JSON, JWT, Conversion and Network. API Studio is the flagship; API Debugger remains the fast one-request path. No duplicate Popular grid or broad homepage rewrite. |
| API Studio | ACTIVE / independent tenth product | Product is live at `https://apistudio.digdevbox.com`; continue one measured product-quality slice at a time under #303. |
| StreamPlay | Selective maintenance | One reproduced journey/reliability issue at a time. |
| IP Locator | Selective maintenance | Preserve source attribution and communicate approximation clearly. |
| Forge Notes | Supporting editorial asset | Original task-completion tutorials, not thin content volume. |
| ImageForge | HOLD | Critical security, availability or compatibility only. |
| DigTTSReader | HOLD | Critical reliability, security or compatibility only. |
| Fangdai | MAINTAIN ONLY | Preserve the Chinese-market mortgage-calculator scope. |
| Geek Typing | FROZEN | Critical security, availability or compatibility only. |

The current authority is the 90-day roadmap and execution control board, not older handoff snapshots. Evidence stages remain distinct: implemented, tested, merged, deployed, production-verified, user-validated and commercially validated.

## 2. Abacus AI Bot homepage pattern — observed and transferred

Reference reviewed 2026-11-30: https://bot.abacus.ai/

Observed pattern:
1. Lead with a task-oriented prompt and a few recognizable entry tasks.
2. Show the product surface in use, including visible work stages and a result preview.
3. Demonstrate a failure/correction/re-run example so the user sees the outcome, not only a feature list.
4. Reveal templates, integrations and deeper platform capabilities progressively.

Transfer decisions:
- **API Studio:** retain the dedicated developer-workbench identity; keep a task-led hero and one primary workspace action; use the existing four-step walkthrough as a truthful sample-only explanation. The walkthrough must not imply a network request occurred.
- **DigDevBox Main:** preserve the current task-first search, task chips, local JSON/JWT/Regex examples, API Studio entry and five task groups. No second carousel or duplicate Popular section. Only reopen the hero for a reproduced discovery or responsiveness defect.
- **Video:** second-stage work after real task behavior and privacy boundaries are stable. Use captions, transcript, poster-first/self-hosted delivery, accessible pause/play, reduced-motion handling, no audible autoplay, no large mobile preload and no third-party tracking before consent. Measure payload bytes and LCP/CLS.

This is a presentation reference, not an API-client feature-parity or performance benchmark. Borrow the explanation sequence, not assets, copy or branding.

## 3. Main homepage visual review

Exact-head CI artifact: [homepage-first-fold #15320619898](https://github.com/yqh-core/dev-tools/actions/runs/46288434705/artifacts/15320619898)

Manually reviewed:
- 1440×900 desktop light mode
- 390×844 mobile light mode
- 1440×900 desktop dark mode
- 390×844 mobile tool route / consent placement

Findings:
- Desktop hero uses a clean two-column composition: task promise/search/shortcuts and CTAs on the left; clearly labelled local sample on the right.
- Main action hierarchy is intact: Browse all tools plus Open API Studio, followed by the current five task groups.
- Mobile keeps the search entry, task shortcuts, primary CTAs and sample usable in the first screen, without obvious horizontal overflow.
- Dark mode preserves the same hierarchy and contrast.
- The privacy choice panel is in document flow in the reviewed captures; it does not appear as a fixed overlay covering the tool editor.
- The current light neutral/lavender + violet action palette is coherent; the dark mode remains a separate surface treatment. Do not change tokens merely to copy a competitor color value.

These are CI/Preview screenshots, not a fresh production browser session.

## 4. API Studio #307 — implemented and merged

### Problem and scope

Unmarked conventional sensitive keys in valid JSON request bodies could remain in the browser-local Request History snapshot. The implementation only modifies the **history snapshot**.

Changed files:
- `src/tools/api-debugger/request-history.ts`
- `src/tools/api-debugger/request-history.test.ts`
- `src/pages/ApiStudio.page.vue`
- `src/api-studio-product/site.e2e.spec.ts`
- `product-api-studio/docs/privacy/index.html`

Behavior:
- Recursively redact values under common sensitive key names, normalized across camelCase, hyphen and underscore variants.
- Preserve exact standalone `{{variable}}` placeholders, ordinary keys, arrays and nested structure.
- Keep outbound request values unchanged; browser E2E captures the actual Relay payload and checks that only the stored history copy is sanitized.
- Re-sanitize legacy history on parse/restore; no changes to collections, backup files, OpenAPI import/export, or response handling.

Limitations remain explicit:
- Heuristic only applies to valid JSON and common field names.
- Custom names, plain text, form bodies, script content, malformed JSON and values beyond the bounded nesting depth may remain.
- It is not comprehensive secret detection.
- Browser `localStorage` remains origin-local and is **not encrypted at rest**.

### Exact feature-head verification

| Gate | Run | Result |
|---|---|---|
| Generic CI | [#46288434705](https://github.com/yqh-core/dev-tools/actions/runs/46288434705) | SUCCESS — 130 test files / 1,496 unit tests; 188 Chromium E2E; lint, Relay/DO lint and bundle, typecheck and build passed. |
| API Studio Verify/Build | [#46288434714](https://github.com/yqh-core/dev-tools/actions/runs/46288434714) | SUCCESS — 58 output-contract checks; standalone product build; 28 API Studio Chromium E2E passed. |
| API Studio visual artifact | [#15321023228](https://github.com/yqh-core/dev-tools/actions/runs/46288434714/artifacts/15321023228) | 47 screenshots; manually reviewed 1440×900 and 390×844 homepage, 320×844 first-request workspace and guided demo. |
| Cloudflare Preview | coderkit + apistudio | Both exact feature-head preview checks succeeded. |

An earlier lint failure belonged to superseded commit `5874878`; it was not the final feature head. The final head `d71c868` passed all checks.

### Merge and post-merge state

- PR #307 was squash-merged normally, with expected head SHA protection.
- Merge SHA: `10ec572bc42e2341e86ca70fb57d005634dd0af6`.
- Issue #306 was closed as completed with the merge and feature-head acceptance recorded.
- Merge-SHA CI [#46289266596](https://github.com/yqh-core/dev-tools/actions/runs/46289266596) completed SUCCESS (27/27); Verify/Build [#46289266633](https://github.com/yqh-core/dev-tools/actions/runs/46289266633) completed SUCCESS (19/19). Cloudflare Pages checks for `coderkit` and `apistudio` both completed successfully on `10ec572`, with Pages URLs reported by the integration; these are not custom-domain production-host verification.

### Independent production smoke follow-up

The existing `.github/workflows/post-deploy-seo-smoke.yml` checks Main at `https://www.digdevbox.com`; it does not prove that the independent custom host `https://apistudio.digdevbox.com` serves the merged API Studio release. The Cloudflare check exposes a Pages deployment URL, which must not be conflated with the custom domain.

Created [Issue #308](https://github.com/yqh-core/dev-tools/issues/308) to add an exact-SHA, project-specific Pages wait and production-host smoke for API Studio, including public routes, canonical/robots boundaries, privacy copy, responsive screenshots and a no-send first-request check. This follow-up is open and not yet implemented.

### Main post-deploy smoke diagnosis and repair

The merge-SHA Main post-deploy SEO smoke [#46289668231](https://github.com/yqh-core/dev-tools/actions/runs/46289668231) ended **FAILURE** after 90 waits / 15 minutes. The job did not reach the crawler route assertions. Logs showed `check not created` for every attempt, then `Exact Cloudflare Pages deployment did not complete within 15 minutes`.

Root cause confirmed from exact commit check-runs and workflow source:
- Main's actual Cloudflare check name is `Cloudflare Pages: coderkit`; the workflow only searched for generic `Cloudflare Pages`.
- Its fallback still expected the former Percentage Calculator title `Percentage Calculator — Percent of, Change & Difference - DigDevBox`; current public page title is `Percentage Calculator — 7 Modes - DigDevBox`.
- Current public pages were inspected: Percentage Calculator, htpasswd Generator, Outlook Safe Links Decoder and ETA Calculator. The current title/description data is recorded in Issue #311 and the fix.

Created [Issue #311](https://github.com/yqh-core/dev-tools/issues/311) and opened [PR #312](https://github.com/yqh-core/dev-tools/pull/312) to match the exact-SHA `Cloudflare Pages: coderkit` check (keeping a legacy generic-name compatibility option), update the stale title marker and print which production markers are missing. At latest read, CI #46327464594 and Verify #46327464593 were in progress. API Studio's own Pages check must never be mistaken for CoderKit.

### Visual and documentation follow-ups

- [PR #309](https://github.com/yqh-core/dev-tools/pull/309) aligns the Main sidebar hero SVG with the existing semantic violet palette; only SVG colors and a palette regression test change. CI #46290255294 SUCCESS (27/27), Verify #46290255298 SUCCESS (19/19), CoderKit and API Studio Pages previews SUCCESS. Screenshot artifact #15321992089 reviewed at desktop expanded/collapsed and mobile 390px; violet header and geometry are correct.
- [PR #310](https://github.com/yqh-core/dev-tools/pull/310) synchronizes the control board, live handoff and roadmap. CI #46290483196 SUCCESS (27/27), Verify #46290483202 SUCCESS (19/19), both project Pages previews SUCCESS. The current Main smoke diagnosis has been added to this documentation branch before merge.


## 5. API Studio remaining work

- Issue #221 remains open for account spend/alert/usage boundaries, same-real-IP across execution paths, bounded multi-IP verification, deployed four-lease/20-second expiry and rollback evidence. No load test or Cloudflare account-setting change was run in this session.
- Main `coderkit` Relay remains local mode. Do not enable shared mode on Main until all operational and traffic-impact gates are evidenced.
- Continue task-based evaluation under #303 when consented developers are available; the 5–10 participant target is a plan, not an achieved sample.
- Defer broad protocol parity and paid/team features until demand, security and support costs are evidenced.
- Keep the existing demo sample-only and the privacy language precise.

## 6. Automation audit retained

- Product Execution automation ID `6b07931a698c8191a5a948c912d627ba` is enabled. Latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler error and no deliverable.
- Weekday Product UX QA ID `6b07931b2678819186ee54e818945c69` is enabled. Latest completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250 only; it is not full ten-site QA and did not validate API Studio.
- Weekly SEO Growth Review was not present in the live automation list; existence/enabled state remains UNKNOWN. Its historical Nov 23 attempt failed generically with no SEO output.
- No manual scheduled task run was triggered. Low-sample GSC/AdSense remains monitor-only; technical crawl and production smoke remain release checks.

## 7. Single next-action order

1. Merge documentation PR #310 and visual-cohesion PR #309 after their exact-head checks (already all green), then merge #312 after its CI/Verify and confirm the new Main post-deploy smoke reaches the crawler-route checks and succeeds.
2. Implement and run #308 to verify the actual `https://apistudio.digdevbox.com` custom production host; do not equate Pages Preview with custom-host verification.
3. Continue #221 owner/account-side evidence and a task-based #303 evaluation; no unbounded test or Production setting change.
4. Keep DigImg PR #41 blocked until the owner closes Runner security audit A–D and the isolated `ghrunner` identity/proxy readiness are verifiable.
5. Select the next single product WIP from the roadmap only after the current release gates are reconciled.

Do not bypass branch protection, the DigImg Runner isolation gate, Relay cost limits, or governance audit thresholds.

## Latest reconciliation — Main visual merge and refreshed follow-up PRs (2026-11-30)

- Main sidebar header fix [PR #309](https://github.com/yqh-core/dev-tools/pull/309) MERGED at `bf7a17ad3381fac2db8d94cf552bc8a23acfd16a`; exact-head CI #46290255294 (27/27), Verify #46290255298 (19/19), CoderKit and API Studio Pages Previews passed. Main stays violet/light-neutral; API Studio remains visually independent.
- The original Main post-deploy smoke [#46289668231](https://github.com/yqh-core/dev-tools/actions/runs/46289668231) failed only in its deployment wait before crawler route assertions. Issue #311 / PR #312 correct the project check name `Cloudflare Pages: coderkit` and stale Percentage Calculator title. PR #312 has been rebased onto Main `bf7a17ad`; current head `2818c2411c641b871b3a74ce440c7f390f598471`, exact-head CI #46328417329 and Verify #46328417336 running.
- Long-term project memory PR #310 was rebased onto Main `bf7a17ad`; current head `ee75574e207cf6f9ec89e1333ec3a4b373dc80b0`, exact-head CI #46328444005 and Verify #46328443975 running. This branch contains the refreshed DEVELOPER_HANDOFF, execution board, roadmap baseline and this session log.
- Separate API Studio custom-host smoke [PR #313](https://github.com/yqh-core/dev-tools/pull/313) / [Issue #308](https://github.com/yqh-core/dev-tools/issues/308) adds exact-SHA `Cloudflare Pages: apistudio` wait, distinct custom-host readiness checks and read-only Playwright acceptance for seven public routes, robots/sitemap, Guide 04 privacy boundaries, workspace noindex and 1440/390/320px screenshots with a no-auto-send assertion. It never clicks Send or changes Cloudflare/Relay settings. After initial lint issues (process global + string concatenation) were corrected, the branch was rebased onto Main `bf7a17ad`; current head `e340699cfc4cce7f4723d76638209456d602a136`, CI #46328500853 and Verify #46328500868 running.
- The rebase was performed as exact tree overlays onto the current Main tree with the PR file scopes preserved. Main changes from #309 were retained; the three PRs each now have Main as their sole parent and are ahead by one commit before subsequent doc-only updates. Re-check exact branch head, checks and mergeability before merge.
- Main's merge-SHA CI/Verify after #309 were still running at the latest read (#46328290615 / #46328290868); the Pages check was not an independent custom-host proof. Continue separating Preview, custom-host Production and task validation.


## Latest reconciliation — Main production gate repair merged (2026-11-30)

- [PR #312](https://github.com/yqh-core/dev-tools/pull/312) MERGED at `820b7e6cd9c2c3616a8e333c7109a6e143fdf69b`. Exact-head CI #46330061176 SUCCESS (27/27) and Verify #46330061182 SUCCESS (19/19). It updates both Main production gates (`post-deploy-seo-smoke.yml` and `seo-production-crawl.yml`) to match exact-SHA `Cloudflare Pages: coderkit`, retain legacy generic-name compatibility, and never accept the independent `apistudio` check. It also updates Percentage Calculator's current title and sequential-adjustment body phrase.
- Old Main post-deploy smoke #46328613386 and SEO crawl audit #46328613589 both failed after 90 waits before route assertions because they used the stale generic check matcher. These runs are historical failures of the old workflow revision.
- New merge-SHA SEO production crawl [#46331115642](https://github.com/yqh-core/dev-tools/actions/runs/46331115642) has `wait-for-deploy` **SUCCESS** and Main site crawl running; the prior `check not created` loop is resolved. Merge-SHA Main CI #46331115711, Verify #46331115703 and API Studio Pages check #141560903249 were still in progress at this snapshot. The fresh Main post-deploy Smoke starts after Verify completes; do not claim it has passed until terminal success.
- [PR #313](https://github.com/yqh-core/dev-tools/pull/313) was rebased onto new Main `820b7e6c` at head `12160a143e6589dce4d4ceb11f7dc390fdcc71d2`; exact-head CI #46331331698 and Verify #46331331771 are running. It adds the separate read-only API Studio custom-host smoke under Issue #308. No real Send or Cloudflare/Relay mutation.
- PR #310's long-term memory files are now rebased onto Main `820b7e6c` and refreshed in this branch; final exact-head checks must be rerun before merge.

## Latest reconciliation — Main production gates passed; API Studio custom-host smoke merged (2026-11-30)

- Main production gate repair [PR #312](https://github.com/yqh-core/dev-tools/pull/312) is merged at `820b7e6cd9c2c3616a8e333c7109a6e143fdf69b`; exact-head CI #46330061176 SUCCESS (27/27), Verify #46330061182 SUCCESS (19/19).
- Main production Post-deploy Smoke [#46331466276](https://github.com/yqh-core/dev-tools/actions/runs/46331466276): `production-smoke` 5/5 SUCCESS and `production-homepage-visual` 12/12 SUCCESS. Screenshots are in artifact #15337872845.
- Main SEO Production Crawl [#46331115642](https://github.com/yqh-core/dev-tools/actions/runs/46331115642): exact deployment wait 5/5, all nine site crawl jobs completed successfully, final SEO crawl quality gate 6/6 SUCCESS. This confirms the corrected `Cloudflare Pages: coderkit` matcher works for production, and issue #311 has been closed completed.
- API Studio custom-host production smoke [PR #313](https://github.com/yqh-core/dev-tools/pull/313) is now MERGED at `67e5f1f6321dba8028b603005ec4d63b13f12f84`; feature-head CI #46331331698 SUCCESS (27/27), Verify #46331331771 SUCCESS (19/19). The workflow detects API Studio product changes, waits for the exact `Cloudflare Pages: apistudio` check, then probes the actual custom host and runs read-only Playwright acceptance for all seven public routes, robots/sitemap, privacy wording, workspace noindex, 1440/390/320px geometry and no automatic API send. It never clicks Send or mutates Cloudflare/Relay.
- Merge-SHA Main CI #46332205679, Verify #46332205642 and Cloudflare Pages `apistudio` check #141564388418 were in progress when this record was refreshed. The first `API Studio production smoke` workflow run should start after Verify completes; Issue #308 remains open until its actual custom-host smoke and screenshot artifacts pass.
- PR #310 long-term memory sync has been rebased onto Main `67e5f1f6`; its exact-head checks are being rerun after this update. Merge only after CI/Verify terminal success.

## Final reconciliation — API Studio custom production host accepted (2026-11-30)

- API Studio custom-host production workflow [#46332596012](https://github.com/yqh-core/dev-tools/actions/runs/46332596012) completed **SUCCESS, 15/15 job steps**. It waited for the exact SHA's `Cloudflare Pages: apistudio` check, then confirmed the actual host `https://apistudio.digdevbox.com` served the expected homepage, privacy-guide marker and `/app/` `noindex,nofollow` marker.
- Playwright production spec: **4 passed, 0 failed**. It verified seven public canonical routes and metadata, robots/sitemap inclusion/exclusion, Guide 04's precise localStorage/JSON-heuristic limits, empty first-use workspace, no `/api/apiproxy` request on first open, and desktop/mobile/narrow workspace and homepage behavior.
- Production artifact [#15338439181](https://github.com/yqh-core/dev-tools/actions/runs/46332596012/artifacts/15338439181) contains five screenshots (homepage 1440×900 and 390×844; workspace 1440×900, 390×844 and 320×844). All five were opened and visually reviewed. No horizontal overflow/clipping was seen in the reviewed viewports; the first workspace remains visibly empty and the privacy limitations are readable in the panel.
- No real external API request was sent. The smoke is GET/page-load only; it did not change Cloudflare, Relay, WAF, secrets, billing or account settings.
- [Issue #308](https://github.com/yqh-core/dev-tools/issues/308) is CLOSED as completed with the exact run/artifact evidence. Relay operating-envelope evidence (cost/alerts, real-IP continuity, multi-IP limits, deployed leases/expiry and rollback) remains separate under [#221](https://github.com/yqh-core/dev-tools/issues/221).
- Main `67e5f1f6` post-deploy SEO smoke [#46331466276](https://github.com/yqh-core/dev-tools/actions/runs/46331466276) SUCCESS: production smoke 5/5 and homepage visual 12/12. Main SEO production crawl [#46331115642](https://github.com/yqh-core/dev-tools/actions/runs/46331115642) SUCCESS: all nine site crawl jobs and the final quality gate 6/6. Main merge-SHA CI #46332205679 SUCCESS (27/27) and Verify #46332205642 SUCCESS (19/19).
- Long-term memory PR [#310](https://github.com/yqh-core/dev-tools/pull/310) has been refreshed with this final state on branch `docs/api-studio-history-redaction-handoff-20261130`; its latest exact-head CI/Verify runs are being repeated after the last documentation edit. Merge only after both are terminal-success.


## Final handoff merge — repository and deployed-code baselines separated (2026-11-30)

- Long-term memory PR [#310](https://github.com/yqh-core/dev-tools/pull/310) **MERGED** at repository main SHA `748316475dfd1debef05a29cc6dcda3c002209d8`. Exact feature-head CI #46334196844 SUCCESS (27/27), Verify #46334196790 SUCCESS (19/19), and both CoderKit/API Studio Pages Preview checks SUCCESS. It updated the live handoff, execution board, 90-day roadmap and this engineering-session record.
- The latest deployed **site-code** baseline remains `67e5f1f6321dba8028b603005ec4d63b13f12f84` (PR #313 merged). PR #310 added only documentation/operating-memory updates; no app, tool, asset or deployment code changed. The current repository main SHA `74831647` therefore differs from the latest deployed code baseline by a documentation-only commit.
- The final `DEVELOPER_HANDOFF.md` now directs the next session to: (1) continue owner-authorized #221 Relay operating-envelope evidence (usage/spend/alerts, same-real-IP path continuity, bounded multi-IP, deployed lease expiry and rollback); (2) prepare/execute the consented task-based API Studio evaluation under #303 when developer participants are available; (3) keep DigImg #41 blocked until the Windows Runner security audit and isolated service identity/credential conditions are satisfied.
- Ten-site posture stays unchanged: Main focused maintenance; API Studio active independent product; DigImg Tier A but Runner-gated; StreamPlay/IP Locator selective; Forge Notes supporting editorial asset; ImageForge/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN. Keep each product's own visual identity.
