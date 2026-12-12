# Cloudflare Pages event-driven Production smoke gate — design note

Date: 2026-12-10  
Status: **research/design only; no Cloudflare account configuration, Worker, secret or release workflow changed**  
Related: [Issue #400](https://github.com/yqh-core/dev-tools/issues/400) and `.github/workflows/post-deploy-seo-smoke.yml`

## Why this work exists

The successful Main smoke for SHA `41612f5b95a7bde797c317a689590aec9afc32d3` (#48476368770) recorded 36 unsuccessful exact-SHA Cloudflare Pages check observations before the `Cloudflare Pages: coderkit` check completed at 05:08:37Z. The production homepage marker and crawler-facing checks passed shortly afterwards. This is one current CI runner-wait sample, not site traffic and not sufficient evidence to tune the existing bounded poller.

The existing poller in `scripts/lib/deployment-polling.mjs` is fail-closed (bounded attempts; 10-second interval; current smoke uses a 90-attempt upper bound). Keep it unchanged until event delivery and exact deployment identity can be proven.

## Officially documented Cloudflare capabilities

1. **Pages Project updates** is a Platform Notification. It supports filters for Pages projects, environments, and Deployment started / failed / success events; Cloudflare's available-notifications page lists it for all plans:  
   https://developers.cloudflare.com/notifications/notification-available/
2. **Generic webhook destinations** can send notifications to an HTTPS callback. The generic webhook guide documents the `cf-webhook-auth` header and says the receiver must reject a missing or mismatched secret:  
   https://developers.cloudflare.com/notifications/get-started/configure-webhooks/
3. The notifications changelog dated 2026-10-02 says webhook destinations became available on all plans, including Free. The older generic webhook setup page still contains a Pro-or-higher notice, so plan availability wording is inconsistent across the current documentation surfaces; confirm that the actual account dashboard permits destination creation rather than assuming either statement:  
   https://developers.cloudflare.com/changelog/product/notifications/
4. The generic webhook payload documents `name`, `text`, `data`, `ts`, `account_id`, `policy_id`, `policy_name`, `alert_type`, `alert_correlation_id`, and `alert_event`. It explicitly says `data` varies by alert type and that some envelope fields may be absent. It does **not** provide a Pages-specific example or guarantee a Pages commit SHA / deployment ID in the payload:  
   https://developers.cloudflare.com/notifications/reference/webhook-payload-schema/
5. Cloudflare Pages deployment read APIs expose the deployment `environment`, trigger metadata (`branch`, `commit_hash`), deployment ID, and `latest_stage` (`name`, `status`, timestamps). Use the list/get endpoints as a read-only identity lookup; do not use a deploy/create endpoint:  
   https://developers.cloudflare.com/api/pages/deployments/  
   https://developers.cloudflare.com/api/pages/deployments/methods/list/  
   https://developers.cloudflare.com/api/pages/deployments/methods/get/

## Proposed flow — notification is only a wake-up signal

1. Configure one Cloudflare generic webhook destination and a Pages Project updates policy restricted to the intended Pages project, Production environment, and success/failure events. Include Deployment started only if the real payload experiment shows it is useful. Do not broaden the project/environment filter.
2. An HTTPS receiver (a dedicated Worker is one viable option) validates `cf-webhook-auth` in constant time, validates the JSON envelope, and applies explicit account / policy / alert-type allow-lists. Reject malformed payloads and do not trust `text` as a machine identity field.
3. Capture the real Pages-specific `data` object via Save and Test plus one genuine successful deployment and one genuine failed deployment. Treat unknown/missing fields as unsupported; do not invent a schema. Store only non-secret, bounded diagnostic fields.
4. A success notification wakes a read-only Pages deployment lookup. The lookup must find a unique deployment matching all of:
   - expected Pages project;
   - `environment=production`;
   - `deployment_trigger.metadata.branch=main`;
   - full `deployment_trigger.metadata.commit_hash` equal to the intended immutable release SHA;
   - `latest_stage.name=deploy` and `latest_stage.status=success`.
   A notification alone never proves the live deployment. A failed / canceled / preview deployment must never reach the success-smoke path.
5. Deduplicate using available policy/correlation metadata plus the resolved immutable deployment ID. If the notification does not correlate unambiguously to exactly one deployment, record a diagnostic and leave the current poller responsible; never guess based on a short SHA, text, timestamp, or “latest deployment”.
6. Only after the receiver has verified the exact deployment should a future release-workflow interface receive a full commit SHA. Revalidate that SHA against current Main before running the existing Production smoke. Preserve the exact live build marker, canonical/crawler-facing response checks, and any existing browser regression gates.

## Important integration detail in the existing workflow

`post-deploy-seo-smoke.yml` already supports `workflow_dispatch`, but this is a **manual current-release smoke**, not yet an event-driven exact-SHA dispatch interface. `scripts/detect-post-deploy-release.mjs` treats `workflow_dispatch` as “validate the current release” and takes `github.sha`; it has no explicit target SHA input. Before a Worker can dispatch from a verified Pages event, the workflow needs an explicit immutable target-SHA input and guards that:
- accept only a full 40-character SHA;
- prove the target is the intended current-Main deployable commit / ancestry;
- avoid falling back to a mutable branch tip;
- keep provider failure or missing/ambiguous metadata fail-closed;
- prevent duplicate smoke runs when the existing `workflow_run` path also fires.

Do not call existing manual `workflow_dispatch` with `ref=main` and assume that makes it exact-SHA-aware. It does not.

## Rollout and acceptance gates

**Phase 0 — account-side evidence (not yet done)**
- Create the generic webhook destination and a narrowly filtered Pages Project updates policy in the Cloudflare dashboard.
- Save and Test the webhook; capture actual Pages success and failure payloads. Redact secrets and account identifiers in committed evidence.
- Confirm the account's plan/UI permits the webhook destination; resolve the docs wording discrepancy above.
- Confirm notification delivery behavior (retries, duplicates, ordering, latency) from actual events; do not assume undocumented semantics.

**Phase 1 — shadow receiver**
- Add authenticated parsing, payload schema validation, event logging, Pages API read-only correlation, and idempotency only after Phase 0 supplies real payloads.
- Do not dispatch GitHub Actions, call a deployment endpoint, change the Production smoke trigger, or remove the poller.
- Compare each observed event with the existing successful Main deployment identity.

**Phase 2 — controlled dual-run**
- Require at least three consecutive, comparable Main deployment correlations across real success events, plus a real failure event that is proven not to enter the success path.
- Design an idempotent handoff so the current `workflow_run` poller and the event path cannot run duplicate Production smoke for the same deployment.
- Keep the existing poller as fail-closed fallback during this phase.

**Phase 3 — cutover decision**
- Only after evidence above, compare runner-held wait and event delivery reliability using CI records (not site traffic).
- Replace or reduce polling only with an explicit rollback path and tests for missing event, delayed event, duplicate event, wrong project, preview deployment, wrong branch/SHA, failed stage, GitHub API failure, and Main advancing during the handoff.
- Do not remove the fallback until missed-event behavior is proven and the operator recovery procedure is documented.

## Explicit non-goals and safety constraints

- Do not inspect site traffic, Search Console, GA4, search performance, rankings, or analytics data for this work.
- No SEO page copy, titles, H1s, metadata, routes, canonical, robots, Sitemap, locale, indexation or editorial policy changes.
- No Cloudflare setting, webhook, secret, Worker or production release configuration was changed by this research.
- No production deployment, build hook, Pages Deploy Hook, or Pages write API is used by the proposed receiver.
- Keep the current bounded fail-closed polling and production smoke behavior unchanged until the new path has real evidence.
