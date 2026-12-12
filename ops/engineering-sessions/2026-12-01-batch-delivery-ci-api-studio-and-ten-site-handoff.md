# Engineering session — delivery efficiency, API Studio release and ten-site continuation

**Date:** 2026-12-01  
**Repository:** yqh-core/dev-tools  
**Main SHA at reconciliation:** 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad

## 1. Reconciled release state

API Studio response inspector PR #385 is merged and Production-accepted.

- Final tested PR head: 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac.
- Main merge SHA: 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad.
- Main merge CI #46672789988 and Verify #46672790093 used exact-tree reuse after matching the merged tree to the tested PR head; duplicate heavy jobs skipped.
- API Studio Production smoke #46672857734: SUCCESS, 6/6.
- Main post-deploy smoke #46672857707: SUCCESS.
- Nine-site technical crawl / quality gate #46672857754: SUCCESS.
- Shipped scope: Body / Headers / Tests; accessible tabs and keyboard navigation; strict application JSON media allowlist; raw escaped text for text +json, missing MIME and malformed JSON; searchable headers/body; mixed per-assertion reporting; no extra Relay call during local section switching; response remains text-only and redacted.

This supersedes the older PR #385 OPEN / not Production text in prior handoff snapshots.

## 2. Active product work — Unit Converter

Only active product-code WIP observed: PR #388, head 6637416924af2f61c8fdd20f87cd6605a88e0022, based on Main 2853fadc.

- CI #46681835241: SUCCESS (Lint, Relay/DO checks, unit tests and typecheck).
- Verify #46681835943: IN_PROGRESS at the last job snapshot, during Main Chromium browser regression. Typecheck/build and classifier/example/SEO self-check stages had succeeded; independent API Studio build/E2E and artifact stages were still pending at that snapshot.
- CoderKit Preview for head 6637416 reported successful.
- No merge or Production pass is claimed from this snapshot.

PR #388 localizes all 14 categories and units in EN/ZH; distinguishes Mass from Force; uses decimal SI kB/MB/GB and binary IEC KiB/MiB/GiB; retains 1 B = 8 bit and Chinese customary units; keeps temperature affine; improves the conversion/result hierarchy; and adds concise bilingual instructions and responsive coverage. See Issue #387.

## 3. CI diagnosis — queue is not proven to be the root cause

Observed comparative measurements:

| Change | CI | Verify | Combined runner-seconds | All-green critical path |
|---|---:|---:|---:|---:|
| PR #383 baseline | 465s | 177s | 642s | 465s |
| PR #384 first layout | 119s | 608s | 727s | 608s |
| PR #385 final layout | 114s | 578s | 692s | 578s |

These are individual observations, not a statistical benchmark. #385 improved 35 runner-seconds and 30 critical-path seconds over the first #384 layout, but still used 50 more runner-seconds and had a 113-second longer critical path than #383.

Historical bounded run sampling did not establish queue saturation: sampled run creation and start timestamps were generally equal. The clearer demonstrated inefficiency was premature intermediate PR heads: seven heads across about 63 minutes generated 14 CI/Verify starts, six stale cancellations and five intermediate failures. Another structural issue is serial Main and API Studio browser suites inside Verify.

Do not assume more concurrency is always better. Issue #386 is the separate post-#388 benchmark:
- retain Cloudflare-compatible Main build and exact tested output;
- consider parallel Main and independent API Studio jobs inside Verify;
- retain a lightweight final build aggregator so the required build context remains stable, after confirming branch-protection semantics;
- keep CI as quick lint / Relay / unit / typecheck;
- measure created-to-start queue delay, job and named step durations, all-green critical path, runner-seconds, test count/retries/flakes, resource/OOM, pnpm cache/install time and artifact transfer;
- do not raise workers/retries, add browser caches or move build outputs through artifacts without a controlled same-runner comparison;
- preserve every test, screenshot group, workflow contract, exact-tree reuse, fail-closed docs-only classification and production gate.

GitHub's current workflow syntax documents that concurrency queue single keeps at most one pending run; queue max permits up to 100 pending but is incompatible with cancel-in-progress. Retain cancellation for superseded PR heads; queueing is for ordered operations where dropping an intermediate operation would be unsafe. GitHub documents caches for reusable dependencies/intermediates and artifacts for produced outputs/reports/logs. The current setup-node already caches pnpm dependencies.

## 4. Product and portfolio direction

- API Studio is the tenth independent product, live at https://apistudio.digdevbox.com. Main /api-studio/ is its discovery/fallback route. Main API Debugger is the quick single-request tool; do not confuse it with the full API Studio workspace.
- API Studio competitor translation: Abacus.AI task-led entry; JetBrains work-surface hierarchy; Primer accessibility/design-token discipline; Postman response comprehension; Bruno value-preserving OpenAPI sync and contextual actions. Do not copy brands, claim parity or add features without reproduced friction.
- Main homepage keeps API / JSON / JWT / Conversion / Network and full /tools. Audit category destinations before selecting a curated Featured tools surface. Choose by task value, correctness, reliability, privacy/performance, mobile usability and instruction quality; not low-sample analytics.
- After #388 release and #386 benchmark, improve one high-value Main utility page with hierarchy, labels, worked example, error/empty/success states, options/limits and an expert but concise guide.
- Ten experiences = nine core sites plus API Studio. Preserve distinct visual styles and investment tiers: DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai maintain-only; ImageForge/Draw and DigTTSReader hold; Geek Typing frozen. Do not claim all ten have been redesigned.

## 5. Automation and owner-gate reconciliation

- API Studio Product Execution run 34aa1ebb-ace0-8327-8207-1fa04e665fa2: COMPLETED; latest result ID matched. Its old PR #385 findings are superseded by the later release.
- Weekday Product UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d: COMPLETED; result ID matched. It was Collection-readiness QA on an older Main SHA, not a ten-site audit.
- Exactly two automations remain enabled; schedules, timezones and enabled states unchanged. No Weekly SEO Growth Review exists.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl is a release regression gate.
- API Studio Relay capacity, second network path, bounded multi-IP testing, lease behavior, costs and Main-project decision remain owner-gated under #221. Trademark/CNIPA #219 is UNKNOWN. No load tests, Cloudflare settings, secrets, DNS, WAF, billing, Relay policy or Windows Runner changes were made.

## 6. Next ordered work

1. Complete exact-head PR #388 acceptance, merge the tested SHA and verify Main Production after deployment.
2. Execute Issue #386 as an isolated, measured workflow experiment.
3. Audit five Main homepage destinations; choose useful Featured tools only; improve one concrete tool page.
4. Continue ten-site tiers and update GitHub memory at meaningful milestones, not every micro-commit.

## References checked 2026-12-01

- GitHub Actions workflow syntax / concurrency: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- GitHub dependency caching: https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching
- GitHub workflow artifacts: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
- Postman response structure: https://learning.postman.com/docs/use/send-requests/response-data/responses/
- Bruno changelog: https://www.usebruno.com/changelog
- Unit Converter research: https://github.com/yqh-core/dev-tools/issues/387
- CI benchmark: https://github.com/yqh-core/dev-tools/issues/386
