# CI / Verify validation ownership redesign — 2026-12-01

## Purpose

Reduce duplicate Main build work and keep browser validation attached to the artifact it verifies. This change does not lower quality gates.

## Baseline and evidence

Source audit:
- CI previously built Main dist/, ran a 22-spec selected Chromium regression set (193 tests), and uploaded ten diagnostic/screenshot artifact groups.
- Verify independently ran the Cloudflare-compatible Main build, then built the independent API Studio product and ran its browser acceptance (37 tests).
- playwright.config.ts launches npm run preview on port 5050, so the CI Main E2E suite requires the production-mode dist/ generated earlier in that same workflow. Simply skipping CI's build would invalidate the harness.

Measured exact-head sample from PR #383:

| Workflow | Step | Duration |
|---|---|---:|
| CI #46650889038 | Main build | 111 s |
| CI #46650889038 | 193-test Main Chromium E2E | 318 s |
| Verify #46650888995 | Main typecheck + build | 98 s |
| Verify #46650888995 | API Studio product build | 7 s |
| Verify #46650888995 | API Studio 37-test browser suite | 40 s |

These are step elapsed times, not queue delay, and represent one exact-head sample only.

## Implementation in PR #384

- CI retains ESLint, Relay/DO lint, Relay Worker no-deploy bundle check, unit tests and tsconfig.vitest typecheck. A manual workflow_dispatch retains a standalone Main build.
- Verify retains the Cloudflare-compatible Main build, then installs CJK fonts and Chromium, runs the same 22 Main E2E spec paths / selected 193-test Chromium suite, uploads all ten existing diagnostic/screenshot artifact groups, builds the independent API Studio site, runs its product E2E suite, validates output and uploads non-blocking build artifacts.
- Main E2E now runs immediately after Verify builds dist/, so the suite tests the production-mode artifact built in that same job. The Chromium binary is reused for the API Studio browser suite.
- Required job identities remain ci and build; both workflows retain the fail-closed docs-only classifier, exact-tree merge reuse and per-PR cancellation. Main validations are not cancelled. No test file, assertion, retry, worker setting, security boundary or release gate is removed.
- A deterministic static policy test locks the test path list, artifact names, step ordering, manual-only CI build and required check identities. Both PR/push classifier jobs execute it.

## Validation and acceptance

PR #384 must reach terminal-success exact-head CI/Verify and both relevant Page Preview checks. After merge, confirm exact Main checks and deployment. Compare exact CI/Verify step elapsed and queue delay against this baseline; do not claim faster overall delivery merely because CI becomes shorter. Verify may become the critical path. Retain all affected Production smoke/crawl workflows.

Main post-deploy smoke #46652354942 and Main crawl #46652354732 for PR #383 merge 00e52c5adc1ffe5884b2e5e2acce350257f1a0ad were still running at the latest recorded snapshot; they are separate from PR #384 and must not be attributed to it.

## Stale-run cancellation semantics correction — 2026-12-01

A source of hidden runner waste was identified on the first PR #384 validation attempt. The downstream CI/Verify job used `if: always() && (...)` so it would fail open when the docs-only classifier failed. That is correct for an ordinary classifier failure but unsafe after a PR run is cancelled: `always()` remains true after cancellation and may still start the expensive downstream job. An old Verify head whose classifier failed continued into the API Studio browser suite while the current Verify head remained pending.

Replaced the outer guard in both workflows with `!cancelled() && (...)`. This preserves all required behavior: failed/unknown classification still runs the full job; docs-only/exact-tree reuse still skips it safely; manual dispatch still runs full validation when the classifier job is skipped; cancelled stale PR workflows stop without starting new build/browser work.

Added a static policy test that asserts both conditions and prohibits restoring the old always() guard. This is a directly evidenced efficiency improvement, not a speculative concurrency setting change.