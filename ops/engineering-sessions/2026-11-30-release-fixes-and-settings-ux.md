## Post-merge release follow-through — 2026-11-30

- Main smoke repair PR #357 merged at `2fecd81307b30b69e23c3eef5403ee8e0d7f74d1`; exact-head CI #46422950898 28/28 and Verify #46422950891 19/19 passed, including 36/36 API Studio workspace/home browser checks. Production smoke for the merge/Main head remains unverified; Issue #356 stays open.
- API Studio Guide 03 PR #355 merged at `27b50082e47798fa0aa613b9c51ba35d5f5e6a78`; exact-head CI #46418079567 and Verify #46418079510 passed; dedicated tutorial/home/workspace browser suite 36/36 and guide metadata 121/121 passed. Coderkit Preview passed; independent custom-host Production page re-read remains pending.
- Long-term method/handoff PR #354 remains open; update branch evidence after #355/#357 merges before merging.
- Issue #29 IP Locator consent touch target follow-up is implementation-ready but queued behind the current release/documentation WIP.
- Automation history and results are reconciled in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`. Do not confuse scheduled task runs with successful GitHub Actions runs.

---

# Release and UX session — 2026-11-30

## Work completed

- PR #346 merged as `ebba379`: deployment classifier, locale restoration and polling delay.
- PR #347 merged as `117eb`: API Studio Copy body and Copy headers; full content semantics despite search; clipboard failure feedback; no Relay call or storage side effect. Exact Verify 35/35 + CI passed.
- PR #342 merged as `7c2c55b`: API Studio app shell `noindex,follow`, no sitemap/canonical/hreflang, legacy archive excluded from current redirect audit.
- PR #349 merged as `2793762`: production smoke checks out the classifier-selected deploy SHA. Previous docs-only trigger bug is addressed.
- Issue #338 closed after exact production proof for `ebba379`: exact build marker, H1 `Tools for real developer tasks.`, canonical, sitemap/robots, six social cards and homepage captures at 390/1440.

## Active PRs

- #350 `test/consent-responsive-dialog-20261130`, head `4fc2d18`: Main privacy prompt/dialog viewport tests at 320/360/390/1440; Verify passed, CI was still in grouped E2E at handoff. Two earlier lint/type issues were fixed in the current head. No consent behavior or GA4 gate changed.
- #351 `fix/api-studio-environment-entry-accessibility`, head `8b07ef4`: Manage environment control is 44px, focus-visible, accessible name and aria-controls; panel stable ID; 4-width E2E. Initial lint failure one extra blank line fixed; exact CI/Verify in progress.

## Production boundary

- API Studio response-copy commit `117eb`: exact smoke #46387500136 still in progress while waiting for API Studio Pages deployment. Do not mark production verified unless this exact run finishes successfully.
- Main source `7c2c55b`: #46388535376 post-deploy smoke in progress while waiting for exact Cloudflare Git deploy. Main CI #46388034531 passed, Verify #46388034537 passed.
- The API Studio smoke triggered by `7c2c55b` skipped the product smoke step because the later commit made no API Studio product change; a skipped run is not production proof for #347.

## Competitor research and lessons

- Abacus AI Bot current page: task-first hero, clear action categories, sample prompts, real session preview. Apply task-first storytelling and demonstration, not its visual skin.
- GitHub Primer: design foundations + components + UI patterns + accessibility; keep site identities distinct while standardizing quality tests.
- JetBrains IntelliJ: named docked tool windows, context controls, navigation/editor/status zones and compact mode.
- Postman: response body/headers/cookies/status/size/time/search/tests; rerun tests without another network request.
- Hoppscotch: response copy/download and raw/preview modes.
- Reference links are now in Product UX method §14.

## Automation status

Two enabled automations only: Product Execution last result generic failure/no deliverable; Weekday UX QA last result Main ETA #250 only; Weekly SEO Growth Review absent. Low-sample GSC/GA4/AdSense remains monitor-only.

## Next steps

1. Finish Main exact smoke for `7c2c55b` and API Studio exact smoke for `117eb`.
2. Complete PR #350 CI, review 4-width consent screenshots and merge after updating to current Main.
3. Complete PR #351 CI/Verify/Preview, inspect screenshots, then merge and run exact API Studio host smoke.
4. Close #340 only when both Main privacy and API Studio environment/settings acceptance are verified.
5. Continue next site from ten-site matrix; keep all HOLD/FROZEN/owner-side gates intact.

## API Studio settings and privacy entry follow-up — 2026-11-30
- PR #353 / Issue #340 adds the first in-workbench Settings disclosure: keyboard-accessible Light/Dark choices persist under the existing `api-studio:theme` key; a direct Data & privacy link opens the existing guide.
- Dedicated four-viewport acceptance covers 320/360/390/1440, 44px trigger, actual disclosure bounds, Enter/Space behavior, persisted theme, privacy guide content and zero Relay requests.
- The first exact-head runs revealed a real 320px panel overflow despite no document horizontal scroll. The measured failure was `panelBounds.x = -18` / `-20`, not a speculative visual concern. The correction makes panel box sizing explicit and narrows the mobile popup to keep its full border/padding box inside the viewport.
- Latest head at this handoff: `d6777a9a5fdefda89202aa136a778ff19878de54`. Exact CI #46414067706, Verify/Build #46414067729 and Pages `apistudio` #141832117565 were in progress at the 20:02 checkpoint. Do not mark PR #353 tested/merged/Production until those exact gates and post-merge smoke are complete.
- Reusable rule: popup geometry assertions must test the rendered box, not only document scroll width; fixed workbench changes must also preserve the first-request area and its vertical bounds.


## Exact-head settings acceptance update — 2026-11-30 20:06 Asia/Tokyo
- Current PR #353 head `d6777a9`: API Studio Verify/Build #46414067729 is SUCCESS (36/36 Chromium; 58 output-contract checks). Screenshots #15374459604 were manually reviewed at 320/360/390/1440; the fixed popup stays within the viewport.
- The previous -20px 320px failure was corrected by explicit border-box sizing plus a narrower mobile width. Preserve geometry tests.
- Broad CI #46414067706 and `apistudio` Pages Preview #141832117565 were still running. No merge/Production claim until terminal success and post-merge smoke.


## Merge-SHA / Production verification checkpoint — 2026-11-30 20:16 Asia/Tokyo
- PR #353 merged as `ea207eb675ac4145be071379a5f5d0936708db1b`.
- Exact feature-head evidence: CI #46414067706 PASS (28/28), API Studio Verify/Build #46414067729 PASS (58 output-contract checks, 36/36 Chromium), and both Pages Previews PASS. Settings screenshots artifact #15374459604 manually reviewed at 320/360/390/1440.
- Merge-SHA Verify #46415410992 PASS (19/19). Merge-SHA generic CI #46415411025 and exact `Cloudflare Pages: apistudio` deployment were still pending at this checkpoint.
- Post-merge Production smoke #46416073732 is explicitly waiting for the exact `ea207eb` Pages deploy. Do not close #340 or report Production until the custom host marker checks and Production Playwright complete successfully.
- Portfolio visual method now records bot.abacus.ai as the user's preferred palette/typography coordination benchmark, while preserving each site's own art direction and information architecture.


## Exact merged production acceptance — 2026-11-30 20:22 Asia/Tokyo
- Main SHA `ea207eb675ac4145be071379a5f5d0936708db1b`; PR #353 merged.
- Merge-SHA generic CI #46415411025 PASS 28/28; Verify #46415410992 PASS 19/19.
- Standalone custom-host Production smoke #46416073732 PASS on the exact SHA. The job's exact Pages deployment wait succeeded; custom host `apistudio.digdevbox.com` served homepage, privacy guide and noindex workspace; production Chromium passed 4/4; screenshots/traces artifact #15376533114.
- Issue #340 closed after this evidence. Feature acceptance/screenshots remain #46414067706 (28/28), #46414067729 (58 contract checks + 36/36 browser), and artifact #15374459604 reviewed at 320/360/390/1440.
- Next code slice is PR #355: deeper, accurate Guide 03 scripts/assertions tutorial with tested examples and documented support limits.


## Final API Studio Settings and Production acceptance — 2026-11-30 20:30 Asia/Taipei

- PR #353 merged to Main as `ea207eb675ac4145be071379a5f5d0936708db1b`.
- Feature CI #46414067706 PASS; API Studio Verify #46414067729 PASS (36/36 Chromium; 58 output-contract checks); exact branch `apistudio` and CoderKit Previews passed; screenshot artifact #15374459604 was reviewed at 320/360/390/1440.
- Main merge-SHA CI #46415411025 PASS; Verify #46415410992 PASS (19/19).
- Actual independent API Studio Production run #46416073732 SUCCESS. The workflow checked out exact Main merge SHA `ea207eb`, waited for the exact product deployment, verified `https://apistudio.digdevbox.com` homepage/privacy/noindex markers, and passed **4/4 Production Playwright checks**. Artifact #15376533114.
- New Settings has native keyboard-operable disclosure, Light/Dark choices persisted under existing `api-studio:theme`, direct Data & privacy guide link, 44px trigger/choices and visible focus. No new analytics, cookie wall, Relay call, request behavior or storage schema changes.
- The earlier 320px panel overflow was traced to the <=520px media query overriding base panel width. Final fix applied to the mobile override to keep the full padding/border box inside the viewport; geometry test stays strict.
- Main post-deploy crawler smoke #46416073469 had reached its deployment-wait step and was not yet recorded as a completed page crawl at this checkpoint.

## Cross-site consent follow-ups — 2026-11-30

- StreamPlay Issue #39 / PR #40: mobile Accept/Reject controls and saved-state Privacy choices target are now 44px. Runtime checks continue to verify no GA4 before consent, explicit accept/reject, withdrawal cookie deletion, noindex suppression and path-only page_view. The existing static gate was upgraded from 36px to 44px (not removed). Exact Verify #46417224411 passed. Current PR head `c15ff33d19e8ba48de264497b921558a22634975`; Cloudflare Pages Preview was still building.
- IP Locator Issue #29: separate 44px mobile consent touch-target follow-up opened. No code change yet.
- Read-only surface scan: DigTTSReader has a Preferences form + reader Settings drawer; ImageForge has editor Settings; Draw/dev-toolbox has auto/light/dark; Geek Typing has theme/practice preferences. DigImg, StreamPlay and IP Locator have separate consent/privacy scripts. Respect HOLD/FROZEN and DigImg owner-side security gates. Never unify these into a single consent or settings component.



## Main post-deploy SEO smoke stale-trigger incident — 2026-11-30 20:42 Asia/Taipei

- Main SHA `ea207eb675ac4145be071379a5f5d0936708db1b` is deployed; Pages deployment #141843060943 succeeded.
- Post-deploy SEO smoke run #46416073469 failed in its wait step. The run followed a Verify event for `7b17f76aa2d4708d9b14c2fc5bab3f45e242acc7` and waited for that superseded SHA's exact `Cloudflare Pages: coderkit` check. Meanwhile the live marker advanced to `ea207eb`. It timed out after 90 attempts / 15 minutes.
- This is a trigger/deployment identity race. Crawler-facing assertions for canonical, robots.txt, sitemap.xml, social cards and page routes did not execute. The failure is not evidence those pages are broken.
- Issue #356 captures the acceptance: resolve the current Main SHA, prove the trigger is an ancestor and the live marker equals current SHA before running crawler tests; fail quickly on unrelated or not-ready deployments. Keep the existing crawler assertions and fail-closed identity rules.
- Separate API Studio post-merge production smoke #46416073732 is SUCCESS (4/4) on exact `ea207eb`.

## PR state at 20:42
- #355 Guide 03: Verify #46418079510 SUCCESS 19/19; generic CI #46418079567 still running in broad E2E, no failure known after the earlier arrow-parens lint fix.
- #354 docs/method: Verify #46418258238 SUCCESS 19/19; CI #46418257937 still running; API Studio Preview still running.
- Do not merge either PR until all required exact-head checks and Preview have terminal success.
