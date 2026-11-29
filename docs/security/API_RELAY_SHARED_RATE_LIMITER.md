# API relay shared rate limiting

Status (2026-11-29): the shared Durable Object limiter is deployed and enforced on the independent API Studio `apistudio` Pages Production project. The main `coderkit` Pages project remains unchanged and has not been switched to shared mode. See the Production update below for measured deployment evidence and remaining rollout gates.

## Production update — 2026-11-29

The shared limiter is now deployed and enforced on the independent API Studio Pages Production project only. This supersedes the earlier 2026-11-27 implementation-only status above (there is no longer a claim that no Worker or Pages binding exists).

Source evidence:
- [#221 production deployment and measured tests](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7256712661)
- [#221 WAF and capacity addendum](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7257455711)
- [#214 independent Pages Production deployment](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464)

Recorded deployed resources:
- Worker: `digdevbox-api-relay-limiter`.
- SQLite-backed Durable Object class: `IpRateLimiter`.
- Namespace: `f95e3470ea834dbf86d42e973d03d35e`.
- Pages binding: `API_RELAY_LIMITER`.
- Pages secret: `API_RELAY_RATE_LIMIT_HMAC_KEY` (value remains secret; do not print it).
- `API_RELAY_RATE_LIMIT_MODE=shared` is enabled on the independent `apistudio` project.
- The `coderkit` main-site project was not changed and remains outside this shared-mode rollout.

Measured production outcomes recorded in #221:
- 40 sequential requests in shared mode: 19 × 200 and 21 × 429; the first 429 appeared at request #7.
- Five requests succeeded before a Worker redeploy. After the redeploy, 30 further requests produced 11 × 200 and 19 × 429. The counter did not reset across that Worker version restart.
- A deliberately too-short HMAC secret produced 503; restoring the valid secret restored 200. Invalid mode/configuration and backend failures are designed to fail closed.
- The existing zone WAF rule produced 6 × 200 and 6 × 429 for 12 parallel requests.

The restart result is evidence of durable counter persistence. It is not a direct two-network/two-isolate test: the prior requests observed a constant Cloudflare colo. The WAF rule is keyed by `ip.src` plus `cf.colo.id`, at 5 requests per 10 seconds with a 10-second mitigation timeout. It is an edge per-IP/per-colo burst layer, not the global per-IP sustained limiter.

## Exact limits in shared mode

The shared Durable Object enforces limits independently for each visitor IP:

- **30 requests in a rolling 60-second window**.
- **10 requests in any rolling 10-second burst window**.
- **4 in-flight relay requests per IP**.
- Each in-flight lease expires after **20 seconds** if the Pages Function cannot release it. The relay's upstream timeout is 12 seconds.
- Rejected requests return HTTP 429 with a `Retry-After` header. Limiter backend or configuration errors return HTTP 503; no upstream request is sent.

This is a per-IP policy, not a global account-wide request cap. Each HMAC-derived IP identity is routed to its own deterministic Durable Object, avoiding one global hot object.

## Data boundary

The Pages Function reads Cloudflare's `cf-connecting-ip` header and derives a deterministic HMAC-SHA-256 identity using the secret `API_RELAY_RATE_LIMIT_HMAC_KEY`. The raw IP is not sent to the Durable Object or persisted. The DO receives only a random lease ID and the acquire/release operation.

The Durable Object stores only recent timestamps and short-lived lease IDs. It never receives or stores target URLs, request/response bodies, authorization headers, environment values or upstream response data. The existing SSRF validation and body/header/timeout/redirect limits remain in the Pages Function and are not bypassed by the limiter.

## Remaining rollout and operational acceptance

The independent `apistudio` project is in shared mode. Do not enable the main `coderkit` project simply because the independent project passed its initial checks.

Before a main-site rollout or a larger production load test:

1. Read the actual account-level Durable Objects request, duration, SQLite row-write and storage usage from Cloudflare Analytics. Record the snapshot time and any other namespace/Worker usage.
2. Configure an account-level Durable Objects spending limit and alerts, understand exactly what they block, and record the rollback/recovery steps. A spend limit is not a guaranteed maximum invoice; see the official limits below.
3. **Same-IP cross-isolate proof:** the Pages Function reads the actual `cf-connecting-ip`, HMACs it and uses that identity as the Durable Object name. To prove one client's counter is shared across execution paths, preserve the same source egress IP for all requests and establish that requests traversed distinct Worker execution contexts/edge paths. Record timestamps, `cf-ray`/colo and a privacy-safe one-way client-identity fingerprint; never log the raw IP or HMAC secret. A different `cf-ray`/colo is evidence of different edge paths, not by itself a documented isolate ID; instrument/observe the execution context in a non-production test harness if direct isolate identity is required. Do not spoof `cf-connecting-ip` or add a production identity override.
4. **Separate multi-IP/second-network test:** a genuinely independent egress network normally changes `cf-connecting-ip`, hence the HMAC-derived Durable Object identity. This tests per-IP object distribution and cross-IP isolation, not same-IP counter continuity across isolates. Run only with a declared request ceiling and account-usage monitoring; record per-IP admission, edge colo, aggregate throughput and p50/p95/p99 latency. The WAF is separately keyed by `ip.src` + `cf.colo.id`, so its counters can differ by colo; keep WAF and Durable Object outcomes distinct. Do not capture API request/response bodies or credentials.
5. The Worker unit suite already asserts four in-flight leases, idempotent release, 20-second expiry, concurrent serialization, rolling/burst windows, reconstruction and fail-closed storage errors. Add/perform separate **deployed production** assertions for the lease cap/expiry; local unit coverage is not production acceptance.
6. Review whether `apistudio` and `coderkit` should intentionally share the same HMAC-derived per-IP quota. If they should, document cross-product throttling and rollout/rollback behavior; if not, design deliberate project-scoped identities/namespaces before enabling main.
7. Only then canary the main-site binding/secret/mode change, re-run CoderKit API Debugger and existing first-party relay flows, and retain a tested rollback to local mode.

Preview stays in local mode unless a separate Preview namespace/secret is explicitly configured. Never share production IP counters with arbitrary PR previews.

## Worker bundle validation

CI runs a pinned Wrangler 4.168.0 `deploy --dry-run` against this Worker config. It bundles the Worker and validates the Durable Object class/migration without authenticating or deploying to Cloudflare. This build check is distinct from an actual deploy.

## Local development

Run the Worker and Pages dev server separately:

```sh
npx wrangler dev --config workers/api-relay-limiter/wrangler.toml
npx wrangler pages dev dist --do API_RELAY_LIMITER=IpRateLimiter@digdevbox-api-relay-limiter
```

For tests, `tests/workers/api-relay-limiter.test.mjs` uses a transactional storage fake to verify burst, rolling-window, concurrency, lease-expiry and reconstruction behavior. The Pages Function tests use a fake Durable Object namespace to check HMAC identity, payload separation, fail-closed behavior and release handling.

## Operational limits and cost — rechecked 2026-11-29

Cloudflare's official Durable Objects pricing and limits pages were last updated 2026-11-13. For the reported Workers Free plan, they currently list:
- 100,000 Durable Object requests per day;
- 13,000 GB-seconds of Durable Object duration per day;
- 100,000 SQLite rows written per day;
- 5 GB SQLite storage per account;
- SQLite-backed Durable Objects only on Workers Free.
Official sources: [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/), [limits](https://developers.cloudflare.com/durable-objects/platform/limits/), [spending limits](https://developers.cloudflare.com/durable-objects/platform/spend-management/).

### Why the request pattern is close to the Free daily ceiling

For every relay request admitted by this implementation, Pages calls the DO once for `/acquire` and once in `finally` for `/release`. At the sustained per-IP ceiling of 30 admitted relay requests/minute for 24 hours:

- 30 × 60 × 24 = 43,200 admitted relay requests/day for one continuously active IP.
- Two DO calls per admitted request = approximately **86,400 DO requests/day** for that one IP, before denied attempts, alarm invocations, other client IPs or other DO workloads.
- The acquire/release state writes also make SQLite row-write usage material; exact billable row counts must be confirmed in account analytics rather than inferred from the relay count alone.

This is a stress-envelope calculation, **not** a forecast of actual traffic. It shows why the Free-plan 100,000/day included request and row-write limits cannot be assumed to support a broad public launch. Multiple active IPs multiply aggregate DO activity even though each IP maps to a separate object. Exceeding a Free-plan limit causes further operations of that type to fail; the relay is designed to fail closed, so users can see 503 responses when the limiter cannot operate.

Cloudflare's spending limit is account-wide. It covers requests/duration and SQLite rows read/written after included usage, but stored-data charges are excluded and can continue during a pause. At the limit, new DO stub requests, SQL queries and new alarms are blocked; already-running requests and some existing charges can continue. Cloudflare also notes that reporting/enforcement takes time, so a configured spend limit is **not a guaranteed maximum invoice**. Review current usage, included allowances and any other account workloads before testing or changing plan.

## Release gate — current disposition

Keep [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) OPEN.

Completed on the independent `apistudio` Production project:
- Worker and SQLite-backed Durable Object deployed;
- Pages binding and HMAC secret configured;
- shared mode enabled;
- rate limiting, Retry-After, restart-persistent counter and fail-closed negative control measured;
- WAF edge burst rule observed enforcing.

Still outstanding:
- account usage snapshot and verified spend-limit/alert/usage boundary;
- same-source-IP cross-isolate proof (not inferred from a different network); separately bounded second-network/multi-IP distribution test;
- bounded multi-IP capacity/latency test;
- deployed production assertions for four concurrent leases and 20-second expiry;
- separate CoderKit rollout decision, including cross-product per-IP quota semantics and rollback.

No #221 closure, broad-public-promotion clearance or main-site shared-mode approval is implied by the independent API Studio deployment.
