## 2027-01-01 live continuation — API Studio collection-scope work remains blocked on executable checkout

- Live Main: `a948e7d8f5028765703edba8f74ad002c45a26ad` (branch ref verified 2027-01-01 11:20Z). This is a documentation HEAD, not a verified API Studio deployment SHA.
- Exact Main push CI #53131030159 and Verify #53131030198 have overall SUCCESS, but their product jobs were skipped after docs-only classification: CI `ci` SKIPPED; Verify `main-validation` and `api-studio-validation` SKIPPED.
- API Studio production-smoke workflow #53131064364 also has overall SUCCESS with `production-smoke` SKIPPED. Do not treat this as Production journey acceptance. Post-deploy SEO smoke #53131064396 and crawl audit #53131064403 do not replace API Studio acceptance.
- Live open-PR search shows documentation/QA PRs only; no API Studio product-code WIP. PR #1045 is being reused for a consolidated current-Main documentation handoff, not as a product-code PR.
- Main source re-read: `src/tools/api-debugger/environments.ts` blob `2a349f53572c46e039e52aac5242e2546f7cf54f`; `src/tools/api-debugger/backup.ts` blob `ff30380a62fda7557380bd2f95b13499fbad596b`; `docs/api-studio/IMPORT_FIELD_MATRIX.md` blob `72eec0f511cd03394ce4ea25ad351178ffacad00`. Collection variables/metadata remain workspace-wide name maps; Postman Collection `variable[]` remains unsupported with warning. Backup remains v5; preserve v1–v5 restore compatibility.
- Already-shipped response inspector, Postman Environment interop, auth inheritance, assertion re-evaluation and Collection Run History must not be duplicated. Next candidate remains Collection-ID-scoped variable isolation across tree identity, request resolution, Runner, script context, Postman v2.1 import/export, backup/restore and safe conflict preview. Preserve current API Studio precedence, disabled shadowing, secret/type metadata and fail-closed unsupported `pm.*`.
- Product remains all-free, no-account and browser-local. Only explicit Send/Run may perform outbound API work. Masking is not encryption. No hosted Vault, team sync, login, billing, telemetry or infrastructure expansion.
- Automation reconciliation: `last_run.id=10dbd82a-4f0c-8330-9faf-a498a5c93ab8` / `recorded_status=in_progress`; `latest_result.run_id=63c7b5d7-d4e0-832a-a63b-4a3b96326133` is the prior run. IDs differ; the previous result is not attributed to this run. Automation configuration unchanged.
- Issue #221 owner gates remain closed. No Relay, Cloudflare, Worker, DO, WAF, DNS, billing, secrets, account or load-test changes.
- Execution boundary: GitHub repository/API and public web search are available, but no connected runnable checkout, shell/Node runtime, or interactive browser/computer tool is exposed. User-local WSL is not accessible from this run. No local tests, Playwright, Preview or Production journey were performed.

**Single next action:** obtain a runnable checkout and Node/browser test runtime at Main `a948e7d8f5028765703edba8f74ad002c45a26ad`, then deliver the Collection-ID variable scope slice as one exact-head code + unit/contract + Playwright + help/backup/export batch. Do not push speculative code through the GitHub Contents API.

---
## 2026-12-11 live continuation — API Studio owner-reopened; Main 8f35f0186135

- Explicit owner instruction in the current execution request supersedes the 2026-12-03 API Studio FROZEN policy. API Studio is again the highest product priority; this does not reopen Relay/account/security gates or authorize hosted Vault, team sync, billing, Cloudflare, DNS, secrets, load testing or Production configuration changes.
- Main HEAD at inspection: 8f35f01861355c65fac28dd29799627dba6d07b5; exact Main CI #48598331303 and Verify #48598329333 are SUCCESS.
- The previous blocking code WIP, PR #504, is merged at 74916644d0273bbf7d86be7bd95383be92b92008. Its runtime scope was Main P2 tools, not API Studio. No API Studio code PR was opened in this run.
- API Studio's Postman Environment v2 import/export, backup v5, auth inheritance, response inspector, assertion re-evaluation and Collection Run History are already shipped. Do not duplicate them.
- Current source audit confirms a specific portability boundary: EnvStore.collection and its metadata are workspace-wide name/value maps; the workspace persists one root CollectionNode; importing a second Postman collection into a non-empty tree merges its items into that root. The Postman v2.1 matrix explicitly leaves Collection variable[] unsupported. This is not safely fixed by silently copying variables into the shared map: two imported collections can contain same-name, different-value variables, and merged requests would lose their original scope.
- Next candidate is a collection-aware import/variable-scope vertical slice, beginning with a data-model decision for preserving collection identity through import/merge, request execution, Runner, backup/restore and export. Acceptance must include two collections with colliding variable names and different values, nested folders, stable IDs, disabled/secret metadata, merge/replace conflict preview, safe export, legacy migration and no Relay calls during preview. Keep pm.collectionVariables bound to the current collection context; do not extend unsupported pm.* APIs.
- Competitor research checked 2026-12-11: Postman v12 documents separate collection/environment/global portability and explicit variable scopes; Bruno v4.4.0 highlights value-preserving OpenAPI sync, sensitive-field cues and context actions; JetBrains HTTP Client remains a strong editor/environment/run-configuration benchmark. These are workflow references, not parity requirements.
- Production and local test boundary: this run used GitHub source/API evidence only. No local checkout/runtime was available, no local tests were run, and no live Production browser journey or fresh API Studio smoke was executed. Existing production acceptance evidence remains historical; no new Production acceptance is claimed.
- One other docs-only PR #506 recorded the previous checkpoint against Main 974c97a; its content is stale because it still says PR #504 is active. It will be superseded by this current-Main handoff rather than merged as-is.
- Next action: after the current repository code WIP slot is clear, implement the collection identity/scope contract as one complete code + unit + browser + guide + backup/export batch; validate on one exact head and verify the independent API Studio Production journey after merge.

---

## 2026-12-03 product UX method update — accepted delivery and next workflow

This method applies to ten distinct DigDevBox product/site experiences. The visual identity stays product-specific; only the quality method is shared.

### Current accepted example: Dev Tools homepage
PR #413 is merged to Main `d9cd888`. Its measured mobile first fold had been occupied by a tall demo workbench; the released solution uses progressive disclosure at 320–600px while preserving a full desktop demo and all JSON/JWT/Regex interactions. Exact-head browser tests protected 320/360/390/1440, 44px touch target, keyboard expansion and CTA hit reachability. Production visual acceptance passed 8/8. This is a UX improvement based on measured task friction, not a decorative redesign.

### Product-quality sequence
For each individual product:
1. Identify a real first-time user job and first destination; don't begin by changing colors.
2. Capture the actual production page at compact mobile and desktop. Measure visible hierarchy, primary action reachability, content density and navigation.
3. Benchmark at least two mature products in the same workflow. Record the useful interaction principle and what must not be copied; never imply we have features we don't ship.
4. Improve one coherent vertical slice: the task works; field terminology is accurate; purpose/input/output/limits are discoverable; show one short example; explain failure/recovery; protect keyboard/touch and locale behavior.
5. Keep homepage first impression and tool workflow aligned with the product's own art direction. Never unify all ten sites into one template.
6. Write the minimum guidance needed at point of use; provide a separate deep guide only when the workflow has meaningful edge cases. Error text must say what happened, its consequence and next action.
7. Test the user's entire path, not just component snapshots. At minimum cover 390×844 and 1440×900; add 320/360 where first-fold/fit matters. Include keyboard and all supported locales.
8. Gate privacy, data retention, network side effects and exact compatibility statements. Never say local storage is encrypted or describe a safe mask as a vault.

### API Studio copy and portability update
- #409 auth inheritance and #412 assertion result filters/local reevaluation are already merged. #403/#405 run history and #385 response inspector must not be duplicated.
- Next workflow: Postman Environment JSON import/export; readable preview; explicit create/merge/replace; explicit duplicates; exact type/enabled/secret handling; default-redacted export; zero Relay calls. See `POSTMAN_ENVIRONMENT_INTEROP_PLAN_2026-12-03.md`.
- Keep Collection variables on HOLD until per-Collection scope semantics are reconciled. Current one shared Collection variable scope is not equivalent to Postman's per-collection variables.
- Distinguish safe redaction from encryption. Browser localStorage is plaintext at rest.

### Forge Notes recovered
Old PR #36/#37 were stale and Actions did not execute. Their changes now live in combined current-Main PR #40: bilingual editorial publication date/read-time, specific EN/ZH value proposition, plus CI regression. Exact PR #40 Preview passed; exact Actions run #47103773820 has executed content, metadata, build, sitemap and URL gates successfully; later link/breadcrumb/architecture gates were still running at last snapshot. No merge until the whole exact run is green and both locale pages have been reviewed.

---

## ARCHIVED UX DECISION — API Studio auth inheritance candidate (2026-12-03; subsequently shipped)

PR #409 now contains the Collection → nearest Folder → Request auth inheritance vertical slice, visible source/Edit parent interaction, request override and explicit No Auth, Postman v2.1 interop, backup v4 with v1-v3 restore, unified explicit Send/Runner resolution, blocked unsupported auth, and credential redaction. The feature is a candidate, not released. The exact predecessor failed lint/typecheck and its browser suite had 12 passes / 30 failures; START_HERE.md and the dated remediation session record the actual causes. Keep the same user-task and privacy acceptance; do not treat a code-complete UI as an accepted user workflow.

Before assessing this interaction as finished, require a clean exact-head CI/Verify/Preview set and independent-host Production journey. After release, choose the next API Studio task only from a reproduced user friction point; do not duplicate History, response inspector or OpenAPI refresh already delivered.

---

## Current UX application — API Studio auth inheritance (#409, 2026-12-02)

User-facing first-use copy should remain task-led:

> Set authentication once for a collection or folder. Requests inherit the nearest setting and can override it or choose No Auth.

Keep these interaction labels explicit and consistent: **Inherited from Collection**, **Inherited from Folder**, **Request override**, **Edit parent**, **Override for this request**, **Use inherited auth**, **No Auth**. Do not expose credential values in the source label; mask literal values in destination previews while keeping `{{VARIABLE}}` references readable.

The parent-auth editor supports No Auth, Bearer, Basic and API Key (header/query). The request editor displays the effective source and disables local profile editing while inheriting; a user must explicitly choose Override before editing the request profile. Clearing a folder profile restores inheritance from its parent. Reparenting warns when descendant effective-auth sources/profiles change. Unsupported declared Postman auth remains blocked and must be replaced with a supported profile or explicit No Auth.

The product guide must state that profiles are stored in this browser and localStorage is not encrypted at rest. Recommend secret environment variables for reusable credentials, but do not imply those values are encrypted by the browser. Passive navigation/readiness never contacts Relay; only Send/Run sends. Do not include a generated Authorization header or query credential in history, saved request data or diagnostic copy.

---

---

## Product improvement decision — 2026-12-02

### API Studio: next work is auth inheritance, not another homepage redesign
The independent homepage and navy/mint workbench direction already exist. Keep that product identity. The next high-value job is one end-to-end Collection / Folder / Request auth inheritance workflow under #303, with a visible inherited source, **Edit parent**, **Override**, **Use inherited** and **No Auth** controls.

The interface's first-use copy should be short and task-specific: “Set authentication once for a collection or folder. Requests inherit the nearest setting and can override it or choose No Auth.” Keep details about supported auth profiles and storage/credential boundaries in concise inline help. Browser localStorage is not encrypted at rest and is not a secret vault.

Acceptance is not just an editor control: the same pure resolver must feed readiness, Send, Collection Runner, diagnostics and redaction; Postman v2.1 import/export and backup v4 must round-trip root/folder/request intent; v1-v3 archives and legacy saved requests must retain their old request-local semantics; unsupported declared auth must fail closed; passive editing/readiness/import/history must not call Relay or materialize credentials; only explicit Send/Run transmits. Cover nested precedence, explicit No Auth, migration, reparenting and 390×844 / 1440×900.

Competitor translation stays disciplined: Postman's visible inheritance/Edit in Parent, Bruno's collection auth and value-preserving OpenAPI sync, JetBrains' separation of scratch requests and durable requests, and Hoppscotch's recovery/reliability. Do not claim hosted-vault, enterprise collaboration or full compatibility.

### Shared ten-site quality bar, distinct art directions
For each product, improve first-fold task clarity before decorative polish; make the primary tool action obvious; put field names, status, output and next action in a predictable visual hierarchy; provide useful empty/error/success/recovery states; use standard domain terminology; write the minimum instructions necessary to complete the task, with a short example and a deeper guide only when the task warrants it. Validate the actual desktop and mobile workflow, not screenshots alone.

---

---

# DigDevBox product UX and content method

**Version:** 1.26 · **Updated:** 2026-12-02  
**Applies to:** the ten DigDevBox product/site experiences, including the independent API Studio product.

This is the shared working method for improving product quality, homepage presentation, tool layouts, settings, tutorials and editorial content. It is a method standard, **not a shared visual template**. Each product keeps its own audience, brand, typography, color language, density and interaction model.

## 2026-12-02 second-pass product translation

### API Studio — Collection Run History shipped; next workflow improvement

- API Studio is the independent tenth DigDevBox product at `https://apistudio.digdevbox.com`; Main `/api-studio/` remains its discovery route and Main API Debugger remains the separate quick one-request path. Its task-led hero (Send / Organize / Test), sample workbench and four-step illustrative walkthrough already exist. Do not rebuild the homepage absent a reproduced first-use defect.
- Collection Run History product PR #403 merged at `2902372d4b9218a649e3f1dbc4378850e1d5c393`; production acceptance PR #405 merged at `c5f98b149433c27820e3f8521e044a74a39ea86c`. Custom-host smoke #46881675429 passed **8/8** on 1440px desktop and 390px mobile.
- History validation covered nested ordered runs, PASS/FAIL/NOT SENT, deliberate repair/rerun, bounded browser-local metadata persistence/reload/filter/delete/clear, no secret/URL/query/request-response content or raw upstream error persistence, and zero Relay calls from History-only actions. Do not reopen without a reproduced defect.
- Keep single-request History distinct from Collection Run History. Browser-local storage is not encrypted, synchronized or a secret vault. Only explicit Send/Run transmits requests; no implicit replay or cloud/team history.
- **Verified next P1: collection/folder authentication inheritance (Issue #303).** Current source puts `RequestAuthConfig` on request nodes only; collection/folder nodes have no auth property. Reuse the existing supported union (No Auth, Bearer, Basic, API-key header/query); collection → nested folder → request inheritance uses the nearest configured parent, and child folder/request overrides are explicit. A request can choose No Auth to break inheritance. Show the effective source and offer an explicit Edit parent action. Never have a child edit silently mutate its parent.
- Use one auth resolver for effective request construction, readiness/Setup counts, single Send, Collection Runner and diagnostic redaction. Passive editor/tree/environment changes must produce zero Relay calls; only explicit Send/Run may resolve credentials into the transient payload. Environment placeholders remain the preferred credential reference. Do not claim localStorage is encrypted or add a hosted vault.
- Postman v2.1 import/export must retain supported collection/folder/request auth where possible; unsupported shapes require a clear warning, never silent flatten/drop. Old collections without parent auth must preserve current request-only behavior exactly. No OAuth2/Digest/SigV4 or broad Postman-compatibility claim without a separate tested contract.
- Acceptance: unit matrix for collection/folder/request precedence, overrides, explicit No Auth, missing variables and all supported auth types; Playwright at 1440×900 and 390×844 covering effective source, parent edit, local readiness, exact mocked Relay headers/query, explicit-only send, no secret leakage and keyboard/touch behavior. Preserve single-request and existing-collection regressions.
- Competitor translation: Postman documents collection/folder/request inheritance and edit-in-parent behavior; Bruno v4.4.0 adds collection-level auth. Translate the reusable task flow, not their hosted/team secret infrastructure. Official sources: https://learning.postman.com/docs/use/send-requests/authorization/specifying-authorization-details/ and https://www.usebruno.com/changelog.

### Main Crontab Generator — Issue #398 implementation contract (PR #407)

- Competitor patterns reviewed: Crontab.guru combines direct expression editing with a natural-language explanation; Crontab.io emphasizes five upcoming executions and timezone selection; CronToolkit distinguishes Unix five-field, Quartz/Spring six-field and AWS formats, with local/UTC run previews. VibeFather remains a reference for commercial catalogue presentation and task-first discovery, not cron grammar. Preserve DigDevBox's own visual identity.
- The shipped candidate uses standard five-field Unix cron as its explicit contract. It accepts numeric values, English month/day names, lists, ranges and steps; Sunday 0/7; and the tested @hourly, @daily, @midnight, @weekly, @monthly, @yearly and @annually shortcuts. @reboot is event-based and has no wall-clock preview.
- Six-field seconds syntax is intentionally rejected rather than silently mixed with Unix cron. Quartz/Spring and AWS EventBridge remain distinct dialects. GitHub Actions uses five fields but evaluates schedules in UTC and applies platform-specific limits; the preview timezone selector does not configure an Actions workflow.
- The workbench keeps direct expression entry as the fast path, with common presets and a collapsible five-field editor that writes back to the expression. It shows live validation, plain-English meaning, field breakdown, next-five runs, searchable IANA timezone, UTC comparison, and concise syntax/DST notes. Advanced display switches affect explanation only; Unix Sunday numbering remains fixed.
- Next-run calculation is browser-local using IANA data through `Intl.DateTimeFormat`. It skips nonexistent spring-forward wall times and includes both instants for ambiguous fall-back times. A 40-year bounded horizon allows sparse leap-day schedules to return five results; impossible dates produce no fabricated runs. The preview cannot guarantee the behavior of every cron daemon.
- Privacy contract: parsing and preview stay in the browser; the expression is not uploaded, executed or installed. Production smoke checks the public route and copy after the exact Main deployment.
- cRonstrue supplies human-readable explanations but does not calculate next occurrences. The current bounded evaluator avoids a new runtime dependency. `cron-parser` documents IANA timezone/DST iterator support and remains the preferred replacement if future requirements expand to multiple dialects or stronger scheduler compatibility; do not grow a custom dialect matrix ad hoc.
- Acceptance evidence: unit tests cover field bounds, names, macros, Sunday 0/7, DOM/DOW OR semantics, deterministic UTC results, DST spring-forward/fall-back, leap-day schedules and impossible dates. Playwright covers field round-trip, presets, keyboard copy/focus, timezone changes, @reboot, invalid recovery, EN/ZH summaries, expression privacy and 320/360/390/1440 px overflow. Production route smoke checks HTTP 200, canonical, title/H1, indexability, five-field scope and next-five preview copy.
- **SEO title-lock preflight:** every tool title is also locked in `src/seo/keyword-map.ts`. When changing a rendered title, update the matching `lockedTitle` and intent note in the same product batch, and add an exact regression in `src/seo/keyword-map.test.ts`. Run `pnpm run audit:keyword-map` before full build; it is a read-only audit using the same checks as the SEO build gate. Keep product-accurate copy—never roll a correct title back to satisfy a stale lock.
- Release state: PR #407 is open; initial CI lint and action-inventory failures were corrected. Do not call the candidate released until the latest exact-head CI/Verify/Preview and post-merge Production route smoke pass.
### Existing Main tools — do not regress mature workflows

- JSON Workspace already has a local multi-step pipeline, JSONPath, tree navigation, JSON Schema Draft 7, type generation and format conversion. Do not add graph mode solely to match JSON Crack; first reproduce a complex-data task where tree + JSONPath is insufficient.
- Regex Tester deliberately supports the browser's JavaScript RegExp semantics, Worker isolation and a 300ms runaway-pattern cutoff/recovery. Do not pretend to support PCRE/Python/Go flavor parity. Consider promotion within existing discovery only after first-fold desktop/mobile proof.
- Homepage five groups remain API / JSON / JWT / Conversion / Network. API Studio full workspace; API Debugger quick single-request; complete /tools catalogue. No extra duplicate Popular grid.

### Ten-product copy and design standard

Keep each site's distinct art direction. Improve first-fold task promise and CTA first; then input/output hierarchy, useful empty/error/success states, exact technical terms, short worked example and concise bilingual instructions. All visible copy must match tested behavior; never claim a preview, privacy property or execution guarantee that the page does not actually provide.





## 2026-12-02 task-based competitor translation

### Main HTTP Status Checker

Competitors reviewed:
- QuickStatus.dev: https://quickstatus.dev/tools/http-status-checker/ and https://quickstatus.dev/tools/redirect-checker/
- failover.io: https://failover.io/tools/http-status-checker

Transfer the useful diagnostic structure: a visible redirect path, status for each response received, per-hop elapsed time, final URL and clear measurement vantage. Do not copy competitors' 10-hop or bulk URL limits. Our function allows at most three followed redirects, revalidates every target with the existing SSRF guard, sends no browser cookies, omits Set-Cookie and returns at most 60 headers.

Use **Edge check time** honestly. Measure target revalidation plus fetch-to-response-headers; do not claim browser page-load, client TTFB or independently measured DNS/TLS phases. Distinguish a valid upstream 4xx/5xx response from lookup/transport failure. HEAD is first; GET fallback occurs only if HEAD fetch throws, not when a valid 405 is received. Keep single-URL/user-triggered scope. See Issue #393.

### API Studio: complete task over feature-count parity

Official sources checked 2026-12-02:
- Postman response viewer: https://learning.postman.com/docs/use/send-requests/response-data/responses/
- Postman collection workflow: https://learning.postman.com/docs/tests-and-scripts/running-collections/building-workflows/
- Postman Collection Runner: https://learning.postman.com/docs/tests-and-scripts/running-collections/intro-to-collection-runs/configure-collection-run/
- Bruno changelog: https://www.usebruno.com/changelog
- Hoppscotch releases: https://github.com/hoppscotch/hoppscotch/releases

Postman documents Body / Headers / status / Tests, result counts/filters and rerunning tests against the same response without sending again. API Studio already has this inspector and local-only panel switching; do not duplicate. Bruno v4.4.0 emphasizes OpenAPI sync that preserves values and contextual actions; API Studio's preview + explicit conflict choice is the right local-first translation, not destructive sync or a hosted vault. Hoppscotch 2026.11.1 is a stability patch, reinforcing reliability over breadth.

Issue #303 tracks the joined user journey: create/select environment, save nested requests using its base URL, run in order, inspect FAIL / NOT SENT, repair and deliberately rerun. Existing subflows are shipped separately; the missing evidence is the integrated path. Do not call it a reproduced bug until the task fixture shows one.


## Latest security/release lesson — 2026-12-01 Preview-only CSP observation

- Never add an experimental `Content-Security-Policy-Report-Only` directive directly to a shared `public/_headers` file when the same source is used by Main Production and Preview deployments. Keep source response directives unchanged.
- Inject an observation policy into the generated output only behind a strict build-time identity check: `CF_PAGES=1` and an exact dedicated branch name (`csp-observe`). Every other branch, local build, non-Pages build and separate product build must be a no-op.
- The candidate must be the smallest testable policy (here, script-only); do not couple it to `style-src` or broaden it with `unsafe-inline`/`unsafe-eval` just to silence reports. Existing enforcing and candidate Report-Only events must be recorded as separate classes.
- Validate the real user flow that triggered a report. An eval observation from a dependency is not by itself proof of functional breakage; test the actual TOML conversion result, preserve the event, and make no allowlist change until the dependency behavior and compatibility risk are understood.
- A branch Preview URL is mutable. Require the page's build marker to equal the latest commit that changed a build input; do not accept a stale Preview merely because its header is present. Workflow-only commits need not force a new site build.
- Persist privacy-minimized observations (origin/path only; no query strings, credentials, request bodies or user data) and retain the raw count of both `enforce` and `report` events. Do not filter away inconvenient existing findings.
- Pair Preview evidence with a post-deploy Production guard: the final response must retain the existing enforcing CSP and must not contain the experimental Report-Only header. A unit test for build-branch matching is necessary but not a substitute for checking the live response.
- Current example: PR #369 and run #46560424685 validated homepage, JSON Workspace, JWT Parser and real TOML → JSON at 390/1440px; artifact #15444329193 recorded 32 events (12 enforce, 20 report). This proves the observation workflow, not general CSP clearance or permission to enforce a stricter policy.


## 11. 2026-11-30 execution lessons and current release practice

- **Trigger identity is not deployment identity.** For asynchronous workflow-run events, prove the trigger commit is an ancestor of the current release, resolve the current deployable Main SHA, then require exact live build identity before crawler assertions. Never accept an arbitrary newer-looking SHA or let a moving Main branch race through validation.
- **Preview, build and Production are separate evidence classes.** Record the exact commit and run ID for each. A successful PR Preview does not establish the custom Production host; a merge does not establish post-merge smoke success.
- **Reconcile schedules using run IDs and matching result IDs.** A generic scheduler failure with no deliverable is not completed product work. A successful narrow QA run must not be described as a ten-site audit. Keep task IDs, schedules, timezone and enabled state stable unless explicitly authorized.
- **Keep one product-code WIP at a time.** Maintain a separate implementation-ready queue for small fixes; do not spawn parallel product branches just to make activity look faster.
- **Build the visitor's task journey, not a feature inventory.** Homepages should help visitors recognize a task and start it; tool pages must make inputs, action, results, limits and recovery understandable; tutorial examples must be reproducible against the actual supported API matrix.
- **Do not promote sample demonstrations as live operations.** Mark sample-only, mock and local-only behavior explicitly. Do not report user counts, popularity or commercial outcomes without measurements.
- **Preserve privacy and safety boundaries while improving UI.** Touch targets, keyboard flow and visual hierarchy can improve without changing consent semantics, secret handling, Relay behavior or storage claims.

## 12. 2026-12-01 competitor translation and next acceptance

**Status:** API Studio readiness P2 PR #366 is merged; the current method version must describe what shipped and what remains unverified, not repeat the pre-merge backlog.

### Competitor patterns and their bounded translation

- **Bruno v4.4.0 (2026-11-24; official changelog: https://www.usebruno.com/changelog):** folder/collection invalid-request counts; OpenAPI sync connected to a collection while preserving existing values; collection-level auth and request-name choice during sync; contextual spec/sidebar actions; environment-variable capture from selected editor text; and clearer sensitive-field/secret-manager handling. API Studio has translated the useful discovery and sync patterns in bounded form: PR #366 adds local-only reason codes, unique descendant counts, current-environment awareness and selected-request draft handling; existing OpenAPI sync preserves local edits and presents conflicts for explicit choice. Keep the browser-local storage boundary explicit: masking is not encryption, and do not imitate a vault/1Password workflow without a real supported secret store.
- **Hoppscotch v2026.11.1 (2026-11-30; official release history: https://github.com/hoppscotch/hoppscotch/releases) is a stability-only patch** (self-hosted SPA fallback and desktop connection recovery; no new feature claim). Its feature-bearing v2026.11.0 (2026-11-23; https://hoppscotch.com/releases/release-notes-v2026-11-0) keeps free personal workspaces separate from paid shared workspaces and makes workspace export/migration explicit. Preserve API Studio's useful no-account personal flow and data portability; do not add login/team collaboration as a default prerequisite.
- **JetBrains product UX (official product site: https://www.jetbrains.com/):** use collapsible/dockable work areas, context actions, keyboard paths, visible focus and user-goal-based settings groups where they reduce a reproduced task cost. Do not turn every simple tool into a dense IDE shell.
- **Abacus.AI Bot (reference: https://bot.abacus.ai/):** tell a concrete task story in the order task → interface → progress → result → next action. Keep demos reproducible and label sample-only behavior. The user's requested calm violet/blue/teal color coordination is a palette reference, not a universal theme or copied brand.

### API Studio current release truth and next slice

- PR #366 is merged at Main `d4d5a7c4742a6091e275affcee0f9d2a81f49`; Issue #363 is closed. Exact feature CI/Verify and API Studio browser checks completed successfully (37/37); custom-host Production smoke #46469660419 passed 5/5.
- That custom-host smoke proved production route/metadata/privacy/noindex/empty-on-open/no-auto-send behavior. It did **not** exercise the newly shipped readiness badges or an explicit Send after correcting a request. Therefore live first-request usability of those two interactions remains UNKNOWN until a browser-capable Production journey captures 390×844 and 1440×900, corrects an invalid request, checks the badge/count transition, then performs one explicit Send and inspects status, timing and body. Do not use load testing or alter Relay/account settings for this journey.
- The readiness preflight must remain local and read-only: no relay/network request, script execution, diagnostic persistence, analytics payload, or exposure of resolved URLs/credentials/request payloads. Keep upstream HTTP 4xx/5xx as runtime outcomes, not local configuration invalidity.
- Before any script-compatibility change, re-read `docs/api-studio/PM_SUPPORT_MATRIX.md`. Unsupported `pm.*` APIs stay fail-closed; the documented prototype-chain sandbox residual remains explicit. Secret masking is not encryption at rest.
- Do not duplicate the Collection Runner's existing summary/counts, per-request details, cancel/re-run, dismiss, redacted report, or saved request/environment reload behavior. Pick the next P2 only from a reproduced first-use, response-comprehension, recovery or import/sync friction.

### Ten-product portfolio translation

- Keep nine core sites plus independent API Studio = ten product experiences. Share the research, content, accessibility and release method, not a single visual skin.
- Main's task-led homepage demo (#258) and violet palette refinement (#264) are already in the deployed Main baseline. Preserve the five task groups, API Studio flagship, API Debugger one-request route and full `/tools` catalogue; do not reopen the same homepage redesign without a reproduced visitor problem.
- API Studio retains its independent navy/mint workbench identity while its public marketing surfaces may borrow restrained contemporary violet/blue/teal coordination. Other products retain their own audience, typography, density and art direction.
- Every tool page and guide must use current control labels and professional terminology; plainly state task, accepted input, output, important constraints, result interpretation and recovery. Blog tutorials must include tested versions/commands and reproducible output rather than marketing filler.
- The current nine-site production crawl (#46469660407) covered 557 URLs and passed the technical quality gate. Treat it as technical release QA only, not proof of traffic, indexing, revenue or product adoption. Low-sample GSC/GA4/AdSense remains monitor-only.

### Evidence and release rule

Record exact commit, Preview, merge-SHA checks and custom-host Production smoke as separate evidence classes. A green CI or Pages deployment is not a browser acceptance result. A custom-host smoke that does not execute a newly changed user journey cannot be used to claim that journey passed. Preserve VERIFIED / REPORTED / ESTIMATED / UNKNOWN wording and keep owner-gated Relay/account, trademark/CNIPA, Windows Runner and design-system decisions out of routine product implementation.
 
## 13. Collection Runner outcome triage and retry safety (2026-12-01)

- Make three result filters mutually understandable: **All** includes completed results; **Failed** means a request was sent but its response assertion or script tests failed; **Not sent** means there was no usable upstream response. Counts must reflect completed outcomes, not planned requests. Completion messages must report sent failures and not-sent outcomes as separate counts (for example, `1 failed, 1 not sent`); avoid a combined `failed or not sent` count that hides whether the request reached the upstream API. Mark `stoppedEarly` only when a failure actually leaves at least one planned request/iteration unexecuted; a failure on the final planned request is completed-with-issues, not an early stop.
- Use a small allow-list for failure origin: local preflight; browser/network-to-Relay; Relay HTTP refusal (status code only); unreadable Relay response; script/test; response assertion; generic execution fallback. Never place raw headers, request/response bodies, secret values or status text into diagnostic metadata.
- Keep two status layers separate. A Relay HTTP error concerns the browser's call to the proxy. A valid upstream HTTP 4xx/5xx carried in a valid Relay envelope is a **sent response**, not a transport failure; show its upstream status and let the configured assertions determine pass/fail.
- Retryability is an explicit advisory flag only. It may be true for network failure and allow-listed transient Relay HTTP statuses; it must never trigger an automatic replay. The user must open the saved request, recheck the current environment/credentials and explicitly choose Send.
- Preserve the run report as an immutable record of the attempt. Filtering and opening a request must not clear or rewrite it; deleting the request must not delete its historical result.
- Test the classification boundaries, redaction, manual-only retry, 320/390px behavior, keyboard access and exact Relay-call count. Do not expose a retry action for local validation, unreadable responses, assertions or script failures.
## 1. Product quality objective

Every user-facing surface should help a visitor do four things:

1. **Recognize the task:** understand what the product or page does from its first screen.
2. **Start confidently:** see the right input, options and primary action without hunting.
3. **Understand the result:** interpret output, status, limitations and next action.
4. **Return or continue:** find related tasks, help, save/export options or the next relevant tool.

A beautiful homepage cannot compensate for a broken task. A capable tool cannot compensate for unclear hierarchy or unexplained output. Evaluate the complete journey from discovery to result.

## 2. Competitor research: translate patterns, do not copy skins

### GitHub Primer — clarity and inclusive interaction

Use Primer as a reference for semantic hierarchy, readable typography, visible labels, predictable controls, focus states, keyboard support and responsive reflow. Avoid using color as the only means of emphasis. Keep body text left aligned and readable; around 80 characters per line is a useful starting point, not a rigid rule. Labels must remain visible after typing begins.

Translate into DigDevBox:
- use semantic headings and a consistent type scale;
- reserve accent color for primary actions and meaningful states;
- keep labels outside placeholders;
- make every interactive workflow usable by keyboard;
- make help, disclosure and tooltip content available on focus and touch;
- test narrow screens down to 320px where the product supports them.

### JetBrains IDEs — workbench composition

Use JetBrains as a reference for dense professional work surfaces: docked tool windows, collapsible navigation, resizable panes, context menus, clear editor focus, shortcuts and grouped appearance settings. Sidebars should help organize work rather than become permanent visual clutter.

Translate into DigDevBox:
- keep navigation and the main task surface visually distinct;
- allow secondary panels to collapse when screen width or task focus requires it;
- show context actions near the collection, folder, file or result they affect;
- expose relevant keyboard paths and visible focus;
- group settings by user goal, not implementation detail;
- keep the primary work surface dominant.

### Abacus.AI Bot — task-led demonstration

Use Abacus.AI Bot as a reference for showing a concrete task, a plausible input, a visible sequence of work and an understandable result. It is also the user's preferred contemporary color/typography coordination benchmark: calm surfaces, restrained violet/blue/teal accents, well-paired type and readable contrast. Treat the palette as design guidance, not a literal copy or a mandate for identical site skins. Example-first presentation helps a visitor understand a product faster than a list of generic feature claims.

Translate into DigDevBox:
- use realistic, clearly labelled examples;
- demonstrate a result that can be reproduced in the real tool;
- distinguish sample/illustrative content from real execution;
- show the next action after the example;
- avoid claims of usage, speed or adoption without evidence.

### API Studio task competitors

- Postman is a breadth benchmark, not a feature-count target.
- Hoppscotch's current personal-workspace/free versus shared-workspace/paid boundary reinforces the value of keeping a useful individual, no-account journey.
- Bruno's recent OpenAPI value-preserving sync, sensitive-field marking, context actions and sidebar improvements are relevant workflow patterns.
- Apidog represents the breadth of a mature team API lifecycle; do not imply that a personal browser workbench already provides that full lifecycle.

Translate these patterns only where they improve a proven user task. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting work. Do not claim unsupported API compatibility, a complete malicious-code security boundary or encryption at rest.

## 3. Shared foundations; distinct art direction

The portfolio shares quality standards, not identical page shells.

Shared foundations:
- semantic color roles: canvas, surface, border, primary text, secondary text, accent, success, warning and error;
- a spacing and radius scale used consistently within each product;
- a semantic typography scale with readable body copy and appropriate monospace for code/data;
- visible control labels, clear focus, robust error/status messaging and adequate touch targets;
- responsive rules tied to the product's information architecture;
- reusable patterns for tooltips, dialogs, confirmation, cookie consent, settings and empty states.

Each site maintains its own:
- product-specific color tokens and contrast relationships, taking the agreed Abacus.AI Bot color/font coordination direction into account without copying it literally;
- display and body type choices;
- density, imagery and motion;
- page structure and navigation;
- voice, terminology and audience expectations.

Do not copy one site's theme into another. Keep Main's light-first neutral/violet identity distinct from API Studio's marketing/workbench pairing and from the other products' established identities.

## 4. Homepage method

The first screen should answer, in order:

1. What is this product?
2. What can I accomplish here?
3. What is the best first action?
4. What evidence helps me trust the workflow?

Recommended structure:
- a short, task-specific headline;
- one short supporting sentence, not a paragraph of generic claims;
- one primary action and a restrained secondary action;
- a relevant product preview, visual example or task selector;
- category/search/navigation appropriate to the catalogue;
- concise trust/privacy notes where they materially affect the task.

For the main DigDevBox homepage, preserve the five existing groups: **API, JSON, JWT, Conversion and Network**. API Studio remains the API flagship; API Debugger remains the fast one-request route. Keep the full `/tools` catalogue, search and category navigation. The three local demos (JSON, JWT, Regex) must remain truthful; the JWT sample must state that signature verification has not occurred. Do not add a second Popular grid or claim popularity without reliable usage evidence.

Reopen a homepage design only when a live review identifies a concrete discovery, responsive, readability or trust problem. A broad redesign already accepted is not a reason to rebuild the same surface.

## 5. Tool-page and workbench layout method

Make the input, primary action and output visually distinct.

A typical focused utility page:
- page title and one-sentence task outcome;
- short instruction or a useful default/example;
- input area with visible labels and clear units/formats;
- primary action near the input;
- output/result panel with copy/download/export actions next to the result;
- concise validation/error feedback near the affected field;
- optional advanced settings disclosed progressively;
- explanation and tutorial content after the working surface, not ahead of it.

A professional workbench may use:
- a compact global header;
- a collapsible left navigation/tree;
- a dominant central editor/workspace;
- contextual response, preview, output or detail panes;
- visible environment/project/workspace state;
- resizable or collapsible secondary panes where they improve focus;
- menus that expose actions in context.

Do not impose this structure on a simple converter or reading product when a single-column task flow is clearer.

### Required workflow states

Design and verify:
- initial/empty state;
- ready state with a useful example or clear first action;
- loading/running state where execution takes time;
- success with a result and next action;
- invalid input with a field-level explanation;
- recoverable failure with a safe retry path;
- unsupported operation with an explicit boundary;
- storage, permission or network limitation where it affects user expectations.

Use plain language. State what happened, what was not changed, and what the user can do next. Never fabricate a status code, success state or completed network operation.

## 6. Settings, cookie consent and privacy surfaces

Settings should feel like part of the product, not an unrelated browser form.

- Group controls by user goal (Appearance, Editor, Data, Privacy, Shortcuts, etc.).
- Use a visible label and short supporting explanation for each setting.
- Use a clear current value and immediate feedback for safe preferences.
- For destructive or irreversible operations, explain scope and require deliberate confirmation.
- Make save/cancel/reset behavior explicit when changes are staged.
- Avoid a wall of toggles; use progressive disclosure for advanced options.
- Preserve a keyboard path, visible focus and sensible dialog focus management.

Cookie/consent UI:
- do not cover the primary task or hide important controls;
- keep Accept, Reject and Manage choices comparably clear where required;
- explain categories in plain language;
- make Manage preferences understandable and reversible;
- ensure the panel reflows on mobile and does not overlap tool inputs, results or primary actions;
- never weaken consent merely to increase analytics volume.

## 7. Product copy and terminology standard

Write like a knowledgeable product engineer explaining a real task to another person.

### Voice
- Direct, calm, specific and helpful.
- Prefer active verbs: Paste, Select, Compare, Validate, Format, Convert, Send, Inspect, Save, Export.
- Use one instruction per sentence where possible.
- Use short paragraphs and descriptive headings.
- Explain a domain term once when it may be unfamiliar, then use it consistently.
- Keep technical terminology precise; do not replace accuracy with vague simplification.
- Avoid filler such as “powerful”, “seamless”, “revolutionary”, “super easy” and repeated claims of speed.

### Microcopy
Prefer:
- “Paste a JSON document.”
- “Validate the request before sending.”
- “No response has been received yet.”
- “The value was kept in this browser.”
- “Copy formatted JSON.”

Avoid:
- “Enter your content below and enjoy our powerful tool.”
- “Something went wrong” without a cause or next action.
- placeholders used as the only field label;
- fake user counts, testimonials, uptime or popularity claims.

### Every tool introduction should state
- the task it performs;
- the accepted input or format;
- the output the user receives;
- an important limit or privacy boundary if relevant.

### Short tutorial structure
1. **Purpose:** one or two sentences describing the job.
2. **Before you start:** required input, file type, units, permissions or prerequisites.
3. **Steps:** a short numbered sequence using the actual UI labels.
4. **Example:** realistic input and the corresponding output.
5. **Options:** explain only the parameters users need to choose.
6. **Interpret the result:** describe fields, status, units or warnings.
7. **Limits and privacy:** state known boundaries plainly.
8. **Troubleshooting:** map common symptoms to a specific next step.

Do not repeat the marketing introduction in every guide. Write to the level of the intended user and preserve exact protocol, format, security and calculation terminology.

## 8. Forge Notes and blog editorial method

A blog post must solve a real technical question and stand on its own.

Each substantial article should include:
- a precise title that describes the technical outcome;
- a concise opening with the problem and audience;
- prerequisites and tested environment/version;
- reproducible commands, sample input and actual output;
- explanation of important parameters and edge cases;
- security, privacy or compatibility limits;
- links to authoritative sources;
- a date reviewed/updated when facts are version-sensitive;
- a relevant internal link to the tool that genuinely completes the task.

Reject thin rewrites, untested snippets, keyword stuffing, made-up benchmark numbers and generic AI filler. Use diagrams or screenshots when they clarify a workflow, not as decoration. Editorial pages should preserve Forge Notes' own typography and reading rhythm.

## 9. Accessibility, responsive behavior and QA

Default review widths for responsive web tools: **320, 360, 390 and 1440 CSS pixels**. Add tablet or product-specific sizes when needed.

Verify:
- no unintended horizontal page overflow;
- form controls have visible labels;
- headings are semantically ordered;
- one clear main landmark per page;
- keyboard-only operation and visible focus;
- tooltip/help content can be reached without hover;
- touch targets are comfortably usable;
- content remains legible at 200% zoom;
- color is not the only signal for status or selection;
- dialogs and drawers manage focus and dismissal correctly;
- long code, URLs, tables and translated strings wrap or scroll safely.

Do not claim manual browser acceptance from screenshot generation alone. Capture the actual environment, exact commit, viewport, test IDs and artifacts. Keep Production, Preview and local test status separate.

## 10. Prioritization and delivery loop

Use this loop for each product slice:

1. **Inventory:** read current handoff, source, issues, production baseline and last exact-head checks.
2. **Observe:** walk a realistic user task from homepage to result; record a screenshot or reproduction.
3. **Benchmark:** inspect two or three relevant competitors and identify a transferable pattern.
4. **Diagnose:** name the user's friction and the evidence; separate symptoms from root cause.
5. **Scope:** select one coherent change. Prefer a completed useful slice over a broad wishlist.
6. **Specify:** define visible behavior, non-goals, edge cases and acceptance tests before editing.
7. **Implement:** respect the site's current visual system and reuse proven local utilities.
8. **Verify:** lint, tests, typecheck/build, keyboard/responsive checks and targeted E2E.
9. **Release:** exact-head CI/Verify, Preview review, merge, exact-SHA deployment and Production smoke.
10. **Remember:** update the execution board, handoff, dated run log, screenshots and the single next action.

Prioritize by **user impact × frequency/evidence × severity**, then divide by implementation risk/cost. A security, data-loss, broken core task or accessibility blocker overrides cosmetic polish. One major product-code WIP at a time; independent docs/research can proceed without competing code branches.

## 11. Measurement discipline

Use behavioral and technical evidence when it answers a concrete product question:
- task completion and failure reproduction;
- time-to-first-success in a consented usability study;
- error/retry comprehension;
- keyboard and responsive defects;
- release smoke, route availability, console errors and regression tests.

Low-sample GSC, GA4 and AdSense data should not be repeatedly summarized. Keep them **monitor-only** until a meaningful observation window accumulates or a material incident justifies a decision. Never treat technical SEO crawl quality as organic growth or revenue evidence. Keep privacy consent intact.

## 12. Source references

- GitHub Primer: https://primer.github.io/design/
- Primer accessibility guidance: https://github.com/primer/design/blob/main/content/guides/accessibility/guidelines.mdx
- Primer typography: https://primer.github.io/design/foundations/typography/
- JetBrains UI tour: https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html
- JetBrains new UI and tool windows: https://www.jetbrains.com/help/idea/new-ui.html
- JetBrains appearance settings: https://www.jetbrains.com/help/idea/settings-appearance.html
- Abacus.AI Bot: https://bot.abacus.ai/
- Hoppscotch v2026.11.0: https://hoppscotch.com/releases/release-notes-v2026-11-0
- Bruno changelog: https://www.usebruno.com/changelog

Official competitor changelogs/releases rechecked on 2026-12-01 (Bruno v4.4.0; Hoppscotch v2026.11.1, with feature context from v2026.11.0). Re-check live releases and behavior before any future pricing, feature or compatibility decision.

## 13. Contextual output actions and copy/export acceptance (v1.1 addendum, 2026-11-30)

Developer tools are judged by how quickly users can act on a result. Put high-frequency actions next to the object they affect rather than adding a global toolbar.

- **Contextual placement:** place Copy body near the response body, Copy headers beside the headers disclosure, and collection actions beside the selected collection/folder/request. Keep global navigation for global tasks only.
- **Full-source semantics:** an action named Copy body copies the complete formatted response source, not merely the currently filtered/search-visible fragment. Preserve the same formatting and already-applied redaction used by the response viewer. Make partial-copy behavior explicit when it is intentionally offered.
- **Data boundaries:** a copy action is a deliberate local user action. It must not resend a request, cause an additional API/Relay call, mutate a collection or request-history record, or persist response data unless a separate product decision explicitly introduces that behavior.
- **Feedback and failure recovery:** show concise success feedback; when Clipboard API support is missing or permission is denied, explain how to select and copy manually. Do not crash, clear the result or hide the response.
- **Accessible control contract:** use visible text labels, semantic buttons, keyboard focus/Enter/Space, persistent focus indication, adequate contrast and at least 44px touch height for high-frequency actions. Let toolbars wrap/reflow at 320px instead of forcing horizontal scrolling.
- **Acceptance tests:** assert clipboard payload contents (including full output while search is active), complete headers, no extra network requests, no persistence side effects, permission-denied behavior, keyboard activation, 320/390/1440 geometry and light/dark screenshots where supported.
- **Keep copy and export distinct:** clipboard is for immediate reuse; download/export is for a named local artifact or portable project data. Do not use ambiguous labels such as Save when the action only copies text.

Reference patterns: [Hoppscotch response actions](https://github.com/hoppscotch/hoppscotch), [Postman response inspection](https://learning.postman.com/docs/use/send-requests/response-data/responses/), [JetBrains HTTP Client](https://www.jetbrains.com/help/idea/http-client-in-product-code-editor.html), and [GitHub Primer accessibility](https://github.com/primer/design/blob/main/content/guides/accessibility/guidelines.mdx).
## 14. Competitor pattern translation — product-specific, evidence-led

Use competitor research as a source of proven interaction patterns, not as a mandate to clone the same visual skin across products. Every adoption must solve a real user task and preserve the host site's information architecture, brand and performance constraints.

### Task-oriented homepages
- [Abacus AI Bot](https://bot.abacus.ai/) leads with a concrete task question, categorized task choices (for example Website, App, Game, Automate, Research), prompt examples and an actual session/output preview. Translate this as: put the user's job in the hero, give a small set of understandable task entry points, show a real tool/result example, and make the next action obvious. Avoid generic taglines without proof of what the tool does.
- Main DigDevBox keeps its five task groups (API, JSON, JWT, Conversion, Network), its full `/tools` catalogue, API Studio as the primary API flagship and API Debugger as the one-request fast path. Promote a tool only when it is stable, demonstrable and useful; do not create another duplicate Popular section.

### Mature developer-workbench structure
- [JetBrains IntelliJ UI](https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html) separates navigation, project/tool windows, editor, toolbar, context menus and status feedback. [Tool-window guidance](https://www.jetbrains.com/help/idea/tool-windows.html) uses a clear header/content model, named window controls and contextual actions. [Appearance settings](https://www.jetbrains.com/help/idea/settings-appearance.html) supports light/dark/high-contrast themes, adjustable typography and compact mode for small displays. Translate into stable sidebar/editor/result zones, contextual actions at the relevant pane, persistent state feedback, explicit theme controls and density responsive to viewport—not a literal clone of desktop IDE chrome.
- API Studio's Collections sidebar, Request editor, response result area and local Environment manager are the right product concepts. Keep the `Manage` entry 44px, keyboard-focusable and linked to its panel. Do not hide essential controls behind hover or assume users have a mouse.

### Design-system and accessibility
- [GitHub Primer](https://primer.github.io/design/) organizes design around foundations, patterns and components. [Primer interface guidelines](https://github.com/primer/design/blob/main/docs/content.md) call out accessibility, color, spacing, typography, responsive layout, empty/loading/error states, progressive disclosure and messaging. Translate into per-site tokens and reusable acceptance checks while keeping different product identities (color, typography and hero composition) separate.
- High-frequency controls need semantic names, keyboard operation, persistent visible focus, readable contrast and predictable 320/360/390/1440 geometry. Use 44px as the default touch target for primary/contextual controls; smaller controls are acceptable only when they are clearly secondary and remain keyboard accessible.

### API response workflow benchmarks
- [Postman response viewer](https://learning.postman.com/docs/use/send-requests/response-data/responses/) structures the response around body, headers, cookies, status, size, response time and test results, with search/filter and a way to re-evaluate tests without resending a request.
- [Hoppscotch](https://github.com/hoppscotch/hoppscotch) emphasizes response copy/download, headers and raw/preview modes for HTML, image, JSON and XML.
- API Studio's next-step priority is **diagnosis and safe reuse**: status, timing, size, searchable full body, assertions, headers, body/header copy, clear network errors, redacted history and local-only environment controls. Add body/response format preview or cookie inspection only after a concrete workflow need and security contract are written. Copy actions must not resend requests or persist response payloads.

### How to use the benchmark
1. Name the user task and current friction before proposing a visual or feature change.
2. Capture the existing UI at narrow and desktop widths; inspect both light and dark themes where supported.
3. Identify the smallest proven competitor pattern that solves the friction; map it to the product's own tokens and layout.
4. Implement one bounded change; test semantics, keyboard, focus, mobile reflow, privacy/network side effects and failure states.
5. Review screenshots before merge; verify the exact production host and commit after deploy. Record the pattern in this method only when it generalizes to the next site.


## 15. Touch-target changes must preserve container geometry

Raising a high-frequency control to a 44px touch target is necessary but does not end the responsive review. In a fixed-height mobile workbench, the control's vertical growth is borrowed from neighboring content unless the container is rebalanced.

- **Measure the adjacent region:** record the first/selected tree row, list root, status strip and primary toolbar against the parent scrollport at 320/360/390px. Check both horizontal document overflow and vertical content clipping; they are different failures.
- **Preserve the high-value control:** do not revert a needed 44px Manage/Send/Copy action simply because a neighboring tree becomes clipped. First reclaim unnecessary decorative spacing around the control; in the API Studio environment bar, reducing mobile top/bottom padding from 6px to 3px releases 6px while keeping the Manage button 44px high.
- **Avoid global compensation:** do not blindly enlarge a bounded sidebar if doing so steals too much space from the main editor. Prefer local spacing adjustments and verify the primary editor remains usable.
- **Keep real boundaries in assertions:** verify the first tree row or collection-root bottom is within the sidebar; verify the viewport has no horizontal overflow; verify the touch control height and visible focus ring. Do not weaken the failing boundary assertion to silence the test.
- **Assert sibling geometry, not only page overflow:** compare the bounding boxes of adjacent controls and visible metadata (for example Environment selector, Manage/Close action and variable count). Fail on intersecting rectangles or controls outside their parent. A page can have `scrollWidth === clientWidth` while two flex children visibly overlap because of shrink/min-content behavior.
- **Preserve secondary status text:** when a 44px action competes for a narrow row, move secondary counts/hints to a second row or a deliberate compact layout; do not truncate or hide status text to preserve a one-line toolbar. Keep the primary control obvious and the metadata readable.
- **Check collapsed and expanded states:** data import/export disclosures, OpenAPI preview and environment manager panels change the vertical content budget. Test the full state, not just the initial empty view.
- **Evidence:** capture screenshots at 320, 360, 390 and 1440px (light/dark when supported); record the exact check SHA. Re-run the custom-host smoke after merge when workbench code changes.



## 16. Final mobile environment-bar acceptance — 2026-11-30

The accepted API Studio Environment row at widths up to 420px uses one compact four-column grid:
1. Environment label;
2. flexible, shrinkable environment selector;
3. 44px Manage/Close action;
4. readable variable count.

Do not move the variable count to a second row in this fixed-height sidebar: that intermediate design removed horizontal collision but increased the vertical budget and clipped first-request/tree content at 320px and 390px. Do not shrink the 44px action or hide the count. Keep the toolbar on one row, let the selector absorb width pressure and assert sibling rectangles do not intersect or escape the parent.

The exact API Studio Verify for merged feature PR #351 passed 36/36 Chromium tests, including first-request 320px, data-tools disclosure 390px, keyboard activation and environment-row geometry at 320/360/390/1440. Record exact production evidence separately after post-merge custom-host smoke.


## 15. Responsive popovers and settings surfaces — measured geometry
- Treat page `scrollWidth` as necessary but insufficient. A fixed/absolute disclosure can extend beyond a mobile viewport without creating document-level horizontal scroll.
- For popovers, menus and dialogs, assert the actual rendered rectangle: `x >= 0`, `y >= 0`, `right <= viewportWidth`, `bottom <= viewportHeight`; include border and padding in the sizing model with `box-sizing: border-box`.
- Re-test the real interaction path at 320/360/390/1440px, including keyboard open/close, focus, selection state and destination navigation. Preserve 44px touch targets.
- Do not fix a horizontal popup defect by adding a second toolbar row to a fixed-height workbench if that steals vertical space from the first-request/tree area. Prefer viewport anchoring and a width that includes the full box model.
- Settings should group by user goal (e.g. Appearance, Data & privacy), explain where data stays/goes, and avoid new tracking, consent walls or network calls as incidental side effects. Each product keeps its own visual identity.


## 17. Site-local consent and settings acceptance — 2026-11-30

- Treat each site's consent manager and Settings as a product surface with its own state key, privacy disclosure and identity. Reuse interaction principles (44px primary touch targets, visible keyboard focus, non-blocking prompts, no-overlap/responsive geometry), not the markup, palette or storage mechanism.
- On mobile consent prompts, Accept and Reject must be equally clear and at least 44px high; a saved-state Privacy choices reopen control should also be 44px. At 320/360/390/640px the choices must wrap without overlap or page overflow.
- Preserve the original privacy boundary in tests: no analytics before affirmative consent, reject/withdrawal behavior and cookie deletion, noindex page suppression, and exact page-only payload constraints. Never include query strings, private IP lookup inputs/results, M3U8/MP4 stream URLs, playback content or tool payloads in analytics.
- Workspace Settings should offer grouped choices and a direct data/privacy explanation. Theme persistence must use the existing key; opening or changing Settings must not call a Relay or trigger tracking.
- Do not override product investment tiers: DigImg remains owner-gated; HOLD/FROZEN products receive critical fixes only. Record actual open settings surfaces and defer broad visual work when no priority reset exists.


## 18. Automation result attribution and long-term memory

Scheduled QA and product-execution tasks are evidence sources, not substitutes for the release pipeline. Keep these identities distinct:
- scheduler task ID / automation ID;
- scheduled run ID (`last_run.id`);
- surfaced result ID (`latest_result.run_id`);
- IDs mentioned inside the generated report, which may refer to an earlier result captured during an in-progress lookup;
- GitHub workflow run ID, PR head SHA, merge SHA, deployment SHA and Production smoke run ID.

Before using a scheduled result, query the live automation record and verify its recorded status, scheduled/start/completed timestamps, and that `last_run.id` matches `latest_result.run_id`. If a generated report quotes a different ID, preserve the discrepancy in the session log rather than silently attributing an old result to the new run.

Record each automation's actual task scope, test counts, commit/PR/issue references, viewport set, production-vs-preview boundary, failures, unknowns and output artifact. A successful task that tested one route or product does not prove all ten sites passed. A generic scheduler failure with no output is **no deliverable**, not a completed task. Never claim an automation ran a task merely because its prompt requested it.

Do not change automation IDs, schedules, enabled state, recurrence or timezone; do not manually rerun scheduled work unless explicitly requested. The live inventory, not stale copied lists, determines what is enabled. An absent task is not to be recreated without an explicit product decision.

## 19. Release evidence stages must remain separate

Use the sequence below and record each gate independently:
1. source/PR checks on the exact PR head;
2. PR Preview build and browser checks;
3. squash/merge SHA;
4. post-merge CI and Verify on the exact merge SHA;
5. independent Pages deployment completion and deployment SHA;
6. custom-host Production smoke against the exact deployed build;
7. real user journey on Production, with real network response and no mocked Relay;
8. optional operator/account/load/capacity acceptance, which may have separate owner authorization.

A green Verify is not a Production deployment. A Production route/empty-state smoke is not a real request journey. A mocked Relay E2E is not live Relay evidence. A technical SEO crawl is not search traffic, ranking, indexing or revenue evidence.

For every acceptance report record exact run IDs and SHAs. If a post-merge workflow cannot be retrieved, mark the downstream stage UNKNOWN and identify the next observable check; never infer success from a merged PR or from another run.


## 20. Cloudflare Pages CORS/CSP header source tracing

When a production crawl reports a wildcard CORS header or a CSP warning, classify the response layer before editing configuration:

- Cloudflare Pages `_headers` applies to static asset responses and can override Pages' default asset headers.
- Cloudflare Pages documentation lists `Access-Control-Allow-Origin: *` among default response headers served with static assets. The Main Production crawl artifact [#15403950352](https://github.com/yqh-core/dev-tools/actions/runs/46469660407/artifacts/15403950352) shows the wildcard on **260/260** crawled resources: 251 HTML, 5 CSS, 3 JS and 1 image/icon, all HTTP 200. This exact distribution strongly corroborates the Pages static-asset default rather than an app-authored CORS rule.
- `_headers` does not apply to responses generated by Pages Functions. API/Worker/function routes need their own response-header inspection.
- Cloudflare Response Header Transform Rules can add, set or remove visitor response headers; rules are ordered and later rules can override earlier changes. Use the Rules simulator/read-only account evidence to identify a matching rule rather than guessing.
- The crawl artifact confirms wildcard CORS on the static document/asset set, but did not exercise the dynamic `/api/apiproxy` Pages Function. Audit a Function response separately (including preflight/unsupported method where relevant), plus one final live document/JS/CSS/font/image response. Follow redirects and inspect the final response block; record exact URL path, resource class, header source and whether cross-origin access is required.
- Do not remove wildcard ACAO from all assets purely to improve a scanner score. Static Pages files are already public, while fonts/modules/integrations can have legitimate cross-origin loading requirements. A public HTML document and a credential-bearing Function response are different trust boundaries.
- Keep CORS and CSP findings separate. A CSP Report-Only browser observation does not prove the source of ACAO; a header policy change requires real flow compatibility and exact Production evidence.

References: [Cloudflare Pages Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/), [Pages Headers](https://developers.cloudflare.com/pages/configuration/headers/), [Response Header Transform Rules](https://developers.cloudflare.com/rules/transform/response-header-modification/).


## 21. Product version versus deployed build identity

Do not present a package version as a release version unless the product has an actual release/versioning policy and the displayed version is updated deliberately. A stale package version can look like a broken product marker and gives users no way to identify the deployed artifact.

For Cloudflare Pages-hosted products:
- Use the exact build SHA supplied by `CF_PAGES_COMMIT_SHA` as the deployment/build identity. Do not substitute the workflow event SHA, mutable branch name, guessed date or local placeholder.
- Display a short seven-character commit prefix only where it adds useful diagnostic value; expose the full 40-character SHA through an accessible name/title or an explicit diagnostics surface.
- Hide the build marker where no trustworthy build SHA is available (such as local development); do not show `unknown`, a stale package version or a fake build number.
- Keep package metadata separate from the displayed deployed-build identity. A build SHA is provenance, not a semantic version or a claim about feature stability.
- Acceptance: verify the marker against the exact Pages deployment SHA on Production, check the full-SHA accessible description, and confirm responsive behavior does not crowd the workspace header.

The API Studio implementation in PR #373 is the current reference pattern.

## 22. API Studio competitor translation and first-fold design (v1.11)

- Abacus.AI Bot: task-led visitor entry and visible progress. API Studio should expose first-use tasks Send a request, Organize endpoints and Test a response, while retaining the existing four-step Request → Response → Assertions → Collection run walkthrough. Label fixture data as illustrative; never invent usage counters.
- JetBrains: keep Collection navigation, request editor and response / runner result surfaces distinct. Improve status, panel hierarchy, keyboard focus and contextual actions without widening the fixed sidebar.
- GitHub Primer: typography, semantic colors, spacing, responsive layout, writing and accessibility are one system. Keep CSS tokens aligned with Naive UI overrides and test contrast.
- Postman: prioritize response status, elapsed time, size, headers, formatted / searchable body, assertions and clear transport / relay / upstream error handling before protocol breadth.
- Bruno: preserve the non-mutating OpenAPI refresh preview, explicit conflict choices and value-preservation guarantees. Contextual Collection / Environment actions are a later candidate.
- API Studio keeps its own navy base, violet primary, blue info and mint success semantics. Marketing is spacious; the workspace is dense; both should feel like one product family.
- Sources and implementation order: strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md.

## 23. Engineering execution efficiency (v1.11)

- Deliver one coherent user outcome, not one hosted workflow per small edit. Batch related implementation, tests and docs; run local fast feedback; push one final PR head.
- Keep one active product-code WIP. New PR heads supersede old PR checks; Main release checks are never cancelled.
- Use one PR CI + Verify pair per final head. Docs-only skip is allowed only through the conservative, tested classifier and job-level skip; unknown / mixed / renamed paths run full checks.
- Never add top-level path filters to required checks. Keep current required job IDs and confirm skipped required contexts are green / not Pending.
- Do not continuously poll GitHub. Review state at meaningful milestones; deployment polling targets exact SHA / check and retains bounded 10-second backoff.
- Retry only failed jobs where possible. Profile CI / Verify before sharing build artifacts.
- Detailed method: strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md.

## 22. API Studio first-use P1 — PR #377 (v1.12)

- Homepage states the HTTP API task directly and exposes Send a request, Organize requests and Test a response as first-fold actions. The existing task walkthrough remains sample-labelled and does not imply a live request.
- The primary CTA and hero accent coordinate with API Studio's violet workbench accent. The marketing first-fold canvas is light `#f8f8fc`; the default light workspace is `#f7f7fc`. Browser theme-color metadata matches those actual initial surfaces.
- The Settings control already existed. Its open / hover state, panel heading and browser-local preference explanation were refined; its 44px narrow-screen icon-first trigger retains an accessible name.
- PR #377 exact-head CI #46589115813, Verify #46589115806 and both Pages Preview checks passed. Preview screenshots were inspected at 320 / 390 / 1440.
- The first merged-SHA Production smoke #46591009655 failed one stale theme-color expectation (five other checks passed). PR #378 corrects this test-only assertion; corrected Production result is pending.
- Next product slice: response diagnosis / recovery, distinguishing transport failure, Relay refusal and upstream HTTP result; preserve deliberate Send, no auto-retry and current SSRF policy.

## 23. Engineering execution efficiency — second pass (v1.12)

- Extend the docs-only classifier to Main push events using the exact `before...after` compare. Require `refs/heads/main`, valid nonzero SHAs, an `ahead` compare, exact base / final commit identity and complete file list.
- Unknown, mixed, renamed, truncated or unavailable diff remains full CI / Verify. Manual dispatch always runs full checks. Existing required job IDs `ci` and `build` remain; no top-level path filters.
- Main Production smoke runs for deployable Main site files or changes to its own smoke / deployment-identity guard. Docs-only, API Studio-only and unrelated control-plane changes skip Main smoke; dedicated API Studio Production smoke remains.
- Incomplete Production file scope fails open. Exact ancestry, live build marker, CSP / response checks and bounded 10-second deployment polling remain.
- PR #379 implements the second pass and is merged at `7f776b2bf52a0bb66af52df62414d21d106129b2`. Exact-head CI / Verify and CoderKit / API Studio Preview checks passed. The merged Main Production behavior still requires its normal post-merge observation; do not infer it from PR Preview.
- PR #379 further narrows production crawl scope and adds exact-tree Main check reuse; preserve its fail-open fallback and full scheduled/manual nine-site audit.
- Full rules: `strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md`.


## 24. Collection Runner result recovery — PR #380 (v1.13)

Collection execution is a diagnose → edit → rerun workflow. A result is only useful if the user can get back to the exact saved request without losing the evidence.

- Every retained **PASS / FAIL / NOT SENT** result should expose a clear **Open request** action when its request still exists.
- Navigation reveals all collapsed ancestor folders, selects and focuses the exact tree row, and loads the existing request editor. It must not send, retry, alter the request or dismiss the run summary.
- A result can outlive its source request. If the request was deleted or otherwise removed, retain the historical result and show an explicit unavailable state rather than silently hiding the action or fabricating a replacement.
- Acceptance must cover nested folders, passing responses, assertion failures, preflight / missing-variable NOT SENT results, keyboard activation, a deleted request, unchanged result count, zero additional Relay calls, no credential leakage and narrow-screen geometry with a touch-sized control.
- Use a mocked Relay for deterministic browser regression. This proves navigation and UI behavior only, not live upstream behavior, Relay capacity or product Production deployment.
- The guide on collections and environments must explain how to review outcomes and reopen a request in direct, reproducible language.

PR #380 implements this slice; keep it marked in progress until exact-head automated checks, Preview and merge-SHA Production acceptance are all confirmed.


## 25. JSON Workspace tree inspector — Main product slice (2026-12-01)

The tree view should support inspection workflows, not merely display nested values.

- Preserve local JSON5 parsing and the existing JSONPath query pipeline. Do not create a second parser or claim full JSONPath filter/script support.
- Search object keys and primitive values, report an accurate match count, highlight matches and move between results. Activating a match reveals only its collapsed ancestor path.
- Show the selected node's JSONPath and formatted value with separate Copy path / Copy value actions and explicit clipboard feedback.
- Generate bracket notation for unusual object keys (dots, whitespace, quotes, brackets, backslashes and escaped control characters); use numeric bracket notation for array indexes.
- Provide keyboard tree navigation with role=tree/treeitem/group, aria-level / aria-expanded, roving focus, Arrow keys, Home / End and Enter / Space. The visible navigation order must respect collapsed branches.
- Expand all / Collapse all are explicit user actions. Keep the default tree shallow and do not render descendants of collapsed branches.
- Search, traversal and copying stay in-browser. Do not add network requests, analytics, cloud storage or automatic input sharing.
- Acceptance covers unusual-key JSONPath round-trips, search/no-match/next-previous, ancestor reveal, keyboard and ARIA semantics, copy feedback, expand/collapse, 320/390/1440 widths, light/dark themes, 5/10/20 KB fixtures and no new Relay calls.
- Tool copy must state that JSONPath uses the supported subset; filter and script expressions remain unsupported.


## 26. API Studio response inspector — interpretation before feature breadth (2026-12-01)

**Benchmark translated:** Postman's response lifecycle separates Body, Headers and Test Results, while JetBrains workbench patterns keep navigation, editing and result inspection as distinct surfaces. API Studio should adopt the useful hierarchy without copying desktop-only complexity or adding a protocol checklist.

- Keep the request outcome visible first: upstream status, elapsed time, URL and a precise displayed-body size label. The current body-size calculation is UTF-8 bytes of the complete formatted, redacted text shown by the viewer; it is not wire transfer size or upstream `Content-Length`.
- Present three explicit, keyboard-operable sections: **Body**, **Headers** and **Tests**. Body opens by default for each new response. Counts make the other result surfaces discoverable. Section changes are local view state and must never call the Relay or mutate the saved request.
- Normalize the upstream `Content-Type` for display decisions. Pretty-print only valid `application/json`, `text/json` and `+json` media types; preserve malformed JSON, missing media types and all other content as raw text. This is a conservative display heuristic, not a claim to support XML, YAML, HTML preview or binary decoding.
- Show response headers as original name/value pairs with case-insensitive search over both fields. Preserve source order, original spelling and full-copy behavior. Empty and no-match states must be distinct.
- Render every response body as escaped text in a text-only surface. Do not use `v-html`, iframe previews, remote content rendering, SVG embedding or script execution. Do not persist response bodies or headers into collection data, history, analytics or backups.
- Keep assertion output in Tests. Separate request/Relay failures from a valid upstream HTTP response; preserve existing manual-only retry behavior. A successful Relay envelope carrying upstream 404/503 remains a response.
- Automated acceptance covers JSON and vendor `+json`, plain text containing JSON-looking characters, malformed JSON, missing Content-Type, HTML/script text, empty body, case-insensitive header search, no extra Relay calls while switching sections, 320/390/1440 widths, 44px controls and keyboard activation.
- The first-request guide explains MIME handling, header search, assertion results, text-only rendering and the displayed-byte distinction in plain language. Never call formatted display bytes “wire size”.
- Do not add “Save as example” until response retention, credential redaction, backup export and user deletion semantics are specified. Do not expand API protocol coverage until usage evidence identifies a real need.

**Implementation status:** branch `feat/api-studio-response-inspector` is prepared from Main `00e52c5adc1ffe5884b2e5e2acce350257f1a0ad`. Exact-head CI/Verify, API Studio Preview and merge-SHA Production smoke remain required before calling this slice shipped.

## 27. API Studio response inspection — keyboard, MIME and mixed-result acceptance (2026-12-01)

- Use the WAI-ARIA Tabs pattern for Body / Headers / Tests: one tablist, three tab buttons and three associated tabpanel elements. Keep stable aria-controls / aria-labelledby IDs, aria-selected, one active tab in the page tab sequence (tabindex=0) and inactive tabs at -1.
- These panels are local and switch without latency, so use automatic activation: Left / Right arrows wrap and move focus + selection; Home / End jump to the first / last tab. Keep a visible focus indicator.
- Pretty-print only application/json and application/*+json. Keep text/*+json, legacy text/json, missing media types and malformed JSON as raw escaped text.
- Test a single response with a mixture of passing and failing assertions. The Tests tab must show passed/total and each PASS/FAIL row. A collection-run summary alone does not cover the single-response result surface.
- Independent-site and Main-hosted API Studio E2E suites must both follow the new user flow and explicitly open Tests before reading a single-request report.
- Browser acceptance must include no-match search and recovery, arrow-key wrap, Home / End, 320/390/1440 layouts and no extra Relay calls when switching sections.

Sources checked 2026-12-01: WAI-ARIA APG Tabs Pattern and automatic-activation example; RFC 6839 and the IANA +json structured-syntax suffix registry.

## 2026-12-02 API Studio Collection Run History first-screen correction

Collection Run History is a secondary workflow but an important post-task action. Keep it above the request editor/Runner report once history exists, so users can reopen earlier runs without searching below a long response or test report. Hide the disclosure before the first completed run. Its label must say browser-local, with concise privacy guidance; inspection, filtering, export and deletion never trigger Relay. Test first-viewport visibility at desktop/mobile sizes and after reload.


## 2026-12-02 Crontab Generator — task-led redesign and schedule preview

### Competitor evidence and translation

- Crontab.guru keeps the core interaction focused: one expression editor, immediate plain-language feedback and a low-friction copy action. Its compactness is worth preserving.
- Crontab.io expands the task flow with common presets, the next five run times, IANA time-zone selection, a field reference, examples and FAQs. Adopt the useful task sequence, not its broad directory/SEO sprawl or unverified claims.
- VibeFather is a useful visual benchmark for strong hierarchy, curated discovery, visible live output, restrained accent use and clear detail sections. It is a template marketplace, not a cron-tool functional competitor; transfer its presentation discipline, not its dark skin or marketplace structure.
- The tool keeps DigDevBox's existing design language and uses a focused workbench: expression first, compact presets, a collapsed field editor that round-trips back to the expression, immediate validity/meaning, five field cards, next-five schedule list, searchable IANA time zone and concise syntax notes. Advanced display switches stay collapsed below the main task. Mobile layout collapses to two-column field cards and stacked controls.

### Candidate implementation behavior

- The default contract is standard five-field Unix cron: minute, hour, day-of-month, month and day-of-week. The editor accepts numeric values, English month/day names, lists, inclusive ranges and positive steps; Sunday accepts 0 or 7. It preserves @hourly, @daily, @midnight, @weekly, @monthly, @yearly, @annually and @reboot. @reboot is explicitly event-based and has no wall-clock preview.
- Six-field seconds syntax is intentionally out of scope rather than silently mixed into the five-field editor. Quartz/Spring and AWS EventBridge use other formats; GitHub Actions also uses five fields but runs in UTC with platform-specific limits. Never imply that one cron dialect is portable to every scheduler.
- Day-of-month/day-of-week matching follows common Unix OR semantics when both fields are restricted. This rule is explained beside the syntax reference and in both language guides.
- Next-five calculations use IANA time-zone data via the browser Intl API. Nonexistent spring-forward wall times are skipped; ambiguous fall-back wall times can map to two UTC instants. The interface explicitly says that actual daemon behavior is host-implementation-specific and that selecting a zone changes preview only.
- Parsing and preview are browser-local. No expression is uploaded, no scheduler is configured, and no job is executed.
- EN/ZH UI labels and guides now agree with tested behavior. The copy is concise, technically explicit and avoids claiming server execution or universal DST guarantees.

Research references: [Crontab.guru](https://crontab.guru/), [Crontab.io](https://crontab.io/), [CronToolkit](https://crontoolkit.com/), [VibeFather](https://vibefather.ai/), [cRonstrue](https://github.com/bradymholt/cronstrue), [cron-parser](https://www.npmjs.com/package/cron-parser).

### Acceptance evidence required

- Deterministic unit tests for five-field parsing, lists/ranges/steps, month/day names, supported macros and @reboot behavior, field bounds, six-field rejection, Sunday 0/7, DOM/DOW OR semantics, next-five UTC output, DST spring-forward/fall-back, and impossible calendar dates.
- Desktop/mobile Playwright task flow: presets → inspect meaning → edit minute/hour fields and round-trip the expression → change IANA zone → verify five upcoming rows → month/day aliases → @reboot event mode → invalid six-field expression → recovery. Check keyboard focus, 320/360/390/1440 px overflow, and confirm neither Relay nor expression-bearing requests occur.
- Production route smoke checks HTTP 200, canonical URL, H1/title, indexable state, five-field grammar, next-five preview copy and an accurate meta description. EN/ZH browser journeys verify the actual interactive panel and translated natural-language summary.
- cRonstrue is used only for natural-language descriptions; its upstream documentation states that it does not calculate the next occurrence. A maintained alternative, cron-parser, documents IANA time-zone and DST-aware iterator APIs. It was evaluated but not added as a runtime dependency for this deliberately narrow five-field implementation; if additional dialects or scheduler-specific guarantees are required, replace the custom bounded evaluator with cron-parser rather than extending it ad hoc. Until then, keep deterministic DST fixtures and the 40-year search bound.


### Competitor evidence refinement — 2026-12-02
Postman v12's official documentation now explicitly describes the Inherited selector section, Edit in Parent, generated auth placement preview, and the fact that generated auth headers/query parameters are not stored as ordinary request fields. Bruno v4.4.0 (2026-11-24) specifically improved nested-folder auth inheritance and No Auth correctness. Those are now direct regression criteria: nearest-Folder wins, No Auth breaks the chain, and the stored request remains free of inherited auth. Bruno's value-preserving OpenAPI Sync remains a separate follow-on capability; don't claim it is implemented by PR #409.

References:
- https://learning.postman.com/latest-v-12/docs/use/send-requests/authorization/specifying-authorization-details
- https://www.usebruno.com/changelog
- https://github.com/hoppscotch/hoppscotch/releases
