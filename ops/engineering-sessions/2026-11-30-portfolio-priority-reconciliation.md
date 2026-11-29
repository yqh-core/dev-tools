# Portfolio priority reconciliation — 2026-11-30

**Product main SHA:** `d5f8497a0f9e0c468ea26503d8d4d821c5bd9f84`  
**Control repo:** `yqh-core/digdevbox-design-system`  
**Priority source:** the 2026-11-26 owner handoff, current governance issues/charter, and live PR/Actions evidence checked on 2026-11-30. The handoff's API Studio-as-an-internal-tool paragraphs are superseded by the later owner decision in dev-tools #212/#214; API Studio is the tenth independent product.

## DigImg PR #41 — first Tier A product WIP, but blocked before any branch write

- PR #41 remains OPEN / DRAFT at head `4b68d21259fa60b4ccd2390afdecdcd0083acdf7`; the relevant comparison recorded on 2026-11-28/29 was 14 commits ahead / 3 behind current main `2cb0721d61451e9509dcba1a511e3f109da6cea8`.
- Exact-head PR CI [#45720486018](https://github.com/yqh-core/digimg/actions/runs/45720486018) ended with no executed steps: runner ID 0, empty runner name, no logs. This is runner/job initialization, not a product test failure/pass.
- Main CI [#45778357216](https://github.com/yqh-core/digimg/actions/runs/45778357216) executed 14 steps successfully on main SHA `2cb0721d61451e9509dcba1a511e3f109da6cea8`. This does not prove the persistent Runner security is fixed and does not validate PR #41.
- The exact PR-head Preview check [#139579130319](https://github.com/yqh-core/digimg/runs/139579130319) succeeded. Preview is not real-browser or Production acceptance.
- Focused exact-source evidence: 6/6 ZIP failure-safety contract tests, 7/7 browser resolver tests, and synthetic ZIP CRC/archive checks passed in isolated fixtures. Still outstanding: clean-checkout `npm ci`, full `npm test`, typecheck, privacy/consent, Vite build, `npm run verify`, actual browser download/extraction/content validation, mobile download and Network egress.

### Runner security prerequisite

The 2026-11-26 security audit attributes unresolved host facts to the owner's Windows deployment report: (A) runner is under the daily Administrator identity; (B) that profile has a broad GitHub CLI OAuth credential; (C) temporary OAuth/registration/device-code files were moved to recoverable Recycle Bin rather than permanently removed; (D) the proposed service conversion procedure needs correction.

Before any PR #41 rebase, push or dispatch, the owner must locally close A–D: stop the interactive runner safely; isolate it under a dedicated standard `ghrunner` identity; ensure personal browser/email/GitHub CLI/cloud credentials are inaccessible to that identity; revoke the daily profile's GitHub CLI OAuth token and permanently remove only the identified temporary credential files; reconfigure/remove the runner using fresh GitHub-generated instructions and service mode; preserve the 7897 proxy-readiness dependency; verify the GitHub runner is Idle and Windows service `StartName` is `ghrunner`. Never put credentials in chat, issues or code.

Only then may PR #41 be updated by a real full-worktree merge/rebase (never Contents API overwrites), conflicts reviewed, and full exact-head checks/browser tasks rerun. Keep the PR Draft until all acceptance gates pass.

## Governance and safety work remains separate

- `digdevbox-design-system#11` is READ-ONLY/preparation: D-11 A-stage approval remains pending. Do not use `sync-design-tokens.mjs --apply`, manually copy tokens, rewrite target mappings or overwrite local shell CSS.
- `digdevbox-design-system#12` is READ-ONLY diagnosis: zero-step failures are UNKNOWN per repository/run. Do not blanket-attribute them to Actions quota; no blind reruns, empty commits, runner-label changes or paid compute.
- `digdevbox-design-system#26` owns C18 / BASE-01 historical evidence recovery/reconstruction and independent adjudication. The historical consumer gate is pinned to `digttsreader@58a0023b0830c5525b1771cdef72831dbf436930`; original `%TEMP%` scripts are not in the reviewed GitHub tree, run artifacts or Library search result. Its detailed T4′/T5 plan is in #26.
- `digdevbox-design-system#25` separately owns audit-gate queue amplification. The 2026-11-30 queue snapshot was 218 queued runs; PR #24 had 10 old queued runs. Preserve four jobs, confirmed ledger, `unknownDisposition=block` and release dependency. Resolve/adjudicate C18 before landing scheduler changes.

## API Studio and product portfolio

- API Studio is **API Studio — by DigDevBox**, the tenth independent product at `https://apistudio.digdevbox.com`. PR #301 added a manual origin-migration guide and merged; exact-head CI/Verify/Preview passed. Independent Production publication of that guide remains UNKNOWN because no post-merge status/Cloudflare account evidence was returned.
- Keep main `coderkit` in local Relay mode until account use/spend/alerts, same-real-IP cross-path proof, separate bounded multi-IP test, deployed lease/expiry and cross-product quota/rollback decisions are complete.
- Main DigDevBox stays the discovery surface with quick API Debugger, API Studio CTA and full directory. Preserve the nine-site product identities and HOLD / MAINTAIN ONLY / FROZEN restrictions. GSC/AdSense remain monitor-only without new decision-driving evidence.

## Immediate next action

**Owner-side:** close and evidence Windows Runner security items A–D before PR #41 can be updated or any PR-controlled code is run on that persistent host. No code push/rebase/dispatch was performed in this checkpoint.

GitHub board updated in the companion documentation PR. No production, account, billing, token-sync or audit-threshold change was made.