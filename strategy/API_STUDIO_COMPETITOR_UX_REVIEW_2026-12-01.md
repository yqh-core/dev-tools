## Implementation checkpoint — Collection / Folder / Request authentication (#409, 2026-12-02)

The Postman v12 pattern has now been translated into the current API Studio candidate rather than left as a visual reference:
- Effective auth source resolves Collection → nearest Folder → Request override.
- The request editor identifies the inherited source; it offers **Edit parent**, **Override for this request**, **Use inherited auth** and explicit No Auth.
- Bruno's collection auth idea is adapted to local Collection/Folder profiles; OpenAPI synchronization must remain value-preserving and non-destructive.
- JetBrains' scratch-vs-durable distinction is reflected in the persistence boundary: resolved parent credentials exist only in explicit execution snapshots.
- Hoppscotch reliability/portability influences fail-closed import behavior, v1–v3 backup restore and zero-passive-network requirements.

PR #409 implements the source model, Postman v2.1 tree import/export, backup v4, Runner, single Send, editor and unit/browser tests. Its exact final-head CI/Verify/Pages status must be read from the live PR before calling it accepted. A production smoke on `apistudio.digdevbox.com` is required after merge. No hosted vault, team sync, OAuth, gRPC or protocol-parity claim is added.

---

---

## API Studio next-step decision — 2026-12-02 portfolio reconciliation

The previous Run History feature has been delivered, merged and Production accepted (PR #403/#405; #46881675429, 8/8 desktop/mobile). Node 24 Actions migration is also complete (PR #406); Crontab Generator is live (PR #407). Do not repeat these tasks.

Next is the Collection / Folder / Request authentication-inheritance P1 in issue #303. Source-level findings and file locations were added to #303: request-only auth storage, root/folder auth missing, unsafe unsupported-auth warning fallthrough, backup v3 limitation, passive readiness constructing an auth payload, and Runner/page independently sourcing request auth. The product candidate must solve all these together before calling inheritance shipped.

Competitor pattern references remain workflow-specific: Postman v12 visible inherited-source + Edit in Parent/override; Bruno v4.4.0 collection auth + value-preserving OpenAPI sync; JetBrains scratch-vs-saved request distinction; Hoppscotch reliability/recovery. Do not add hosted-vault/team-parity claims. The API Studio navy/mint visual identity remains established; this next phase is primarily functional and interaction architecture, not another decoration-only homepage pass.

---

## Current API Studio product decision — 2026-12-02

The next work is a functional task-completion improvement, not another visual-only homepage cycle. The independent API Studio home and navy/mint workbench direction already exist; preserve that product identity.

### Current competitor translation
- **Postman v12:** Collection / Folder / Request auth inheritance with visible inherited-source state, explicit child override and Edit in Parent. Transfer the user-facing hierarchy, not hosted account/team/vault requirements. Official docs: https://learning.postman.com/docs/use/send-requests/authorization/specifying-authorization-details/.
- **Bruno v4.4.0 (2026-11-24):** collection-level auth and value-preserving OpenAPI sync, with contextual actions and stronger sensitive-field cues. Translate to local parent auth profiles and non-destructive sync; do not claim localStorage is an encrypted secret vault. Official changelog: https://www.usebruno.com/changelog.
- **Hoppscotch v2026.11.1 (2026-11-30):** the latest patch is reliability/recovery-oriented for self-hosted SPA and desktop connections. Reliability and portability remain competitive qualities. Official releases: https://github.com/hoppscotch/hoppscotch/releases.
- **JetBrains HTTP Client:** distinguish scratch requests from durable saved requests and link executions to response history; adapt only where it reduces a reproduced task cost, especially on mobile.

### Issue #303 P1 acceptance contract
One pure `resolveEffectiveAuth(tree, requestId)` resolves Request override → nearest Folder → Collection → No Auth. A request can explicitly choose No Auth to break inheritance. Existing saved requests lacking `authMode` retain request-local legacy behavior; newly created requests can default to inherit. Imported omitted auth is different from unsupported declared auth: the latter must fail closed and never inherit a parent credential. Preserve root/folder/request profiles in Postman v2.1 and backup migration.

Use the same resolver for editor source, readiness, Send, Runner, diagnostics and redaction. Passive navigation/edit/preview/readiness/import/history must not call Relay or materialize auth-bearing headers/query parameters. Only explicit Send/Run builds the outbound payload. Test nested inheritance, overrides, migration, unsupported imports, reparenting, collisions and 390×844 / 1440×900.

---

---

## Competitor review refresh — 2026-12-02

This is a workflow benchmark, not a feature-count contest.

### Official competitor updates

- **Bruno v4.4.0 (2026-11-24):** value-preserving OpenAPI sync, collection-level authentication setup, contextual actions for specs, right-click selection-to-environment-variable, clearer sensitive-field handling and smoother high-iteration Collection Runner behavior. Translate the safe parts into API Studio's non-mutating refresh preview and explicit conflict resolution. Do not imply browser local storage is an encrypted secret vault. Official changelog: https://www.usebruno.com/changelog
- **Hoppscotch 2026.11.1 (2026-11-30):** latest listed release is a reliability patch for self-hosted SPA fallback and desktop connection recovery, not a new feature wave. Its 2026.11.0 release added workspace/team extensibility. Reliability, recoverability and deployment operability are competitive quality—not a reason to copy account/team complexity. Official releases: https://github.com/hoppscotch/hoppscotch/releases
- **Postman API Client:** broad benchmark for multi-protocol requests, authentication, collections/environments, pre/post JavaScript scripting and response inspection. Borrow the response-diagnosis information hierarchy, not its whole account/team/monitoring platform. Official overview: https://www.postman.com/product/api-client/
- **JetBrains HTTP Client:** differentiates transient scratch requests from durable physical `.http` files, links executions to response output/history, and offers environment-aware run configurations. Transfer the distinction between experiment, durable request and execution result; do not copy desktop docking complexity into mobile. Official docs: https://www.jetbrains.com/help/idea/http-client-in-product-code-editor.html

### API Studio Collection Run History — current product translation (2026-12-02)

- Postman's collection-run history is a workflow benchmark for timestamps, outcome counts, filters and reopening results. API Studio's local-first translation deliberately avoids hosted/team history.
- PR #396 now validates the complete user journey on the independent /app/ product surface; it is merged test-only at Main 79715b7.
- Issue #397 implements the next missing lifecycle step: browser-local, bounded run metadata; safe status/method/time/outcome summaries; read-only reopen and filter; explicit Run is the only action that sends requests. Deletion and storage-failure feedback are first-class.
- Keep single-request history distinct from Collection Run History. Use a separate versioned schema. Do not persist URL/query/header/body/response/script/environment values or raw errors. A browser-local record is not an encrypted vault and is not synced across devices.
- The candidate includes the bounded store and integrated desktop/mobile E2E. The previous exact head passed CI and Main/API Studio builds but exposed one usability/acceptance gap: the history entry sat below a long Runner report and was not visible in the first viewport. The current correction moves it to the editor top after the first saved run, hides it before then and asserts first-screen visibility plus a real click. The newest exact PR head still needs its own CI / Verify / Preview; no merge or Production acceptance is claimed.

### Product application

- API Studio remains the independent flagship at https://apistudio.digdevbox.com. Shipped response-inspection behavior includes Body / Headers / Tests, keyboard-accessible tabs, strict application JSON formatting, text-only safe rendering, header/body search and local-only response-section navigation.
- Next P2 is a complete user path: first explicit request → save/organize → reuse an environment → run the collection in order → understand an assertion failure or NOT SENT item → recover manually without silent resend.
- Reuse existing Collection Runner and OpenAPI-refresh behavior first. Add a bounded feature only when a reproducible friction case is captured in a task fixture and automated regression.
- Preserve no-account/local-first behavior, explicit-send-only network activity, safe text display, redaction, backup compatibility and Relay owner gates. Masking does not equal encryption.
- Do not claim user-study findings, adoption, uptime, protocol parity or commercial lift without measured evidence.

## Release outcome and next focus — 2026-12-01

API Studio response-inspector PR #385 is merged at Main 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad from exact tested head 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac. Production smoke #46672857734 passed 6/6; Main post-deploy smoke #46672857707 and nine-site technical crawl / quality gate #46672857754 succeeded.

Shipped response behavior includes Body / Headers / Tests, WAI-ARIA tabs with roving focus and arrow/Home/End navigation, strict application/json and application/*+json formatting, raw escaped text for text +json / legacy text/json / missing MIME / malformed JSON, searchable key/value headers, per-assertion PASS/FAIL and no extra Relay request when switching sections. This is release acceptance, not a claim of full competitor parity or a complete user study.

Continue translating competitor patterns into product-specific improvements:
- **Abacus.AI Bot:** task-led entry, concrete examples and visible progress/result; retain Send / Organize / Test entry and illustrative-data disclosure. No fake counters.
- **JetBrains:** distinguish collection navigation, request editing and response/Runner output; contextual actions and keyboard paths should be discoverable. Avoid desktop docking complexity on mobile.
- **GitHub Primer:** semantic hierarchy, design tokens, visible labels, focus states and clear status.
- **Postman:** response comprehension across status, time, body, headers and test results. Its current response docs use key/value Headers and a Test Results surface with passed/total counts; adopt the information hierarchy, not every feature.
- **Bruno:** the current v4.4.0 changelog (24 Nov 2026) highlights value-preserving OpenAPI sync and contextual actions. Preserve API Studio's non-mutating refresh preview and explicit conflict choices.
- Do not chase protocol breadth, account/team parity or features without a reproduced user need.

Next API Studio work should be chosen from reproducible first-use, response-comprehension, collection/environment or Runner recovery friction in Issue #303. The immediate portfolio WIP is Main Unit Converter PR #388, not a second API Studio code branch.

Official references checked 2026-12-01:
- Postman response structure: https://learning.postman.com/docs/use/send-requests/response-data/responses/
- Bruno changelog: https://www.usebruno.com/changelog
- GitHub Primer: https://primer.style/
- JetBrains tool windows: https://www.jetbrains.com/help/idea/tool-windows.html
- Abacus.AI Bot: https://bot.abacus.ai/

---

# API Studio competitor UX review and product direction — 2026-12-01

**Product:** API Studio — by DigDevBox  
**Production host:** https://apistudio.digdevbox.com  
**Role:** independent tenth product and flagship API workspace.  
**Research date:** 2026-12-01; official competitor material checked on this date.

## Product position

API Studio should be a browser-first HTTP API workbench: open quickly, create one deliberate request without an account or install, inspect the actual response, then grow into collections, environments, assertions and repeatable runs. Do not attempt to match every feature of Postman / Bruno / Hoppscotch or imply team collaboration, hosted secrets, encrypted localStorage, universal protocol coverage or full Postman compatibility.

## Competitor patterns to translate

### Abacus.AI Bot — task-led entry and visible progress

Official reference: https://bot.abacus.ai/

Observed: the first screen frames the visitor's task, offers concrete task choices and examples, and shows a real-looking sequence from work in progress to a completed output.

API Studio translation: make the three first-use tasks obvious: Send a request, Organize endpoints, Test a response. Keep the existing four-step Request → Response → Assertions → Collection run walkthrough; label fixture data as illustrative and never imply a live request. Do not invent usage counters, popularity or benchmarks.

### JetBrains — professional workbench composition

Official UI guide: https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html
Tool windows: https://www.jetbrains.com/help/idea/tool-windows.html

Observed: navigation, tool windows, editor, toolbar, context actions and status are distinct; secondary windows dock / resize / hide; keyboard paths and progress remain discoverable.

API Studio translation: keep Collection tree as navigation, request editor as the main work area and response / runner output as result surfaces. Improve panel hierarchy, accessible status, keyboard focus and contextual actions. Do not widen the fixed sidebar to solve clipped labels.

### GitHub Primer — cohesive foundations and accessibility

Official design system: https://primer.style/

Observed: typography, semantic colors, spacing, responsive layout, writing, navigation, progressive disclosure and status behavior form one system.

API Studio translation: keep semantic color roles, visible labels, focus states and contrast. CSS tokens and Naive UI overrides must stay aligned. Color must reinforce status, not be its only signal.

### Postman — response interpretation

Official API Client overview: https://www.postman.com/product/api-client/

Observed: response status, time, size, formatting, search, syntax, headers, collections, environments, auth and scripts sit in one request lifecycle.

API Studio translation: prioritize diagnosis—status, elapsed time, response size, headers, searchable formatted body, assertions and understandable transport / relay / upstream errors. Do not add protocol breadth only to match a feature list.

### Bruno — focused workflows and OpenAPI synchronization

Official changelog: https://www.usebruno.com/changelog

Bruno v4.4.0 (2026-11-24) documents value-preserving OpenAPI sync, collection/folder invalid-request counts, contextual spec actions, multi-select environment actions and clearer sensitive-field handling.

API Studio translation: preserve current non-mutating OpenAPI refresh preview, explicit conflict choices and full readiness diagnostics. Later candidates are contextual Collection / Environment actions and faster recovery from request setup errors. Re-read the script support matrix before any pm.* changes; masking is not encryption.

## Runner recovery benchmark and current implementation — 2026-12-01

Postman's official Collection Runner guidance documents opening a request from its result and separating runtime errors from failed user assertions. This is a concrete workflow benchmark, not a reason to copy Postman's account/team model.

API Studio implementation slice **PR #380**:
- Adds **Open request** to retained PASS / FAIL / NOT SENT result details.
- Expands every collapsed ancestor folder, selects and focuses the exact saved request, then loads it into the existing editor.
- Does not Send, retry, clear the report, mutate the request or discard its historical result.
- If the request no longer exists in the collection, retains the historical run result and states that the request is unavailable.
- Automated acceptance uses a mocked Relay with a nested two-folder fixture, a passing request, an assertion failure, a missing-variable NOT SENT case, keyboard activation, zero additional Relay calls, delete-after-run behavior and a 390px viewport check.

PR #380 merged at Main `e89d5613f6d6c522f947f0c177d6ce223225b366`. Exact-head CI / Verify and both Preview checks passed. Its merge-SHA Production smoke #46613720311 waited for the exact Pages deployment and passed 6/6 Chromium tests, including the explicit first-request journey. A mocked Relay feature test is still not live Relay capacity evidence.

**Next Runner improvement:** PR #382 implements All / Failed / Not sent filters and allow-listed error-origin labels for local preflight, browser/network-to-Relay, Relay HTTP, unreadable Relay response, script/test and response assertion failures. Retryability is advisory and manual only; no collection auto-replay. Keep the report immutable while the saved request is edited. Consider browser-local run history only after defining retention, storage caps, deletion and credential-redaction rules.

Official Postman references:
- https://learning.postman.com/docs/tests-and-scripts/running-collections/intro-to-collection-runs
- https://learning.postman.com/docs/tests-and-scripts/running-collections/intro-to-collection-runs/debug-run-results

## Current API Studio strengths

- Independent public home, /app/ workspace and five task guides.
- Task-led hero, sample workbench preview and interactive four-step walkthrough.
- Collections / folders, environments, HTTP request editor, authentication, scripts and assertions, Collection Runner.
- Postman v2.1 import/export subset and OpenAPI 3.x import / refresh preview.
- Local-only request readiness with full accessible reasons.
- Exact Cloudflare build SHA shown as build identity.
- Production first-request proof on PR #371: one deliberate GET to https://example.com/ returned HTTP 200 in 16 ms via one Relay call, no automatic retry, with 390 / 1440 layout checks.
- PR #376 synced the production test with the visible Setup badge; it merged at Main 49c8153 after exact-head CI / Verify and both Preview checks passed.

## Historical first-fold gaps — closed in PR #377

1. Hero headline is memorable but does not name the HTTP API task quickly enough.
2. First-fold visitors should jump directly to Send, Organize or Test rather than infer the next step from the walkthrough.
3. Marketing index theme-color is light (#f8f8fc) while actual first paint is dark navy (#08111d). Workspace defaults to light but its theme-color is #101923; both should reflect the actual initial surface.
4. Settings gear exists in WorkspaceShell.vue but CSS currently hides it. Reveal it on desktop and make it an accessible icon-first 44px control on narrow screens.
5. Marketing CTA accent is mint while workspace primary accent is violet. Establish one semantic family: navy base, violet/lavender primary action, blue information and mint success; do not impose it on other portfolio products.

## Shipped first-fold batch — PR #377

- Make the hero explicit about sending HTTP API requests and understanding responses.
- Add three visible, accessible task shortcuts linked to /docs/first-request/, /docs/collections/ and /docs/scripts-and-assertions/.
- Preserve existing sample-data disclaimers and guided demo; do not add fake live counters.
- Align marketing theme-color with #08111d and workspace theme-color with default light #f7f7fc.
- Show Settings icon on desktop; on <=520px use an icon-first 44px control with an accessible name.
- Add unit and browser assertions; inspect 320 / 390 / 1440 layouts and keyboard behavior.
- Do not change Relay, SSRF, request execution, storage keys, analytics or Cloudflare settings.

## Longer roadmap

| Priority | Outcome | Acceptance |
|---|---|---|
| P1 | Homepage task entry + Settings chrome | 320 / 390 / 1440 screenshots, accessible links, correct theme metadata, no overflow |
| P1 | Response inspector hierarchy | Body / Headers / Tests, MIME-aware text formatting, searchable response headers, accurate displayed-byte label, responsive/keyboard behavior and zero extra requests |
| P2 | Collection / Environment contextual actions | keyboard/context menu, destructive confirmation, no silent data loss |
| P2 | Runner result recovery and report navigation | PR #380 shipped exact request navigation and passed merge-SHA Production smoke 6/6. PR #382 adds outcome filters and safe error-origin diagnostics; require its exact-head checks and Production acceptance before calling the slice complete |
| P2 | Onboarding and task guides | reproducible examples and common failure mapping |
| P3 | Team sync / hosted secrets / collaboration | only after backend, product and security design |
| HOLD | GraphQL / gRPC / WebSocket / MQTT | not current differentiator; require evidence and explicit transport model |

## Official sources checked

- Abacus AI Bot: https://bot.abacus.ai/
- JetBrains IntelliJ IDEA UI / tool windows: https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html and https://www.jetbrains.com/help/idea/tool-windows.html
- GitHub Primer: https://primer.style/
- Postman API Client: https://www.postman.com/product/api-client/
- Bruno changelog: https://www.usebruno.com/changelog

## Response inspector hierarchy — implementation batch (2026-12-01)

**Product gap confirmed against current Main:** the workspace already returns the correct upstream status and timing, formats JSON-like bodies, searches/copies the body, exposes response headers and displays assertion outcomes. The remaining friction is the dense presentation: headers are hidden inside a disclosure containing raw JSON, and response-body formatting does not use the upstream media type.

**Bounded implementation on `feat/api-studio-response-inspector`:**
- Separate response interpretation into **Body / Headers / Tests**, with counts, active state and keyboard-sized controls. The request outcome and manual retry remain outside the section switcher.
- Pretty-print only valid JSON when `Content-Type` is `application/json`, `text/json` or a `+json` media type. Missing or non-JSON types and malformed JSON remain raw text.
- Present headers as readable name/value rows. Search is case-insensitive across both names and values while retaining original order and casing.
- Label size as displayed UTF-8 text bytes, not transfer size. Keep the complete body copy independent of the active search filter.
- Render HTML, SVG and script bodies as escaped text only. No previews, remote embeds, script execution, Relay changes, response persistence or auto-save.
- Test JSON, vendor JSON, plain text that looks like JSON, malformed/missing content type, HTML-as-text, empty bodies, keyboard controls, 320/390/1440 layouts and zero Relay calls when navigating between sections.

**Release truth:** source and documentation changes are prepared on the branch; no test, Preview or Production acceptance is claimed until the exact final PR head and merge SHA are verified.


## Source-checked benchmark details — 2026-12-01

The current official Postman response documentation was rechecked on 2026-12-01:
https://learning.postman.com/docs/use/send-requests/response-data/responses/

- Postman's response viewer separates the Body and Headers views and exposes test results, network information, response size and response time. Its Body view includes a detected data type, search and filtering; the Headers view presents key/value pairs; the test-results header reports passed versus total.
- Postman also supports refreshing assertion results against the already-received response without sending the request again. This is a useful distinction: inspecting or re-running local assertions should not repeat a potentially state-changing API request.
- API Studio's bounded implementation uses **Body / Headers / Tests**, with no extra network request when navigating sections. It keeps the status/time context visible, searches body text and header names/values, and retains existing assertion output. Cookie inspection, rich data previews, AI visualization, response example saving and binary decoding are not part of this batch.

The current IntelliJ IDEA 2026.3 official tool-window guidance was also checked on 2026-12-01:
https://www.jetbrains.com/help/idea/tool-windows.html
https://www.jetbrains.com/help/idea/manipulating-the-tool-windows.html

- Mature IDE workbenches separate the editor from task-specific tool windows; each panel has a header/content area, optional toolbar and tabs/dropdown views. Tool windows can be moved, resized, hidden, detached and arranged for widescreen use.
- Translation for this browser product: request editing and response inspection should have distinct visual hierarchy; the response should expose a small set of predictable result sections and preserve the request workspace. Do not imitate floating desktop panels or add docking complexity to a compact browser app. Mobile uses a simple, reflowing section control rather than IDE-style docks.

The benchmark informs interaction hierarchy, not a marketing claim of feature parity.

## Accessibility and media-type refinement — sources checked 2026-12-01

- WAI-ARIA APG defines tabs as tablist / tab / tabpanel, with arrow-key navigation, Home / End, roving focus, aria-selected, aria-controls and aria-labelledby. Its automatic-activation example recommends activation on focus where associated panels display instantly. API Studio's local response panels are immediate, so automatic activation is suitable:
  - https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
  - https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
- RFC 6839 defines the +json structured syntax suffix for media types whose representation follows JSON. API Studio deliberately applies a narrower display policy: format application/json and application/*+json; leave text/*+json, missing content types and malformed JSON as raw text:
  - https://www.rfc-editor.org/rfc/rfc6839.html
  - https://www.iana.org/assignments/media-type-structured-suffix
- Postman's current response viewer separates Body, Headers and Test Results and presents key/value headers and passed/total counts. API Studio adopts this task hierarchy, not cookies, AI visualizations, previews or feature breadth:
  - https://learning.postman.com/docs/use/send-requests/response-data/responses/

This makes keyboard navigation part of the feature and requires both Main-hosted and independent-site E2E suites to select Tests before inspecting single-request assertion output.
## Collection Run History and workflow differentiation — 2026-12-02

### Competitor patterns confirmed from current official documentation

- **Postman** separates request History from collection Runs. Collection Run History captures run metadata (start time/source/duration, request/test counts and pass/fail/skipped outcomes) and supports filtering, report review and deletion. The full workflow is integrated with manual, scheduled and CLI runs; its broader team/report features are not required for a lightweight browser-first product. Sources: https://learning.postman.com/latest-v-12/docs/tests-and-scripts/running-collections/intro-to-collection-runs/view-run-history and https://learning.postman.com/docs/collections/running-collections/intro-to-collection-runs/
- **Bruno** emphasizes Git-native plain-text collections and local-first workflows. This supports API Studio’s local-first positioning, but it does not justify implying that browser localStorage is encrypted or Git-synchronized. Source: https://www.usebruno.com/
- **Insomnia** provides collection/folder/environment organization, request chaining, pre-request and after-response scripts, tests and CLI automation. Its broader protocol and team scope is a useful longer-term benchmark, not a reason to expand the current release without clear product demand. Sources: https://docs.insomnia.rest/insomnia/requests and https://insomnia.rest/features/api-testing
- **Postman response inspection** remains a strong hierarchy benchmark: response Body, Headers and test results are distinct inspection tasks. API Studio’s current Body / Headers / Tests approach is directionally aligned. Source: https://learning.postman.com/docs/use/send-requests/response-data/responses/

### Product decisions

1. **Keep request history and Collection Run History distinct.** Request history represents individual sent requests and necessarily has a separate privacy contract; Collection Run History is a bounded summary of an ordered collection run. Do not merge their data stores or silently persist full requests in the run summary.
2. **Keep history read-only.** Users may inspect, filter, export or delete a prior run. These actions must never dispatch Relay traffic, mutate the collection or auto-run. A new execution remains an explicit, visible Run action.
3. **Keep the browser-local scope honest.** Describe this as local browser history, not encrypted history, a secure vault, cloud backup or team synchronization. Redact labels and diagnostic fields defensively; never persist URL/query/header/body/script/environment values.
4. **Make diagnosis actionable.** Each request summary should expose outcome, HTTP status when available, elapsed time and a small allow-listed diagnostic category. Avoid raw error dumps. Link back to a current saved request only when the user explicitly chooses to open it, and state that it will not be sent.
5. **Preserve the visual language already established by the product.** History should read as a secondary diagnostic surface inside the navy workspace with clear grouping and compact status hierarchy, not as a second dashboard. Responsive controls remain touch-sized and should not force horizontal scrolling.

### Prioritized competitive roadmap

- **P0 — this release:** metadata-only local Collection Run History, bounded retention/serialization, reload persistence, read-only filters/export/delete, zero Relay traffic from history actions, quota failure recovery.
- **P1 — core workflow polish:** collection/folder keyboard and contextual actions; clear environment scoping and variable interpolation; runner result navigation and precise explanation of FAIL vs NOT SENT; readable test/assertion feedback and concise examples.
- **P1 — scripting quality:** explicit pre-request / post-response lifecycle, sandbox boundaries, assertion semantics, test coverage and examples. Avoid claiming Postman compatibility unless a compatibility contract is implemented and tested.
- **P2 — OpenAPI lifecycle:** import, refresh preview, preserve hand edits and explicit conflict choices; provide a safe diff before changing a saved collection.
- **P2 — durable portability:** consider documented Git-friendly export and a CLI workflow after collection schema and import/export compatibility stabilize. Do not promise server sync.
- **P3 — collaboration/cloud secrets:** only after authentication, backend access control, secret storage, auditability and privacy review are designed. This is deliberately outside the browser-local release.

The competitor review is a guide for selecting useful behavior and validating task flow, not a checklist to clone every competitor feature.

## First-screen usability lesson — 2026-12-02

Competitor parity is not just the presence of a feature. A correct capability buried below a long result surface is functionally difficult to discover. API Studio now places Collection Run History at the top of the editor when saved history exists, while keeping first-use clear. This aligns with a dedicated Runs surface without copying cloud/team or dockable-desktop complexity.



### Competitor evidence refinement — 2026-12-02
Postman v12's official documentation now explicitly describes the Inherited selector section, Edit in Parent, generated auth placement preview, and the fact that generated auth headers/query parameters are not stored as ordinary request fields. Bruno v4.4.0 (2026-11-24) specifically improved nested-folder auth inheritance and No Auth correctness. Those are now direct regression criteria: nearest-Folder wins, No Auth breaks the chain, and the stored request remains free of inherited auth. Bruno's value-preserving OpenAPI Sync remains a separate follow-on capability; don't claim it is implemented by PR #409.

References:
- https://learning.postman.com/latest-v-12/docs/use/send-requests/authorization/specifying-authorization-details
- https://www.usebruno.com/changelog
- https://github.com/hoppscotch/hoppscotch/releases
