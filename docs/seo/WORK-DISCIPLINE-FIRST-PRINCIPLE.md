# First Principle: GitHub-First, Autonomous, No-Human-Work Execution

**Effective date:** 2026-12-30  
**Scope:** DigDevBox SEO and commercialization work; Main-site-first sequencing remains in force.  
**Priority:** First operating principle. This policy takes precedence over efficiency optimizations, task expansion and conversational reporting.

## 1. GitHub is the durable source of truth

All durable work products must be synchronized to GitHub, not left only in chat or ephemeral tool context. This includes:
- Operating principles, methods, checklists and reusable skills.
- Research notes, mature-practice benchmarks, competitor observations and source links.
- Decisions, assumptions, rejected options and reasons.
- Work plans, issues, batch plans, implementation briefs and acceptance criteria.
- Source changes, tests, validation evidence, exact commit / PR / workflow references.
- Risks, blockers, unresolved questions, skipped work and handoff checkpoints.

Update the existing authoritative files and Issues rather than creating competing plans or duplicate backlogs. Every substantial work session must leave a dated, concise checkpoint that records exact repository/branch/SHA, completed work, evidence, current blockers, next executable action and explicit non-actions. Keep Main application SHA, documentation SHA, Preview and Production deployment identities distinct.

A new conversation must be able to resume from GitHub alone: start from the repository's authoritative index and latest checkpoint, reconcile live Main / PR / Issue / workflow state, then continue without asking the user to repeat known context.

## 2. Research, synthesize, then record

Actively investigate mature and current practices relevant to the task:
- Prefer primary sources (Google Search Central, platform/vendor documentation, standards and official product docs).
- Use credible practitioner / community discussions as contextual evidence, clearly label anecdote versus verified rule.
- Study direct competitors' real workflows, user pain points, usability, edge cases, trust signals and differentiated value; do not invent customer feedback or claim unperformed hands-on tests.
- Convert research into a decision: adopt, adapt, reject, defer or not applicable, with rationale and source/date.
- Re-check time-sensitive guidance before recording it. Never infer policy changes from snippets or stale notes.

Store findings in the existing GitHub knowledge base and link them from the relevant plan/checkpoint. Avoid research that has no plausible implementation or decision value.

## 3. Autonomous execution; no human-work queue

The user explicitly authorizes autonomous execution within available repository and connected-tool permissions. Do not turn routine work into requests for the user to perform.

**If a task requires human action, human approval, manual login, owner-only credentials, inaccessible local-machine access, physical verification, account-owner evidence or any other user time, skip that task.** Mark it `SKIPPED_NO_HUMAN_WORK` or `BLOCKED_OWNER_ONLY_SKIPPED`, record exactly what cannot be verified or executed and why, and continue with the next independent machine-executable task. Do not assign the user a checklist, ask them to gather screenshots, request manual console operations or leave the main workflow waiting on them.

This is a skip-and-continue rule, not permission to fabricate evidence or bypass a required gate. Where owner-only evidence is a release, privacy, security, legal or platform requirement, keep the affected release / feature / outreach blocked and proceed with safe independent work. Do not weaken acceptance criteria to manufacture closure.

## 4. Permission, safety and evidence boundaries remain mandatory

Autonomy does not override security, privacy, law, platform rules, repository protections or explicit project freezes.
- Never invent access, local WSL execution, test results, user research, partner approvals or production evidence.
- Never commit secrets, tokens, personal data, credentials, private payloads or sensitive account evidence.
- Do not use tool inputs, credentials, files, API payloads, browser storage or saved workspaces as commercial leads.
- Do not change protected public privacy copy, consent, analytics, DNS, Cloudflare, Production, billing, Ads/AdSense or other owner-sensitive settings without the required authorization and evidence.
- Preserve the user's instruction not to inspect traffic / GSC / GA4 / rankings / impressions / clicks / revenue for current SEO decisions.
- Respect frozen SEO architecture, S1–S12 / S1′, Main-site-first scope and existing release gates.
- If the safe path is unclear, choose the least invasive reversible action, document the decision and continue elsewhere.

## 5. Work-session operating loop

For each continuation:
1. Read this policy, SEO README, authoritative Main-site BATCH-PLAN / MASTER-PLAN, latest checkpoint, and linked active Issues / PRs.
2. Reconcile live GitHub state; do not rely solely on prior chat summaries.
3. Identify the highest-value task that is executable without human involvement and does not violate a gate.
4. Research the relevant official guidance and competitor/product evidence.
5. Implement a bounded, coherent change with tests where feasible; prefer local/offline validation when available and do not waste blocked hosted CI quotas.
6. Record exact evidence and limitations; keep docs, issues and plans synchronized in the same work batch.
7. If a human-only dependency appears, skip it explicitly and move to another independent task.
8. Leave a handoff checkpoint so the next conversation can continue immediately.

## 6. Reporting discipline

GitHub is the working record. Chat is for concise conclusions, material risks and decisions only; avoid frequent progress narration. Never claim that work continues in the background after a response. At each stopping point, leave the next action in GitHub.

## 7. Status vocabulary

- `AUTONOMOUS_READY`: executable with available tools and permissions.
- `IN_PROGRESS`: active machine-executable work.
- `SKIPPED_NO_HUMAN_WORK`: intentionally skipped because it requires user time / manual action.
- `BLOCKED_OWNER_ONLY_SKIPPED`: owner-only evidence or authority is required; affected gate stays closed.
- `VERIFIED`: supported by exact current source/test/platform evidence with scope and date.
- `NOT_VERIFIED`: not proven; do not imply completion.
- `DEFERRED_BY_SEQUENCE`: safe work intentionally sequenced after a higher-priority Main-site gate.

**Non-negotiable summary:** GitHub-first durable records; mature research converted into documented decisions; autonomous machine-executable work; all human-dependent tasks skipped rather than delegated; no fabricated evidence and no bypass of safety or release gates.
