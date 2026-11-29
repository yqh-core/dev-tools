# API Studio production and Relay evidence — 2026-11-29

**Repository:** `yqh-core/dev-tools`  
**Evidence sources:** GitHub issue comments #214/#221 and the WAF/capacity addendum. This record preserves what was measured and keeps the remaining release gates explicit. It is not an independent live retest by this document's author.

## 1. Independent Cloudflare Pages Production project — #214

Source: [GitHub comment #7256670464](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464).

The account-side operator reported the following values read back from Cloudflare or measured over the network:

| Item | Recorded value |
|---|---|
| Pages project | `apistudio` |
| Pages hostname | `apistudio-7a6.pages.dev` |
| Custom domain | `apistudio.digdevbox.com`, status and verification active |
| Git source | `yqh-core/dev-tools`, production branch `main` |
| Root directory | Repository root (blank) |
| Build command/output | `pnpm run build:api-studio` → `dist-api-studio` |
| Host variable | `API_STUDIO_SITE_URL=https://apistudio.digdevbox.com` |
| Recorded production deployment | `f75fb49a-1205-4bc7-8894-da7032bdcb02`, stage status success |
| DNS | Proxied CNAME to `apistudio-7a6.pages.dev` |

The repository root is intentional: the Pages Functions source is at `functions/api/apiproxy.js`. A narrowed project root could exclude the Function.

### Route and browser acceptance reported

All of these paths returned HTTP 200 on direct navigation/hard refresh:

- `/`, `/app/`, `/docs/`
- `/docs/first-request/`, `/docs/collections/`
- `/docs/scripts-and-assertions/`, `/docs/privacy/`, `/docs/authorization/`
- `/robots.txt`, `/sitemap.xml`

Headless Chromium at 1440×900 and 390×844 across five page routes (10 loads) reported:
- status 200 for each load;
- document width equal to client width (no horizontal overflow);
- canonical and `og:url` on public routes use the independent origin;
- homepage is `index,follow`; `/app/` is `noindex,nofollow` and has no canonical/OG URL;
- robots disallows `/app/` and points to the host-specific sitemap;
- sitemap lists seven public routes and excludes `/app/`;
- zero console and page errors.

The user-provided screenshot archive contains 10 API Studio acceptance images (five page types, desktop and mobile). Visual review is a supporting check; screenshots alone do not prove route status, data behavior or load capacity.

### Relay behavior reported on the independent host

- Valid public HTTPS target: HTTP 200.
- Loopback target `http://127.0.0.1/`: HTTP 403 with SSRF rejection and no upstream request.
- Browser workspace request to `https://example.com/`: HTTP 200; reported 9 ms; response body/status/11 headers displayed.
- Legacy route `https://www.digdevbox.com/api-studio/` still returned 200 after the independent host went live.

This supports an independent Production deployment with a reversible legacy path. It does not by itself prove a cross-origin migration by existing users, broad traffic behavior or multi-region isolation.

## 2. Shared Durable Object limiter — #221

Sources: [shared limiter deployment/measured test](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7256712661) and [WAF/capacity addendum](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7257455711).

The operator reported:
- Worker `digdevbox-api-relay-limiter`;
- SQLite-backed Durable Object class `IpRateLimiter`;
- namespace `f95e3470ea834dbf86d42e973d03d35e`;
- Pages binding `API_RELAY_LIMITER` to that namespace;
- secret `API_RELAY_RATE_LIMIT_HMAC_KEY` stored as a secret (value not read back);
- `API_RELAY_RATE_LIMIT_MODE=shared` enabled on the independent `apistudio` Pages Production project only.

No secret value is reproduced here.

### Measured results recorded in #221

| Test | Reported result | What this establishes |
|---|---|---|
| 40 sequential requests in shared mode | 19 × 200, 21 × 429; first 429 at request #7; Retry-After observed | Shared path enforces rate admission and returns throttling responses under this test |
| Worker redeploy persistence | 5 × 200 before redeploy; after redeploy, 11 × 200 and 19 × 429 from 30 further requests | Counter did not reset across the Worker version restart during the measured window |
| Fail-closed negative control | Deliberately short HMAC secret → 503; valid 48-character secret restored → 200 | Invalid shared protection does not silently fall back to the unprotected/local path |
| WAF burst check | 12 parallel requests → 6 × 200, 6 × 429 | The existing edge rule was active during this particular test |

The worker-restart test is evidence of durable shared counter state. It is **not** a direct proof that two independent network paths or two separately observed Worker isolates were exercised.

### WAF rule — interpret accurately

The reported enabled zone rule has:
- description `apiproxy-30rpm-per-ip`;
- action `block`;
- path expression `/api/apiproxy`;
- characteristics `ip.src` **and** `cf.colo.id`;
- threshold 5 requests per 10 seconds;
- mitigation timeout 10 seconds.

Because the characteristics include `cf.colo.id`, treat this as a per-IP/per-colo edge burst control, not as the global per-IP sustained counter. The durable per-IP rate counter is the Durable Object layer. The rule's description is a label; it does not change the measured threshold to 30 requests per minute.

The account was reported as Cloudflare Free Plan. The DO is SQLite-backed. The zone's rate-limit rule was read but not changed; the operator reported that the available token/dashboard write path returned errors, so no blind mutation was attempted.

## Free-plan capacity envelope — source-verified, not account-usage measured

Cloudflare's official Durable Objects pricing page (last updated 2026-11-13) lists, for Workers Free, 100,000 DO requests/day, 13,000 GB-seconds/day, 100,000 SQLite rows written/day and 5 GB SQLite storage per account. The limits page confirms Free-plan SQLite-backed DO requirements. The spending-limit page says limits are account-wide and can block new DO stub requests, SQL operations and alarms; it excludes stored data and is not a guaranteed maximum invoice.

Sources:
- https://developers.cloudflare.com/durable-objects/platform/pricing/
- https://developers.cloudflare.com/durable-objects/platform/limits/
- https://developers.cloudflare.com/durable-objects/platform/spend-management/

The relay makes one DO `/acquire` call and one `/release` call for each admitted request. At 30 admitted relay requests/minute from one continuously active IP for 24 hours, the arithmetic is 43,200 admitted relay requests/day × 2 DO calls = approximately **86,400 DO requests/day**, before denied attempts, alarm invocations, any other IPs or other account workloads. Acquire/release also persist state, so SQLite row-write usage is material and must be measured in account analytics.

This is a stress-envelope scenario, not a traffic forecast or proof of current usage. It demonstrates that the Free daily quota has limited headroom under sustained per-IP saturation. A multi-IP load test must not start until current usage, other account workloads, alerting and the intended spend boundary are known. If a quota/spending limit blocks the DO, this relay is designed to fail closed and can return 503.

## 3. Remaining #221 gates — NOT CLOSED

1. **Spend and capacity:** the exact spend limit, alert thresholds, current DO storage/CPU quotas and usage, Worker CPU/subrequest limits and alerting setup were not captured. Obtain and record them from the account console before a larger load test.
2. **Same-IP cross-isolate proof:** preserve one actual source `cf-connecting-ip` while requests traverse distinct Worker execution contexts/edge paths. The code HMACs this IP into the Durable Object name, so this is the only valid way to prove one client's counter is shared across paths. Record timestamps, `cf-ray`/colo and a privacy-safe identity fingerprint; do not log raw IPs/secrets. `cf-ray`/colo is edge-path evidence, not necessarily a direct isolate ID. Do not spoof the production client-IP header.
3. **Multi-IP / second-network capacity:** the recorded host had one egress IP (`211.72.38.97`). A genuinely different network usually changes `cf-connecting-ip` and therefore maps to another HMAC-derived DO identity; that tests distribution and per-IP isolation, not same-IP cross-isolate continuity. Per-IP object distribution, throughput and p50/p95/p99 latency over realistic client IPs remain unmeasured. Run only with an explicit request/cost ceiling and monitoring. Account separately for the WAF's `ip.src` + `cf.colo.id` key, which may yield different WAF counters across colos.
4. **Lease semantics:** the repository unit suite (`tests/workers/api-relay-limiter.test.mjs`) explicitly asserts four concurrent leases, idempotent release, 20-second expiry and concurrent serialization. The remaining gap is to assert those conditions directly against the deployed Production Worker; local unit coverage is not production acceptance.
5. **Main CoderKit:** the `coderkit` Pages project was not changed. Its production setting must remain a separate decision after traffic-impact, cross-product quota semantics, spend-control, canary and rollback review.

### Decision for the next release window

Do not activate shared mode on `coderkit` in this change. Complete spend/alert inspection, second-network isolate proof, bounded multi-IP test and lease-specific assertions first. Then decide whether the main-site and API Studio requests should share one IP quota or use intentionally separate namespaces/identities. A shared key derived only from client IP can make traffic across both products consume the same quota; validate that this is the intended product policy before rollout.

## 4. Known source-record mismatch corrected here

The earlier #214 Production comment says the independent project's relay mode was still local and uses the variable spelling `API_RELAY_LIMIT_MODE`. The later #221 operator comment records the subsequent shared-mode activation and the correct variable name `API_RELAY_RATE_LIMIT_MODE`. This evidence record uses the later #221 state for the independent project; the original #214 comment remains an accurate earlier checkpoint, not the final relay state.

## 5. Acceptance source links

- [#214 — Production Pages host live](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464)
- [#221 — Durable Object deployed and shared-mode tests](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7256712661)
- [#221 — WAF and capacity addendum](https://github.com/yqh-core/dev-tools/issues/221#issuecomment-7257455711)

This record is evidence-led engineering documentation, not a statement that #214 or #221 is closed.
