# DigDevBox engineering execution efficiency method

**Version:** 1.4 · **Effective:** 2026-12-01

The objective is completed product outcomes, not commit count, workflow count or visible activity. Preserve meaningful quality gates while removing redundant starts, stale runs, repeated polling and fragmented work.

## 1. Evidence from the 2026-12-01 audit

| Workflow / event | Runs in latest 100 | Success | Failure | Average elapsed |
|---|---:|---:|---:|---:|
| SEO production crawl / workflow_run | 32 | 31 | 0 | ~1.1 min |
| CI / pull_request | 28 | 21 | 7 | ~8.5 min |
| Verify / pull_request | 28 | 22 | 6 | ~3.9 min |
| CI / push (Main) | 3 | 3 | 0 | ~9.8 min |
| Verify / push (Main) | 3 | 3 | 0 | ~4.3 min |

Elapsed is run_started_at to updated_at, not queue time. This bounded sample is not a monthly billing total.

Findings:
- SEO crawl subscribed to every completed Verify event, then rejected non-Main sources only after a runner started. Run #46578446817 did classification and skipped deployment wait, crawl and final gate.
- The sample contained 32 crawl starts with repeated SHA clusters; many were classifier-only.
- CI and Verify had no PR concurrency policy, so obsolete checks could continue after newer commits arrived.
- Markdown-only PR #375 still ran full CI (~7m44s) and Verify (~4m26s).
- Issue #345 recorded a missing 10-second polling wait that burned 90 attempts in about 37 seconds despite a 15-minute timeout.

## 2. Deliver coherent batches

1. Define one complete vertical outcome: user problem, product surface, non-goals, acceptance criteria and security/privacy boundaries.
2. Read current source, issue, execution board, handoff and last evidence once; reuse them instead of repeatedly rediscovering.
3. Implement related code, tests and docs together. Do not create a PR / CI cycle for each tiny edit.
4. Run local fast feedback while editing. Push one internally consistent final PR head.
5. Keep one product-code WIP at a time. Avoid parallel branches for the same product or workflow.
6. After the final head is pushed, let CI, Verify and relevant Preview checks finish. Do not push speculative changes while they run.
7. If a real defect appears, gather related fixes and push one corrected head. After merge, validate exact Main SHA and only affected production surfaces.

A PR is a review boundary, not a reason to fragment implementation.

## 3. Validation layers

| Layer | Purpose | Default cadence |
|---|---|---|
| Local | lint, focused unit tests, typecheck, build, targeted Playwright | Iterative during editing |
| PR CI | code quality, tests, build and selected regression E2E | Once per final PR head |
| PR Verify / Preview | deploy-compatible builds and product browser acceptance | Once per final PR head |
| Main CI / Verify | exact merge-SHA checks | After merge |
| Production smoke | exact host, deployed SHA and relevant user journey | Only affected product(s) |
| Portfolio crawl | cross-site technical regression | Existing schedule or material site release |

Keep CI and Verify as separate required check contexts with explicit ownership. Main build + built-dist browser regression belong together in Verify; CI owns fast code-quality/Relay/unit/typecheck feedback. Do not duplicate the same Main build and browser suite across both workflows.

## 4. Trigger and concurrency policy

- Production crawl / smoke must only follow successful Main Verify events, plus explicit manual or scheduled runs.
- Product smoke runs only when that product's deployable files changed. Broad crawl does not replace the real product journey.
- Use a concurrency group per workflow and PR number. A newer PR head cancels stale PR work; Main checks are never cancelled.
- Do not use top-level paths-ignore or branch filters to suppress required checks; skipped workflows can leave required checks Pending.
- Docs-only work uses a conservative, fail-closed classifier and skips expensive jobs at job level while retaining existing required job names.
- The allowlist is only root AGENTS.md, START_HERE.md, DEVELOPER_HANDOFF.md, strategy Markdown and ops/engineering-sessions Markdown. Mixed, renamed, unknown, product-guide, docs/security, source, assets, scripts, tests, workflow, package and lockfile changes run full validation.
- If the classifier cannot fetch the full changed-file list, it emits docs_only=false and the full pipeline runs.

## 5. Waiting and retry discipline

- Treat workflow completions as events. Inspect status at meaningful milestones; do not continuously poll while coding.
- Deployment polling must target the exact named check and exact SHA, use bounded retries and the tested 10-second backoff, then confirm the live build marker.
- Never replace a slow deployment with rapid retries. A timeout must represent real elapsed time.
- Retry only failed jobs where possible. Do not rerun successful matrix jobs without evidence.
- Record run IDs, head / merge / deployed SHAs, conclusions, artifacts and unknowns.

## 6. Staged optimization

**Stage A — trigger hygiene:** Main-only production crawl, per-PR cancellation.

**Stage B — docs-only fast path:** conservative classifier, unit tests, job-level skip, required check names retained. Verify the next docs-only PR reports required contexts green / not Pending.

**Stage C — step profiling:** collect p50/p95 duration, cache hit rates and duplicate package/browser install/build work before sharing artifacts or combining jobs.

**Stage D — regression selection:** only adopt changed-area E2E selection after evidence and classifier tests prove it safe. Keep a full regression suite for release-critical work.

## 7. References

- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- workflow_run branch filters: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run
- Skipped workflow / required-check behavior: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/skip-workflow-runs
- actionlint: https://github.com/rhysd/actionlint
- nektos/act: https://github.com/nektos/act

Local emulation is not proof of GitHub-hosted execution, Cloudflare deployment or Production acceptance. No quality gate is removed by this method.

## 8. Second-pass controls merged in PR #379

Main commit: `7f776b2bf52a0bb66af52df62414d21d106129b2`.

- **Exact-tree merge reuse:** on a Main push, reuse PR-head CI / Verify only when one merged Main PR is proven, the merge commit tree exactly equals the tested PR-head tree, and the latest exact-head required jobs `ci` and `build` both completed successfully. Direct pushes, missing / ambiguous PR associations, API errors, absent or failed checks, cancelled runs, stale attempts and tree mismatch fail open to full Main validation. The required job identities remain present.
- **Production crawl scope:** a Main product change crawls Main only; crawler workflow or quality-gate code changes run the complete nine-site portfolio; classifier / detector / test-only changes do not start the live crawl. Scheduled and manually requested portfolio audits retain all nine sites.
- **API Studio smoke:** API Studio test-only changes still run the custom-host Production smoke against the currently served product, but no longer wait for a new Pages deployment. Deployable product source or assets still require the exact Pages check.
- Main and API Studio deployment / production gates are not removed. This is trigger and duplicate-work reduction, not permission to skip a failed check.

## 9. Acceptance and measurement discipline after PR #379

- PR #379 exact-head CI, Verify, CoderKit Preview and API Studio Preview passed before merge. The exact Main merge SHA is recorded above.
- Do not claim a measured speedup from configuration alone. The next post-merge events must demonstrate that a proven same-tree merge skips redundant heavy Main jobs, while deployable Main changes still reach Production smoke and a Main-only crawl.
- A scheduled/manual nine-site audit must still emit all nine site reports. A crawler/gate change must still exercise the full matrix.
- For a month, compare run starts by source SHA, heavy-job skip/reuse counts, crawler site count, p50/p95 job duration, queue delay, cache hits and billed minutes. Record execution elapsed and actual queue delay separately.
- Prefer one final PR head containing implementation, tests, product guide and method updates. If a correction is required, batch related fixes and rerun only the latest head. Do not create a commit merely to watch or query Actions.


## 10. Exact-tree reuse verified on a Main merge — PR #382 (2026-12-01)

- API Studio Runner PR #382 merged at \`291b1f7864ab03857d9d645c0603b2b691a22dc6\` after its exact-head CI #46624117639, Verify #46624117650 and both Pages Preview checks succeeded.
- Main push CI #46628228837 and Verify #46628228802 both passed their docs-diff classifier and proved the merge tree was identical to the already-tested PR tree. The expensive Main \`ci\` / \`build\` jobs were skipped at job level, while the API Studio Production smoke, Main post-deploy smoke and Main crawl workflows were still triggered.
- Main post-deploy smoke #46628269660 and the API Studio Production smoke #46628269753 both completed successfully. The Main crawl #46628269655 also passed its deployment wait, Main crawl and quality-gate jobs.
- This is a direct observed Stage-B / exact-tree reuse success. It removes duplicate Main test/build work after a product PR without suppressing the merge-SHA release checks.
- A skipped Main job is not a skipped product Production smoke, and a crawl trigger is not evidence of completion until its own terminal result is confirmed.

## 11. Validation ownership consolidation — PR #384 (2026-12-01)

### Measured exact-head baseline before consolidation

| Workflow | Step | Elapsed |
|---|---|---:|
| CI #46650889038 | Main build | 111 s |
| CI #46650889038 | Selected 193-test Main Chromium E2E | 318 s |
| Verify #46650888995 | Main typecheck + build | 98 s |
| Verify #46650888995 | Independent API Studio build | 7 s |
| Verify #46650888995 | API Studio 37-test browser acceptance | 40 s |

### New ownership contract

- **CI:** ESLint; Relay/DO lint; Relay Worker no-deploy bundle; unit tests; `tsconfig.vitest` typecheck. A manual `workflow_dispatch` can still run a standalone Main build. PR and Main CI no longer duplicate the production build, Main Playwright suite or its screenshot uploads.
- **Verify:** Cloudflare-compatible Main typecheck/build; Noto CJK fonts; one Chromium install; the exact existing 22 Main E2E spec paths / 193-test selected Chromium suite; all original Main screenshot/trace artifact groups; independent API Studio build and product E2E; output validation and non-blocking artifact uploads.
- The Main browser suite runs immediately after Verify builds `dist/`, so it exercises the same production-mode artifact. The installed Chromium binary is reused for the independent API Studio suite.
- Required job identities remain `ci` and `build`; both workflows retain the fail-closed docs-only classifier, exact-tree merge reuse and per-PR cancellation. Main validations are never cancelled. No test file, assertion, retry, worker setting, security boundary or release gate is removed.
- A deterministic static policy test locks the E2E file list, moved artifact names, step ordering, manual-only CI build and required context identities. It runs in both PR/push classifier jobs.

### Measurement rule

The intended improvement is to remove duplicate Main compilation and make one runner own the Main build→regression sequence, not to claim that the end-to-end PR wait has already fallen. Measure exact CI/Verify job and step elapsed after this PR reaches terminal success; compare with the baseline and record queue wait separately. If Verify becomes the critical path, optimize only from step profiles. A manual CI-only run validates quality checks and may run the standalone Main build; a manual Verify run remains the full release-compatible build/browser gate.