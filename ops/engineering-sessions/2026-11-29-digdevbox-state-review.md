# DigDevBox portfolio state review — 2026-11-29

This is a repository/issue review, not a new production test. The baseline is `yqh-core/dev-tools` main SHA `82fc98d31a968b5071056bc74377941d2503e9de`, the current mainline workflow runs, open issue records and the supplied API Studio evidence package.

## What is working in the execution model

- Recent API Studio implementation PRs #275, #277, #280/#283, #282, #285, #288, #292, #294, #295, #296 and #297 are merged.
- Main CI and Verify are distinct: CI checks source quality/tests; Verify builds both the main site and independent API Studio output and runs the dedicated API Studio browser acceptance.
- Production SEO smoke/crawl workflows are separate from code CI. They should not be described as tests of every other Cloudflare Pages project.
- The production screenshots and issue comments materially improve the evidence trail when converted into durable, consistent repo documentation.

## What needs correction

1. The current product README and `docs/security/API_RELAY_SHARED_RATE_LIMITER.md` still say the independent Pages project/shared limiter are pending, even though the latest #214/#221 comments report successful account-side deployment and activation on the API Studio project. This PR updates both to the measured 2026-11-29 state.
2. The README links an operator runbook under `ops/runbooks/` which is not present in the reviewed main tree. A dead operational link must not be treated as an available procedure.
3. The #214 production comment is an earlier checkpoint: it records local limiter mode and misspells the setting as `API_RELAY_LIMIT_MODE`. Later #221 evidence records shared mode on `apistudio` and the correct setting `API_RELAY_RATE_LIMIT_MODE`.
4. The old parent strategy issue #212 contains contradictory historical text below its current owner-confirmed decision. Always follow its latest top-level decision: existing DigDevBox subdomain is accepted; do not revive a separate registrable domain requirement.
5. The old workspace issue #213 also contains historical text describing a separate registrable domain. Its old wording is superseded by the owner-confirmed #212/#214 decision.
6. The proposed audit-gate note cannot be reconciled with current main: the seven active workflow files do not include `audit-gate.yml`, code search finds no `audit-gate` reference, and the latest main CI/Verify/SEO runs are completed successfully. This is not a reason to lower any audit threshold; the exact source repository, branch, workflow ID and queued run IDs are needed before importing the claim.
7. Current GitHub PR listing shows no open PR. The actual `yqh-core/dev-tools` PR #24 is an unrelated SEO/CSP change merged on 2026-11-19. Do not conflate it with an unidentified audit-gate PR in another branch/repository.

## Evidence-led portfolio priorities

### A. Close the Relay gate properly

Complete the account spend/alert/quota read, second-network isolate proof, bounded multi-IP run and individual lease assertions before considering a main CoderKit shared-mode cutover. Avoid high-volume tests before the account cost ceiling and alerts are known.

### B. Resume main-site quality and acquisition

The open issues are not interchangeable:
- #259 and #195 are related but distinct CSP/CORS/accessibility/legacy-resource hardening tracks. Coordinate them before editing global headers.
- #64 is the broader keyword and organic-acquisition program. Its 2026-11-25 snapshot reported 37 candidate-only route records and low traffic; refresh GSC before expanding.
- #197 is a focused Percentage Calculator conversion/CTR task; the recorded 224 impressions/zero clicks is a historical 90-day diagnostic, not proof of current performance.
- #58/#59 are historical 2026-11-21 GSC coverage snapshots. The issue record says 124 URL-level records were not available; obtain current samples before page disposition changes.
- #196 requires current owner-side AdSense Sites/Policy Center evidence. Empty report rows do not prove approval or revenue state.
- #57's historical PR #1 is closed/unmerged and far behind main; do not merge it as-is.

### C. Use API Studio with real tasks, not feature-count metrics

The merged product work already covers a meaningful local-first request lifecycle. Next, get evidence from real task completion: can a developer create/import a request, configure auth/environment safely, send it, understand the response/error, assert it, save it and reuse it? Record observed friction and reproducible defects. Do not invent adoption/retention metrics or expose secrets for analytics.

## What this review does not authorize

No Cloudflare production configuration, DNS, WAF, Workers binding/secret, spending/billing change, redirect cutover, brand filing or rebrand was made by this review. Any main-site shared-mode activation remains a separate release decision after the specified evidence gates.
