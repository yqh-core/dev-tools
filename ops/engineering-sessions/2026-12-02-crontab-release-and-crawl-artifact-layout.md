## Subsequent release reconciliation: PR #403 / #405 / #406 / #407

- PR #403 Collection Run History: merged; exact PR CI #46876847543 and Verify #46876847236 passed.
- PR #405 Production-host acceptance: merged; exact PR CI #46880169217 and Verify #46880169237 passed; Production journey #46881675429 passed 8/8 desktop/mobile.
- PR #406 Node 24 Actions: merged; exact CI #46886523324 and Verify #46886523296 passed; all nine workflow files / 59 references migrated, with project Node and pnpm unchanged. Issue #404 closed.
- PR #407 Crontab Generator: merged at Main #991d666 and exact Production smoke #46907181566 passed.
- PR #408 is the current CI-only candidate for the verified SiteOne one-artifact layout bug. Main crawl artifact #15616544775 contains 260 HTTP-200 URLs and zero 404/redirect/HTTP/transport failures. This is a report-reader path correction; no Production content regression is evidenced.

### Event-driven Pages outcome
A Pages-native candidate is documented in issue #400: Cloudflare Pages Project updates notification with cf-webhook-auth → strict receiver → Pages Read / Metadata Read deployment lookup → require intended project / Production / main / successful deploy stage / exact commit hash → join exact Main Verify → deduplicate and wake a release gate. The generic webhook's Pages data payload is not documented in enough detail to trust without a real captured sample. The owner must configure the Cloudflare notification, webhook destination/secret and least-privilege token; no Cloudflare secrets/account settings were changed here. Retain safe bounded polling until the live event contract is proven.

---

# 2026-12-02 — Crontab release and crawl artifact path correction

## Main release evidence
- PR #407 exact head: `3cc1dcf85dfa59a948550ddce5f03fc9de93e115`; merged 2026-12-02T14:49:18Z.
- Main merge SHA: `991d66696ea635da7dea0f303ff4e9be4b7a35e2`.
- PR CI #46905208855, PR Verify/build #46905208790 and exact-head CoderKit Preview passed.
- Main CI #46907097242, Verify #46907097241 and Cloudflare Pages CoderKit/API Studio checks passed.
- Postdeploy #46907181566 passed its Production smoke and homepage visual job. Production Crontab check: HTTP 200, self-canonical, indexable, scoped to five-field Unix cron; page build marker matched the exact Main merge SHA.
- Conclusion: Crontab Generator is released. No six-field seconds compatibility claim.

## Main SiteOne crawl and artifact root cause
- Crawl run #46907181485: Main crawler job #143554906949 succeeded and uploaded artifact #15616544775. The ZIP was inspected; `main.json`, `main.html`, exit-code, compression and legacy-noindex reports are at artifact root.
- The report contains 260 total URLs and 260 HTTP 200. 404 rows = 0; redirects = 0; HTTP 4xx/5xx = 0; crawler transport errors = 0. robots.txt was loaded; all indexable pages had title, meta description and canonical. Length notices remain non-blocking recommendations.
- Aggregation job #143558226732 failed only on `ENOENT: reports/seo-crawl-main/main.json`.
- Cause: `actions/download-artifact` extracts one matching artifact directly into the configured `path`, while multiple matches with `merge-multiple: false` use artifact-named subdirectories. The consumer incorrectly assumed the multi-artifact case. Official behavior is documented at https://github.com/actions/download-artifact/issues/443.
- PR #408 corrects this through `merge-multiple: true` (safe because file names include each unique site slug) and a stable `reports/<slug>.json` reader with a self-test. All crawl quality assertions remain intact.

## API Studio and competitor decision
- History's custom-host Production smoke #46881675429 passed 8/8 desktop/mobile. No reason to rebuild it.
- Product Execution run/result `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` completed a source and competitor audit, not implementation.
- Postman v12 documents auth inheritance from collection/folder, request overrides and Edit in Parent: https://learning.postman.com/docs/use/send-requests/authorization/specifying-authorization-details/.
- Bruno v4.4.0 (2026-11-24) adds collection-level auth and value-preserving OpenAPI sync: https://www.usebruno.com/changelog.
- Hoppscotch v2026.11.1 (2026-11-30) is reliability-focused: https://github.com/hoppscotch/hoppscotch/releases.
- Next product PR after #408: Issue #303 auth inheritance — one pure resolver, legacy migration, safe Postman import/export and backup, fail-closed unsupported auth, no passive Relay calls, explicit Send/Run only, Runner parity, desktop/mobile E2E and concise UI guidance.

## Automation reconciliation
- API Studio Product Execution last run and latest result match: `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3`, completed 2026-12-02; audit-only.
- Weekday Product UX QA latest completed run and result match: `60f06897-6cdc-832c-b16b-448ad7e1673f`, completed 2026-12-01; Unit Converter SI/IEC task only, not ten-site QA.
- Both automations remain enabled. Schedules, timezones and prompts were not changed.

## Next order
1. Exact-head acceptance for PR #408.
2. Complete the API Studio #303 P1 vertical slice.
3. Keep #400 event-driven Pages gate deferred until an authorized Cloudflare owner configures Project updates and a real payload proves immutable Production deployment/SHA identity; keep safe bounded polling.
4. Resume ten-product work per existing investment tiers. Separate brand/competitor analysis, first-fold task promise, tools, terminology, guides and responsive task acceptance; preserve HOLD/FROZEN/MAINTAIN-ONLY and account/runner gates.
