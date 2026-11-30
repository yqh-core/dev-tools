# Update — 2026-11-30 after PR #326 merge

## Current refs
- Main repo HEAD `7c03653556d1d4c4a036256b9eb4ea90ad192709` (CI-only detector follow-up); last Product code / Production verified Main SHA `8ac81527a9de87f6de8d5e4c87ce3604445019c8`.
- Main PR #324 merged; 163 legacy HTML pages cleaned; Main CI/Verify, post-deploy smoke, homepage visual and nine-site technical crawl 9/9 passed.
- UX method PR #326 merged; Issue #325 remains the live program.
- API Studio detector PR #328 merged; Issue #327 closed; post-merge smoke #46357796782 SUCCESS and `production-smoke` skipped for the detector-only SHA, confirming docs/unrelated changes no longer wait on historical deployment checks.
- API Studio smoke path follow-up #329/#330: PR #330 MERGED at `7c03653`, Issue #329 CLOSED; `src/themes/api-studio.ts` included in the detector allowlist with a regression assertion. Exact-head CI/Verify passed. Merge-SHA detector run #46358590418 SUCCESS with `production-smoke` skipped, demonstrating the current-commit-only decision for this CI-only commit.
- Main homepage copy candidate #332; API Studio mobile Collection empty state #331.
- Control repo `digdevbox-design-system` PR #27 audit gate failed on historical A0/A4/A5/P0 documents; not among changed files; do not bypass.

## Screenshot review and next product slices
- Main homepage Production visual artifact #15348776384 reviewed in light/dark desktop 1440 and mobile 390. Hero is coherent; no horizontal overflow; mobile hero shows search, quick tasks, CTAs and local sample. H1 is correct but generic. #332 proposes a bilingual copy-only change; no layout overhaul.
- API Studio exact-host Production artifact #15346510670 reviewed at desktop, 390 and 320. Landing page's illustrative 4-step demo is already strong. Workspace first-use actions fit, but Collection helper text is clipped at mobile sidebar bottom. #331 records the fix.

## Automation and analytics
- Product Execution and Weekday UX QA prompts reference #325 and the method; IDs, enabled states, schedules and America/Chicago timezone unchanged. No manual runs.
- Product Execution latest run failed generically without deliverable. Weekday UX QA latest run old ETA #250 only. Weekly SEO Growth Review absent from live inventory.
- Low-sample GSC/GA4/AdSense monitor-only; technical crawl #46356523036 is release QA and passed 9/9, not organic-growth evidence.

---
# CURRENT CONTINUATION — 2026-11-30 (post-merge and workflow audit)

## Main legacy cleanup delivery

- PR #324 merged to Main as `8ac81527a9de87f6de8d5e4c87ce3604445019c8`.
- Scope expanded from five original files to all **163** source-matched legacy HTML pages after the archive-wide scanner discovered 158 more.
- Every expanded file's IE<9 conditional was checked for the matching HTTP html5shiv/respond.js block before removal. Page body, title/description, canonical/OG metadata, routes and `/legacy/*` `noindex, follow` were preserved.
- Feature-head CI #46355305087 SUCCESS, Verify #46355305072 SUCCESS, exact-head `coderkit` and `apistudio` Pages Preview checks SUCCESS.
- Merge-SHA Verify #46356217647 SUCCESS; merge-SHA Main CI #46356217656 was still in progress at build at this checkpoint. Production deployment and route-level verification must not be claimed until the exact merge SHA completes those gates.
- No CSP/CORS, Cloudflare account, DNS, Relay, secret, billing or WAF setting was changed.

## Portfolio UX method and content audit

Program issue: #325. Durable documents:
- `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md`
- `strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md`

Current Main homepage audit: task-first headline, 121-tool search, quick JSON/JWT/Regex demos, API Studio and Browse All CTAs, five featured groups, full category catalogue, blog entry points, cross-site links and privacy/data-flow disclosures are present. Preserve this structure; the next visual review should use 390×844 and 1440×900 and identify a concrete friction rather than reopen the broad redesign.

Four tool-page text review:
- Percentage Calculator: preserve seven modes, exact formula/percentage-point terminology and examples; simplify repeated introductory copy.
- ETA Calculator: preserve manual observed pace, working-hours/buffer and no-telemetry limits; put advanced scheduling caveats in a details section.
- JSON Workspace: preserve JSONPath subset and data/privacy boundaries; progressively disclose advanced pipeline details.
- HTTP Status Checker: preserve distinction between upstream status and lookup success, retry behavior and response limitations.
Common opportunity: show task outcome and 3–5 first-use steps near the tool; move advanced formula/protocol/syntax limits, rare edge cases and extended FAQ into labelled Details / Limits / FAQ without deleting important caveats.

API Studio source review:
- Production-verified source baseline `951790f` has task-led headline, no-install/no-account proposition, a visible sample workbench and four-step Request → Response → Assertions → Collection Run walkthrough.
- Sample UI is explicitly labelled illustrative/not executed and uses reserved .test sample data. Do not rebuild the already-delivered walkthrough.
- Next review should inspect the actual Production workspace, request/response scanability, collection sidebar/context actions, settings and guides. The public page reader did not expose the independent host in this text review; manual workspace acceptance remains UNKNOWN here.
- Latest explicit custom-host smoke #46350825292 passed 4/4 on the earlier verified SHA.

## Automation prompt updates

The two existing prompts were updated successfully:
- Product Execution `6b07931a698c8191a5a948c912d627ba`
- Weekday Product UX QA `6b07931b2678819186ee54e818945c69`

Both remain enabled, same title, IDs, recurrence and America/Chicago timezone. Their prompts now link to issue #325 and the UX/content method, covering homepage, tool layout, settings/consent, professional copy/tutorials, blog quality and brand distinction. No manual runs or schedule changes.

Run history is unchanged:
- Product Execution latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c`: generic failure, no deliverable.
- Weekday UX QA latest run `e7fcdae2-5814-8329-9901-01c6c9be6b2f`: older focused Main ETA #250 QA, not full portfolio/API Studio.
- Weekly SEO Growth Review absent from live inventory; existence unknown; not recreated.

## API Studio production-smoke workflow bug

- Run #46353772868 failed before Playwright. The detector walked from docs-only Main commit `39e6954` to prior API Studio SHA `951790f`, then spent 15 minutes waiting for a fresh Pages check on that historical SHA.
- The same product SHA had already passed custom-host smoke #46350825292 (4/4), so this run did not establish an application regression.
- Open Issue #327 / PR #328 replace ancestor search with exact-current-commit changed-file detection, with tests for docs-only skip, product-change trigger, failed Verify and manual dispatch. Exact-head checks are pending.

## Next order

1. Finish merge-SHA Main CI and verify Production deployment / legacy route noindex.
2. Merge refreshed documentation/handoff PR #326 after exact-head checks.
3. Merge workflow detector fix #328 after exact-head tests.
4. Start one bounded Main homepage/featured-tool UX slice from #325.
5. Review one real API Studio workspace task independently.


# 2026-11-30 — Portfolio UX method and automation reconciliation

## Purpose

Consolidate the owner direction for product quality, visual design, tool layout, tutorials, blog content and low-sample analytics into a reusable method for the ten DigDevBox product/site experiences.

## GitHub state inspected

- Main repository: `yqh-core/dev-tools`.
- Main production-verified baseline before current PR #324: `951790f0b12089bd65b10f2ff0f286177aed45f8`.
- Current Main hardening PR: [#324](https://github.com/yqh-core/dev-tools/pull/324), branch `fix/legacy-http-polyfill-cleanup`.
- Portfolio UX program issue: [#325](https://github.com/yqh-core/dev-tools/issues/325).
- Main source review: `src/pages/Home.page.vue`, `src/pages/ApiStudio.page.vue`, `src/api-studio-product/LandingPage.vue`, API Studio competitor review and support matrix.

## Main legacy cleanup findings and action

The initial PR #324 scope named five legacy pages with HTTP-only IE compatibility scripts. Its new archive-wide regression test then found **158 additional legacy HTML files** containing the same `http://apps.bdimg.com` script dependency.

The 158 source-matched files were checked before editing: each had one IE<9 conditional block containing both html5shiv and respond.js from apps.bdimg.com. The exact conditional block was removed, with all page body content, canonical/Open Graph metadata, routes and the archive-wide `X-Robots-Tag: noindex, follow` policy preserved.

- Expanded commit: `894bd1005165b31a960e495febdf96d8caaea959`.
- Total affected pages: **163** (the five original pages plus the 158 additional pages).
- Archive-wide regression test remains enabled; it was not narrowed to make CI pass.
- No CSP/CORS, Cloudflare, DNS, Relay, secret, billing, or production setting was changed.
- The earlier exact-head CI [#46353310490](https://github.com/yqh-core/dev-tools/actions/runs/46353310490) exposed the 158-page inventory: 130 test files / 1,497 tests passed; only the new archive scan failed. Verify [#46353310528](https://github.com/yqh-core/dev-tools/actions/runs/46353310528) passed on that earlier head.
- The expanded commit's CI and Verify were running at this checkpoint. Do not claim the new head passed until both are terminal-success.

## Competitor research captured

### GitHub Primer

Reviewed the Primer design system, accessibility guidance and typography guidance:
- Semantic type hierarchy; left-aligned and readable line length.
- Visible labels rather than placeholder-only labels.
- Keyboard operation, visible focus and accessible hover/focus content.
- Responsive reflow, including narrow viewports and zoom.
- Color should not be the sole information channel.

Sources:
- https://primer.github.io/design/
- https://github.com/primer/design/blob/main/content/guides/accessibility/guidelines.mdx
- https://primer.github.io/design/foundations/typography/

### JetBrains IDEs

Reviewed current IntelliJ UI, new UI, tool window and appearance documentation:
- Side-docked tool windows can be shown/hidden, moved and resized.
- Context menus and keyboard shortcuts expose related actions.
- Settings and appearance are grouped; themes and editor schemes are distinct.
- Tool-window backgrounds help separate navigation/context panes from the active editor/work surface.

Sources:
- https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html
- https://www.jetbrains.com/help/idea/new-ui.html
- https://www.jetbrains.com/help/idea/settings-appearance.html

### Abacus.AI Bot

Reviewed https://bot.abacus.ai/ :
- task and category entry points;
- concrete starter prompts;
- visible execution/progress sequence;
- result preview and explicit next action.

Translate this as clear example-first storytelling; do not copy brand artwork, typography or exact colors.

### API Studio references

- Hoppscotch v2026.11.0 (2026-11-23): personal workspace remains free; shared workspaces are in Business/Enterprise; users can export and migrate data.
  https://hoppscotch.com/releases/release-notes-v2026-11-0
- Bruno v4.4.0 (2026-11-24): value-preserving OpenAPI sync, sensitive-field marking, context actions and clearer sidebar/workspace states.
  https://www.usebruno.com/changelog
- Apidog and Postman remain breadth references, not proof that we need every protocol or team feature now.

## Ten-product working method

Created:
- [Reusable UX/content method](../../strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md)
- [Ten-product improvement matrix](../../strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md)
- [Program issue #325](https://github.com/yqh-core/dev-tools/issues/325)

The method covers homepages, tool layouts, settings/consent, technical copy, tutorials, Forge Notes editorial content, accessibility, responsive QA, competitor translation, release evidence and measurement discipline.

## Main homepage and product scope decision retained

- Preserve Main's five task groups: API, JSON, JWT, Conversion and Network.
- API Studio remains the API flagship; API Debugger remains a quick one-request route.
- Preserve search, category navigation and the complete `/tools` directory.
- The JSON/JWT/Regex home demos remain local sample transformations; the JWT example explicitly says signature not verified.
- The broad Main homepage redesign is closed; next work must respond to a concrete visual, discovery or task-completion finding.
- API Studio remains an independent tenth product at `https://apistudio.digdevbox.com`; preserve its marketing/workbench distinction and accurate security boundaries.
- Preserve the existing portfolio boundaries: DigImg Tier A but gated by Windows Runner security A–D; StreamPlay/IP Locator selective; Forge Notes support; ImageForge/Draw and DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.

## Automation inventory — read-only

Live inventory contained exactly two enabled recurring automations:

| Automation | ID | Enabled / cadence | Latest recorded run | Recorded result |
|---|---|---|---|---|
| API Studio Product Execution | `6b07931a698c8191a5a948c912d627ba` | Enabled · daily-flexible · America/Chicago | `87c53430-1df0-8330-9bf2-bc2b93c7624c` | Failed generically: “There was a problem with your scheduled task.” No deliverable; delivery unknown. |
| Weekday Product UX QA | `6b07931b2678819186ee54e818945c69` | Enabled · Mon–Fri flexible · America/Chicago | `e7fcdae2-5814-8329-9901-01c6c9be6b2f` | Completed focused Main ETA Calculator #250 QA on an older head; not a full-portfolio audit and did not cover current API Studio state. |

Historical scope:
- Earlier UX run `3831f5e8-8a18-8323-8697-d84c8e89ed33` tested API Studio PR #215 on Preview (1,363 unit tests / 132 Chromium E2E); its masking-vs-encryption observation is already reflected in current privacy guidance.
- Latest Product Execution failure did not produce a task result; do not infer successful engineering work from the schedule or last-run timestamp.
- **Weekly SEO Growth Review is absent from the live automation inventory.** Existence/enabled state is unknown. Do not recreate it.
- Existing IDs, enabled states, schedules and America/Chicago timezone were preserved. No manual run or schedule mutation was performed in this session.

## Analytics policy

Low-sample GSC, GA4 and AdSense data is **monitor-only**. Do not spend recurring execution time generating reports from too few observations. Revisit only when:
- a meaningful accumulation window has elapsed;
- a material indexing, serving, policy or revenue incident occurs; or
- a specific product decision depends on a measurable signal.

Keep technical SEO crawl and post-deploy smoke as release QA. They do not prove organic traffic growth, commercial validation or ad revenue.

## Next actions

1. Finish PR #324 with the expanded archive-wide scan, exact-head CI and Verify; confirm affected routes/noindex after merge.
2. Use Issue #325 and the new design/content method to conduct an evidence-backed Main homepage and featured-tool review, then select one bounded implementation.
3. Continue API Studio design/copy/workbench review as its separate product track after the Main WIP clears.
4. Revisit DigImg implementation only after the owner-side Windows Runner gate is explicitly resolved.

**Evidence boundary:** Preview success, CI screenshots, Production route checks and user validation are different stages. Record each one separately.
