# WSL and runner inventory clarification — 2026-12-30

## Scope
Read-only inspection of the 18 currently accessible `yqh-core` repositories and their README / relevant runner documentation. No local machine access or command execution.

## Findings
1. No separately named repository for the user's newly built WSL environment was identified among the 18 accessible repositories. The owner-local environment is understood from prior handoff as WSL2 Ubuntu 24.04 and is documented for DigDevBox Main in `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. This connector cannot execute the user's local shell.
2. `yqh-core/digdevbox-design-system/ops/runner-fleet/README.md` describes a 7-instance **Windows** self-hosted runner fleet, with repository-specific labels and directories. It is not a WSL fleet. It also documents meaningful security constraints: current instances were running under the daily Administrator account at the time of the manual, fork PRs should not execute on persistent self-hosted runners, and runner credentials must remain isolated.
3. `yqh-core/digimg` documents a repository-scoped `digimg-wsl2` Linux runner. DigImg Issue #155 confirms a no-hosted-compute policy and strict runner labels; this runner is not authorized for `yqh-core/dev-tools` and must not be reused for Main.
4. `yqh-core/netparse-ops-lab` README describes GitHub-native remote workflow and explicitly says it does not require WSL for that workflow; it is a separate product repository, not evidence of the user's Main WSL environment.
5. The Main WSL2 runbook remains the correct reproducible local path. Local WSL can perform exact-SHA build/test/browser/SEO validation when the owner runs it, but those results are local evidence, not GitHub Actions checks, hosted-runner quota bypass, or Production acceptance.

## Execution boundary
- Do not route DigDevBox Main CI to DigImg's `digimg-wsl2` runner or to the Windows runner fleet.
- Do not register a new runner, change workflow `runs-on`, share tokens, or assume that this chat can access the owner's local filesystem.
- When owner-local WSL output is provided or a Main-specific runner is separately established and approved, record exact commit SHA, commands, exit codes, environment versions and retained logs. Keep local validation separate from GitHub checks.

## Next action
Continue Main SEO work through the existing PR/issue gates. Use owner-local WSL only for safe local exact-SHA validation; do not spend hosted Actions quota to duplicate work that can be run locally, and do not attempt a hosted rerun while the documented billing block applies.
