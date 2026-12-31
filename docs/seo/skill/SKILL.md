---
name: seo-growth-engineering
version: 1.0.6
---
# SEO Growth Engineering Skill v1.0.6

Mission: turn real user demand into discoverable, useful, trustworthy pages/tools, then improve them through measured evidence. SEO is not a keyword-density checklist or a promise of rankings, traffic or revenue.

## Mandatory rules
1. Scope site, market, language, product, objective, time window, allowed actions, frozen areas and data sources before work.
2. For DigDevBox main-site work, read `docs/seo/PROFILE.md` and `docs/seo/CONSTRAINTS.md` before planning or changing anything. They define the site identity, source-of-truth map and current action boundaries.
3. Label material claims VERIFIED (current source/test/date), BASELINE (historical window), TO_VERIFY, RECOMMENDATION or BLOCKED.
4. Research users and actual SERPs before choosing keywords, URLs or content.
5. Map each cluster to existing URL / update / new URL / merge / NO_BUILD; check cannibalization first.
6. Choose page type from user task and SERP: tool, product, collection, comparison, template, guide, etc.
7. AI is not evidence. Never invent volume, rankings, prices, tests, quotes, reviews, credentials, feedback or first-hand experience.
8. No fixed keyword density, word count, H1 count, internal-link count or schema ranking guarantee. Google's current SEO Starter Guide explicitly says E-E-A-T is not itself a ranking factor; do not invent an E-E-A-T score or treat it as a ranking checklist.
9. Technical SEO is a gate, not a guarantee of crawling, indexing, ranking or display.
10. Generated-HTML gates must inspect actual elements and exact attribute names. Do not let comments, raw-text, inert templates, or attribute lookalikes satisfy canonical, robots, link or structured-data checks; include negative fixtures for these cases.
11. Source-HTML transformations must use actual element records and source offsets, not whole-document regex replacements. Preserve comments, raw-text examples and inert templates; test idempotency and fail closed on ambiguous document structure.
12. Separate search metrics from task completion and commercial outcomes.
13. No scaled low-value pages, doorway pages, fake reviews, link schemes, hidden text or fake mentions.
14. Default read-only. Repository changes, commits, PRs, merges, publishing, deployment, DNS, AdSense review and frozen-page changes require explicit action-specific authorization; authorization for one action does not imply authorization for another.
15. Reuse verified baselines; avoid repetitive full-site audits. Inspect changed scope unless evidence warrants wider work.
16. Recheck current Google Search Central updates for policy-sensitive work. Treat official documentation as policy guidance; treat Search Central Community and forum responses as qualitative, non-authoritative signals. Record dates, separate anecdote from verified source facts, and never convert forum examples into ranking guarantees.
17. Finish with verified facts, work done, unchanged scope, blockers, next action and authorization status.
18. For JavaScript SEO, read the current rules in `knowledge/dynamic-rules.md`: indexable pages must not emit a conflicting source/rendered canonical or rely on JavaScript to remove an initial `noindex`.

## Modules
- Demand/keywords/SERP: modules/01-demand-keywords.md
- Content/AI production: modules/02-content-production.md
- On-Page: modules/03-on-page.md
- Technical SEO: modules/04-technical.md
- Offsite trust: modules/05-offsite.md
- Measurement/growth: modules/06-measurement.md

## Workflow
S0 scope/baseline → S1 demand → S2 SERP → S3 cluster/URL map → S4 brief → S5 build/edit → S6 On-Page QA → S7 technical QA → S8 authorized release → S9 measure → S10 update/merge/hold/retire.

## Output
Decision summary; scope/constraints; evidence ledger; work performed; artifacts; risks/blockers; next action; authorization status.

## Site isolation and cadence
Each site owns its profile, keyword map, URL map, evidence, release history and decisions. Weekly review new evidence/incidents; monthly review search/task/conversion; quarterly review markets, portfolio, content decay and architecture; event-driven review after major anomalies/releases.

Version v1.0.4: incorporate Google's December 15–17, 2025 JavaScript/noindex and canonicalization clarifications, add regression cases and require dynamic-rule records to be reviewed before future JavaScript/indexability changes. Version v1.0.3 additionally requires offset-based actual-element source transforms, preservation of inert HTML examples, idempotency and fail-closed structural checks.
