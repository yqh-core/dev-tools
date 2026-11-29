# DigDevBox continuation checkpoint — 2026-11-30

**Repository:** `yqh-core/dev-tools`  
**Main SHA at start of this checkpoint:** `073c4861b9e5421f5c7e0c4362572f3bd28be976`  
**Governance repository:** `yqh-core/digdevbox-design-system`

## 1. Completed in the previous slice

- [dev-tools PR #298](https://github.com/yqh-core/dev-tools/pull/298) merged on 2026-11-29 at `073c4861b9e5421f5c7e0c4362572f3bd28be976`.
- Exact PR-head CI [#46280707624](https://github.com/yqh-core/dev-tools/actions/runs/46280707624) and Verify [#46280707617](https://github.com/yqh-core/dev-tools/actions/runs/46280707617) both completed SUCCESS.
- The Cloudflare Pages branch Preview reported success for the exact PR head. This was a documentation-only PR; no application code, production Pages configuration, DNS, Worker, Durable Object, WAF, secret, billing or CoderKit setting changed.
- The merge SHA returned no post-merge workflow runs from the commit-workflow lookup. Post-merge checks are therefore UNKNOWN, not inferred PASS. The exact PR-head checks remain valid evidence of the tested documentation change.
- Issues #214, #219 and #221 were updated with the merged documentation reference. All three remain OPEN for their separate post-launch, legal and Relay acceptance gates.

## 2. Governance audit-gate state

- `digdevbox-design-system#24` remains OPEN. Its current branch head is `d337bc56027531cce5ed9f9eb7571d49f48aacd8`; its branch had 10 queued audit-gate runs across five SHAs.
- The latest queue query on 2026-11-30 returned 222 queued `audit-gate` runs repository-wide, down from 230 in the 2026-11-29 snapshot. This is a count snapshot only; the scheduler has not been declared recovered.
- The workflow still listens to all branch pushes and all pull requests, has no concurrency deduplication, and schedules four substantive checks on the same self-hosted Windows/X64/`design-system-ci` runner labels.
- Main run #2630 completed with unit tests, clean fixture and self-check passing; `enforce-gate` failed with exit 1; `release` was skipped. The output identified one confirmed blocker and retained `unknownDisposition=block`.

## 3. C18 is a real prerequisite, not a queue symptom

The 2026-10-12 adjudication [A5-12 §C18](https://github.com/yqh-core/digdevbox-design-system/blob/main/A5-12-%E9%98%B6%E6%AE%B5B%E7%AC%AC%E4%BA%8C%E6%89%B9%E8%A3%81%E5%AE%9A%E8%8D%89%E6%A1%88-2026-10-12.md#L154-L164) confirms a narrowly scoped `BASE-01` defect: the historical T4′ and T5 negative-test executions lacked an independently asserted clean, unmodified pre-payload baseline in the same run. T1 is excluded; the report's summary-table line is not itself the violation; the ruling does not invalidate every T4′/T5 comparison.

The cited main-record scripts were located in a historical Windows `%TEMP%/dd-review-b2/` workspace and were not present in the reviewed `A5-11-证据包-2026-10-11/` directory listing. Do not assume the scripts can be recovered. [Governance issue #26](https://github.com/yqh-core/digdevbox-design-system/issues/26) now tracks safe recovery or explicitly labeled reconstruction, a pinned disposable sandbox, clean baseline exit 0 before each payload, a targeted expected exit 1, clean restoration exit 0, evidence hashes, and independent adjudication.

Do not alter the confirmed ledger, convert C18 to FALSE_POSITIVE, change UNKNOWN policy, or rewrite historical execution logs to make the gate green. The remediation record must also state how the existing ledger schema represents a genuinely remediated historical finding; no new status is to be invented without a separate schema/adjudication change.

## 4. Queue remediation is separate

[Governance issue #25](https://github.com/yqh-core/digdevbox-design-system/issues/25) tracks trigger deduplication, per-PR concurrency to supersede stale heads, preservation of main-branch history and runner-capacity review. Keep all four substantive jobs, their exact commands, fail-closed semantics, confirmed ledger, UNKNOWN blocking and release dependency intact.

Queue throughput and the C18 finding are different problems. Do not claim a scheduler improvement fixes enforcement, and do not use C18 as a reason to accept duplicate queue amplification indefinitely.

## 5. Product and portfolio priorities

### API Studio

- Keep **API Studio — by DigDevBox** at `https://apistudio.digdevbox.com`; no separate registrable domain is required.
- Independent Production is live; the shared Durable Object limiter is enabled only on the `apistudio` project.
- Keep main `coderkit` in local mode until actual account usage/spend/alert limits, same-source-IP cross-isolate proof, bounded second-network/multi-IP distribution and deployed lease/expiry checks are documented, along with cross-product quota semantics and rollback.
- Keep the distinction between same-IP cross-isolate continuity and second-network multi-IP distribution explicit. The Pages Function reads real `cf-connecting-ip`, HMACs it and selects a Durable Object by that identity. Do not spoof the production header or log raw IP/secret values.
- Next product-quality work should improve the full personal workflow (create/import → configure → send → inspect → assert → save → reuse), prioritizing task completion, error recovery, portability and truthful data/secret explanations over broad feature-count parity.

### DigDevBox Main and portfolio

- Main remains the discovery/acquisition surface. Keep the quick API Debugger path, a clear API Studio CTA and the full tool directory.
- Promote only a small number of genuinely mature/high-utility tools based on stable task completion, reliability, clear demos and useful user guidance; do not invent adoption or search-demand evidence.
- Follow the portfolio UX order and HOLD / MAINTAIN ONLY / FROZEN boundaries in [design-system issue #13](https://github.com/yqh-core/digdevbox-design-system/issues/13). Preserve each site's own art direction; do not apply a single template or palette across the portfolio.
- Do not resume repetitive low-sample GSC/AdSense reporting. Reopen those tracks only for concrete technical, policy or decision-driving signals.

## 6. Next execution order

1. **P0 — C18 evidence/re-adjudication (#26):** recover the original scripts if possible; otherwise reconstruct and label them; execute separately baselined T4′ and T5 runs; obtain independent adjudication; only then update the ledger or audit contract if explicitly justified.
2. **P0 — audit-gate throughput (#25):** prepare a dedicated workflow PR to remove duplicate PR push/pull_request runs, add per-PR stale-run cancellation and preserve main history. Do not weaken any gate. Re-check exact-head runs after C18 is resolved enough for a meaningful enforce result.
3. **P0 — Relay operational acceptance (#221):** owner-side Cloudflare usage/spend/alerts; same real source IP across distinct execution paths; separate bounded multi-IP test; deployed four-lease/20-second expiry; canary/rollback assessment.
4. **P1 — API Studio product workflow:** use reproducible task walkthroughs and exact browser acceptance to prioritize the smallest high-impact improvement.
5. **P1 — Main/portfolio:** continue the selected site-by-site first-screen/core-task work without duplicating existing WIP or expanding HOLD/FROZEN products.
6. **P2 — Naming legal review (#219):** manual official-register near-similar search and qualified counsel; no clearance claim.

## 7. Release/status discipline

Use SOURCE-VERIFIED, CI-VERIFIED, PREVIEW-VERIFIED, PRODUCTION-VERIFIED, UNKNOWN and DECISION-PENDING precisely. PR merge does not imply Production acceptance. Workflow `queued` or zero-step `failure` is not a test result. Do not close #214/#219/#221 or governance #24 based on this documentation checkpoint.

No production configuration, billing, account limits, credentials, WAF, DNS, legal filing, or audit policy was changed in this checkpoint.