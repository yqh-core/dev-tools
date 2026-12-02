# Production route acceptance and CI efficiency handoff — 2026-12-02

## Current repository state

- Repository: `yqh-core/dev-tools`
- Main at start of this handoff: `d53ad195cf53f3644a70968069004514e8e9ee74`
- Unit Converter product change PR #388 merged at `df06658a214710633160153df09a42695bddf4ab`.
- Production route acceptance PR #390 merged at `d53ad195cf53f3644a70968069004514e8e9ee74`, exact tested head `6eca50956162daeadc5a8fb9c96c1176d8085f71`.
- Exact PR #390 CI #46776909423 and Verify #46776909313 completed SUCCESS. The PR adds:
  - an HTTP 200 / exact final URL / self-canonical / 14-category SI-IEC copy contract for `/unit-converter/`;
  - rejection of obsolete 11-category and `KB = 1024 bytes` copy;
  - EN/ZH Playwright Production journey at 320, 360, 390 and 1440px, hooked into the existing post-deploy workflow when the smoke contract changes;
  - regression coverage so workflow-only smoke changes still launch the production browser journey without waiting for a new site deployment.
- No separate workflow was added and no feature/quality gate was removed.

## Important Production uncertainty

Earlier post-merge checks on `df06658` all passed: Main CI #46774162622, Verify #46774162480, API Studio Production smoke #46775300176, Main homepage post-deploy smoke #46775299977 and nine-site technical crawl #46775299902. The homepage smoke asserted build SHA and homepage H1; it contained no Unit Converter route assertion.

A public page-reader retrieval on 2026-12-02 still rendered old 11-category copy and `KB = 1024 bytes`. PR #390's new guard is designed to establish the actual uncached route body. A direct shell `curl` from this session could not resolve DNS, and cache-busted web-reader requests were unavailable. Therefore:
- route cache/build mismatch is **not yet diagnosed**;
- do not call the old web-reader result conclusive proof of a live CDN cache defect;
- do not mark Unit Converter Production accepted until the exact Main-triggered route HTML and browser checks pass;
- if the check fails, compare live HTML, final URL, canonical and exact deployed SHA; then trace the generated page's guide/locale data path and Cloudflare cache behavior before patching.

Merged #388 source already updated `src/tools/guides.en.ts`, `src/tools/guides.zh.ts`, `locales/en.yml`, `locales/zh.yml`, the unit service/component, and browser/unit tests. The remaining uncertainty is serving/Production acceptance, not whether the PR contained the corrected source text.

## CI efficiency evidence and operating decision

- PR #388's measured exact-head CI/Verify pair: CI 168s, Verify 679s, total 847 runner-seconds; all-green critical path around 725s.
- Queue delay was close to zero in that one observed pair. The audit history shows repeated intermediate PR heads, stale cancellations and multiple CI/Verify starts; the best-supported avoidable cost is fragmented pushing and serial product validation, not proven runner saturation.
- Keep per-PR concurrency with cancellation; do not add `queue: max` to PR validation.
- Batch source, tests, copy, method and handoff before pushing one final head. Let a single CI / Verify / Preview set run for that head. Inspect meaningful milestones, do not busy-poll or push speculative commits while checks are underway.
- Preserve `ci` and `build` required contexts, classifier safety, exact-tree reuse, Main uncancelled checks, complete E2E and artifact inventory, deployment marker checks and affected-product Production smoke.

### Issue #386 experiment

- Current staged branch `ci/verify-parallel-product-lanes-experiment` was based on `df06658`; it is stale after #390 and its workflow validation ownership test predates the new production smoke controls.
- Rebase onto `d53ad195cf53f3644a70968069004514e8e9ee74`; merge all #390 Unit Converter route-smoke ownership checks and Node-only contract test wiring.
- Experiment shape splits Main and API Studio build/browser validation into parallel Verify jobs with one fail-closed aggregate retaining the required `build` context.
- Benchmark all-green critical path, runner-seconds, queue delay, install/build/browser time and artifact transfer. The second runner repeats pnpm/font/Chromium setup. Adopt only if measured wall-clock gain justifies the extra runner cost/complexity; otherwise keep current topology.
- Do not open the experiment PR until the #390 Main Production route/browser result is successful.

## API Studio competitor update

Official materials checked 2026-12-02:
- Bruno v4.4.0 (2026-11-24): OpenAPI sync preserving existing values, contextual actions, secret-field treatment and higher-iteration Runner handling — https://www.usebruno.com/changelog
- Hoppscotch 2026.11.1 (2026-11-30): a stability release focused on self-hosted SPA fallback and desktop connection recovery — https://github.com/hoppscotch/hoppscotch/releases
- Postman API Client: protocols, auth, collections/environments, scripting and response inspection — https://www.postman.com/product/api-client/
- JetBrains HTTP Client: scratch vs physical request files, saved run configurations, environment selection and response-output history — https://www.jetbrains.com/help/idea/http-client-in-product-code-editor.html

API Studio's next P2 journey should remain first request → save/organize → environment reuse → ordered collection run → failed assertion/NOT SENT diagnosis → manual recovery. Existing response inspector and OpenAPI safeguards are already shipped. No-account/local-first, explicit-send-only networking, redaction, backup compatibility and Relay owner gates remain mandatory.

## Ten-product priorities retained

- Ten experiences = nine core sites plus independent API Studio; each site keeps its own art direction and typography.
- Main homepage: preserve API, JSON, JWT, Conversion, Network groups; API Studio full workspace flagship; API Debugger fast single-request flow; retain full `/tools`.
- Next: after route gate and CI benchmark, improve API Studio's P2 task journey, audit the five homepage destinations/Featured tools, then one complete Main tool-page vertical slice, followed by the matrix by investment tier.
- Low-sample GSC / GA4 / AdSense stays monitor-only. Technical crawl is a release regression gate.
- Existing HOLD / MAINTAIN ONLY / FROZEN and operator-only settings are unchanged.

## Automation history

The repository handoff records two enabled automation schedules, unchanged. The previous known Weekday UX QA result `81ac3d01-4118-8328-a735-03bab4bd105d` covered Collection readiness, not all ten sites; Product Execution run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` related to the earlier API Studio PR #385 and is superseded by the release. No newer run outcome was independently verified in this session; do not state that a scheduled task completed without a matching run record. No automation schedule was modified.

## Next exact actions

1. Confirm Main #390 route contract + browser job success; otherwise diagnose and fix the real serving path.
2. Rebase Issue #386 branch on `d53ad195cf53f3644a70968069004514e8e9ee74`, run local/YAML/static checks, then open one benchmark PR and inspect its final-head results once.
3. Resume API Studio P2 with task-based friction evidence.
4. Audit and prioritize homepage destinations/Featured tools; then deliver one complete Main tool vertical slice.
5. Keep project board, start page, method and handoff synchronized with exact SHAs and run IDs.

