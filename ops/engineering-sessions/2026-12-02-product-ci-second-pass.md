# Engineering session — 2026-12-02 second pass

## Main release

Main HEAD: `3c174535da82f781e5f3f0f8858bdf6d92f2d581`.

PR #395 (HTTP Status Checker redirect trace + honest Edge check time) merged. Main merge CI #46802652313 and Verify #46802652304 passed; Cloudflare Pages deployment and Production smoke #46802694877 passed. Security boundaries preserved: max three followed redirects, per-hop SSRF revalidation, HEAD-first / GET-only-on-transport-failure, no browser cookies, Set-Cookie omitted, 60-header cap. Production smoke does not yet have a route-specific EN/ZH redirect-trace browser contract; follow up in #393.

## API Studio integrated journey PR

PR #396, branch `test/api-studio-integrated-task-journey`, exact head `63d7907b33855e0736efeec022760a484651e7b6`. CI #46805736198 SUCCESS. Verify #46805736139 was IN_PROGRESS at last recorded check: independent API Studio lane SUCCESS; Main validation was at Noto CJK font installation, with Chromium and the Main E2E suite still pending. Do not report green or merge without exact-head Verify aggregate success.

The new Playwright user task is test-only: environment setup, nested ordered collection, PASS / FAIL / NOT SENT, filter/reopen without relay, manual repair, deliberate rerun, redacted report and desktop/mobile overflow. The default timeout issue was fixed by splitting viewport runs and setting local 90s task budgets. No product runtime/UI code changed.

## Execution efficiency evidence

- Controlled benchmark: serial 847 runner-seconds / ~725s path; parallel 686 runner-seconds / 396s path; queue wait observed 0s in both single samples.
- Latest 100 Main Actions runs over ~12h: 38 CI + 38 Verify; 30 PR candidate heads; 12 heads had cancelled runs, 11 had failures, 7 complete green CI/Verify pairs at snapshot. One experiment created seven superseded candidate SHAs in ~40 sec. Primary issue is candidate fragmentation and workflow fan-out, not measured queue saturation.
- Main post-deploy waiter started 03:27:47Z; Cloudflare Pages check succeeded 03:31:55Z; polling ended 03:32:02Z. The time overlaps provider build. Event-driven gating frees Actions runner occupancy and removes repeated requests; it does not shorten Cloudflare build time.
- Current Main Verify provisions Noto CJK, then Chromium, then selected E2E; Main and API Studio jobs both provision browsers independently. Lockfile currently resolves Playwright 1.32.3. Official Playwright guidance discourages default browser caching and recommends the official container as an alternative. Future work: separate version upgrade and container comparison, preserve CJK screenshot quality.

## Durable work items

- #386 — event-driven, idempotent Cloudflare + Verify release gate. Retain exact app/name/branch/SHA/ancestry/no-cache marker and fail-closed behavior.
- #397 — API Studio bounded local Collection Run History, metadata-only, read-only reopen, deliberate rerun only.
- #398 — Cron Generator grammar, four-vs-five-field correction, dialect selection and IANA timezone/DST next-five preview.
- #325 — authoritative portfolio queue; #303 API Studio product roadmap.
- Forge Notes #31 remains draft/noindex; #36/#37 need consolidation from a fresh Main branch.
- Fangdai is `yqh-core/mortgage-calc`, MAINTAIN ONLY; #2 CSP/CORS/accessibility. Resolve CNAME `fangdai.fktool.com` vs README/older production evidence `fangdai.digdevbox.com` before any header change.

## Portfolio boundaries

- DigImg #38 open; #40/#41/#42 drafts; Windows Runner security A–D owner gate.
- StreamPlay #1 HLS/DASH open, selective only.
- IP Locator selective, privacy boundary unchanged.
- Forge Notes editorial.
- Fangdai maintenance only.
- ImageForge/Draw hold; Draw repo still unconfirmed.
- DigTTSReader hold; token/privacy/architecture reconciliation.
- Geek Typing frozen.
- Nine core sites plus independent API Studio = ten product experiences; distinct art direction.

## Scheduled tasks

- API Studio Product Execution automation ID `6b07931a698c8191a5a948c912d627ba`; last run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` completed Dec 1, reviewed old PR #385 head.
- Weekday Product UX QA automation ID `6b07931b2678819186ee54e818945c69`; last run `60f06897-6cdc-832c-b16b-448ad7e1673f` completed Dec 1, Unit Converter audit only.
- Both were enabled at lookup. Neither is a Dec 2 ten-site audit. Keep task IDs separate from run IDs.

