# Local WSL2 read-only Production marker probe

## Owner-run steady-state evidence (2026-12-29)

**Status:** the initial bounded cross-UA probe has already been run by the owner; this script is retained for explicitly tagged before/during/after diagnostic runs, not as proof of deployment-transition behavior.

- Time window: 10:02–10:05 +08.
- Windows 11/system-proxy path: 32 requests; WSL2 Ubuntu 24.04/direct path: 32 requests.
- Each path: 8 sequential rounds (Googlebot + normal Chrome UA) and 8 concurrently started UA pairs.
- Result: 64/64 HTTP 200; 0 build-marker mismatches; all observed `cf-cache-status: DYNAMIC`.
- All responses reported `3b37ec5f261b4d6a30c0996877c76225bc3958c8`, which was Main HEAD during the probe window. This is a historical probe marker, not a current live-marker assertion.
- One WSL concurrent pair differed by 85 bytes at compressed-transfer level; after decompression the bodies were byte-identical at 103,206 bytes.
- Owner reports raw TSVs retained locally as `win_probe_all.tsv` (32 rows) and `wsl_probe.tsv` (32 rows) under `outputs/2026-12-29-主站跨UA构建标记探测/`. They were not attached/committed and have not been independently re-parsed here.

**Assessment:** steady-state cross-UA consistency PASS for this bounded owner-run sample; deployment-transition parity remains UNKNOWN / OPEN. The historical mismatch (Googlebot `f0fbf148...`, browser ancestor `6ad7b384...`) is compatible with overlapping deployment generations, but overlap is a hypothesis, not a proven root cause. The sample ran outside a deployment window and does not establish convergence duration.

**Next diagnostic:** at the next naturally occurring Main push/deployment only, run a bounded time-series from both existing network paths before, during and after deployment. Capture paired UA responses with UTC timestamps, status, final URL, build SHA, body length/hash, CF-Ray, cache headers and response time; repeat until both paths converge on one marker for a defined stable interval. Do not create a dummy deployment solely for this test. Keep marker-parity assertions fail-closed until evidence supports a narrowly scoped correction.

No fresh 390×844 and 1440×900 screenshot set is claimed. Owner-reported lightweight real-Chrome render and zero console errors do not constitute visual acceptance.

---


**Status:** initial owner-run steady-state sample completed; deployment-transition time-series pending.  
**Scope:** DigDevBox Main homepage only. This is a diagnostic for Issue [#730](https://github.com/yqh-core/dev-tools/issues/730), not a release acceptance by itself.

## Why this exists

The previous handoff incorrectly required a separate open-source WSL GitHub repository. The owner clarified that the actual execution environment is the local **WSL2 Ubuntu-24** distribution; no standalone WSL repository is required.

The current ChatGPT GitHub connector can inspect and update GitHub but cannot execute commands inside the owner's local WSL shell. This runbook therefore provides a bounded, read-only probe to run locally. It does not call GitHub APIs, consume Actions minutes, require a token, or mutate Production.

## Safety

- Sends only anonymous HTTP GET requests to the Production homepage and, optionally, the exact deployment Preview URL.
- Uses Googlebot and a normal-browser user agent; sends `Cache-Control: no-cache` and `Pragma: no-cache`.
- Does not authenticate, submit forms, send tool inputs, alter headers/configuration, purge caches, or change DNS/Cloudflare/Pages.
- Does not disable TLS verification or follow more than five redirects.
- Stores only request metadata in the result JSONL, including the SHA-256 of the response body and curl's total response time. Response HTML and headers are held in a temporary directory and deleted on exit.
- Do not paste tokens, cookies, account data, or unrelated local environment details into the result.

## Run in WSL2 Ubuntu-24

Requirements: `bash`, `curl`, and `python3` (standard Ubuntu packages).

Save the following as `/tmp/digdevbox-marker-probe.sh`. For each naturally occurring Main deployment, invoke it separately in the `before`, `during`, and `after` phases. Use the same phase labels on both network paths so the JSONL records can be compared without inferring timing from filenames:

```bash
chmod 700 /tmp/digdevbox-marker-probe.sh
PHASE=before NETWORK_PATH=wsl2-direct /tmp/digdevbox-marker-probe.sh
PHASE=during NETWORK_PATH=wsl2-direct /tmp/digdevbox-marker-probe.sh
PHASE=after NETWORK_PATH=wsl2-direct /tmp/digdevbox-marker-probe.sh
```

Run the same script from the Windows Bash environment used for the system-proxy path, with `NETWORK_PATH=windows-system-proxy` and the matching `PHASE`. Confirm that the shell's actual curl route uses the intended system proxy before labeling it; a label alone is not route evidence. Keep each phase's JSONL output. Do not create a dummy deployment to obtain these phases.

To probe the exact deployment-specific Preview separately, set `PREVIEW_URL` to the full Preview homepage URL copied from the corresponding GitHub Cloudflare Pages check. Do not guess or substitute a different Preview URL:

```bash
PREVIEW_URL='https://<exact-deployment-preview-host>/' /tmp/digdevbox-marker-probe.sh
```

```bash
#!/usr/bin/env bash
set -Eeuo pipefail
umask 077

PRODUCTION_URL="${PRODUCTION_URL:-https://www.digdevbox.com/}"
PREVIEW_URL="${PREVIEW_URL:-}"
PHASE="${PHASE:-single}"
NETWORK_PATH="${NETWORK_PATH:-unspecified}"
case "$PHASE" in before|during|after|single) ;; *) echo "PHASE must be before, during, after, or single." >&2; exit 2 ;; esac
case "$NETWORK_PATH" in windows-system-proxy|wsl2-direct|unspecified) ;; *) echo "NETWORK_PATH must be windows-system-proxy, wsl2-direct, or unspecified." >&2; exit 2 ;; esac
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
OUT="${OUT:-./digdevbox-marker-probe-${PHASE}-${NETWORK_PATH}-${STAMP}.jsonl}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

command -v curl >/dev/null
command -v python3 >/dev/null

probe() {
  local label="$1" ua="$2" url="$3" prefix="$4"
  local started rc=0
  started="$(date -u +%Y-%m-%dT%H:%M:%SZ)"

  set +e
  curl --silent --show-error --location --max-redirs 5 \
    --connect-timeout 10 --max-time 25 \
    --user-agent "$ua" \
    --header 'Accept: text/html' \
    --header 'Cache-Control: no-cache' \
    --header 'Pragma: no-cache' \
    --dump-header "${prefix}.headers" \
    --output "${prefix}.body" \
    --write-out 
    "$url" >"${prefix}.meta"
  rc=$?
  set -e

  python3 - "$label" "$ua" "$url" "$started" "$rc" "$PHASE" "$NETWORK_PATH" \
    "${prefix}.meta" "${prefix}.headers" "${prefix}.body" <<'PY'
import hashlib, json, re, sys
label, ua, requested, started, curl_rc, phase, network_path, meta_path, headers_path, body_path = sys.argv[1:]
try:
    meta = open(meta_path, encoding="utf-8", errors="replace").read().splitlines()
except OSError:
    meta = []
try:
    headers = open(headers_path, encoding="iso-8859-1", errors="replace").read()
except OSError:
    headers = ""
try:
    body_raw = open(body_path, "rb").read()
    body = body_raw.decode("utf-8", errors="replace")
except OSError:
    body_raw = None
    body = ""

# curl -D can contain multiple response blocks; inspect only the final response.
blocks = re.split(r"(?im)^HTTP/[^\r\n]+\r?\n", headers)
last = blocks[-1] if blocks else ""
def header(name):
    match = re.search(r"(?im)^" + re.escape(name) + r"\s*:\s*(.*?)\s*$", last)
    return match.group(1).strip() if match else None

marker = re.search(
    r'<meta\b(?=[^>]*\bname=["\']digdevbox-build-sha["\'])'
    r'(?=[^>]*\bcontent=["\']([a-f0-9]{40})["\'])[^>]*>',
    body, re.I
)
result = {
    "label": label,
    "phase": phase,
    "network_path": network_path,
    "started_utc": started,
    "user_agent": ua,
    "requested_url": requested,
    "http_status": meta[0] if len(meta) > 0 else None,
    "final_url": meta[1] if len(meta) > 1 else None,
    "body_bytes": int(meta[2]) if len(meta) > 2 and meta[2].isdigit() else None,
    "body_sha256": hashlib.sha256(body_raw).hexdigest() if body_raw is not None else None,
    "response_time_seconds": float(meta[3]) if len(meta) > 3 else None,
    "curl_exit_code": int(curl_rc),
    "build_sha": marker.group(1) if marker else None,
    "cf_ray": header("cf-ray"),
    "cf_cache_status": header("cf-cache-status"),
    "cache_control": header("cache-control"),
    "age": header("age"),
    "content_encoding": header("content-encoding"),
}
print(json.dumps(result, ensure_ascii=False, sort_keys=True))
PY
}

run_rounds() {
  local scope="$1" url="$2" dir="$3"
  mkdir -p "$dir"

  # Round 1: concurrent pair. Distinct files avoid interleaved output.
  probe "$scope-concurrent-googlebot" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/concurrent-googlebot" >"$dir/concurrent-googlebot.json" &
  local bot_pid=$!
  probe "$scope-concurrent-browser" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/concurrent-browser" >"$dir/concurrent-browser.json" &
  local browser_pid=$!
  wait "$bot_pid"
  wait "$browser_pid"

  # Rounds 2–5: sequential, alternating user agents.
  probe "$scope-sequential-googlebot-1" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/sequential-googlebot-1" >"$dir/sequential-googlebot-1.json"
  probe "$scope-sequential-browser-1" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/sequential-browser-1" >"$dir/sequential-browser-1.json"
  probe "$scope-sequential-googlebot-2" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/sequential-googlebot-2" >"$dir/sequential-googlebot-2.json"
  probe "$scope-sequential-browser-2" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/sequential-browser-2" >"$dir/sequential-browser-2.json"

  cat "$dir"/*.json >>"$OUT"
}

: >"$OUT"
run_rounds production "$PRODUCTION_URL" "$TMP/production"

if [[ -n "$PREVIEW_URL" ]]; then
  case "$PREVIEW_URL" in
    https://*) run_rounds preview "$PREVIEW_URL" "$TMP/preview" ;;
    *) echo "PREVIEW_URL must be an exact HTTPS URL; refusing to probe it." >&2; exit 2 ;;
  esac
else
  echo "PREVIEW_URL not set; Preview probe intentionally skipped."
fi

echo "Wrote metadata-only results to: $OUT"
echo "phase=$PHASE network_path=$NETWORK_PATH"
echo "Review concurrent pairs separately from sequential probes; Preview is not Production evidence."
```

## Interpretation

- Compare the two concurrent Production responses first. Record whether both return HTTP 200, the same final URL, and the same 40-character `digdevbox-build-sha`.
- Compare the four sequential Production responses independently. A stable sequential set does not erase a concurrent mismatch; report both.
- Group records by `phase` (`before`, `during`, `after`) and `network_path` (`windows-system-proxy`, `wsl2-direct`). Compare `body_sha256` only alongside the build marker and response metadata; different transfer encodings or response bodies must be investigated, not automatically attributed to a deployment.
- Keep Preview results in a separate group. A Preview-only user-agent response (including 404) is not evidence of a Production user-agent failure.
- Preserve all `CF-Ray`, `CF-Cache-Status`, `Cache-Control`, `Age`, and `Content-Encoding` values. Do not infer a Cloudflare/cache root cause from headers alone.
- If every Production response agrees, record the earlier mismatch as **not reproduced in this bounded local run**, not as proof the historical event never occurred.
- If any Production pair disagrees, preserve the JSONL and request-level metadata for owner-authorized edge diagnostics. Do not purge cache or change settings.

## Acceptance boundary

This local diagnostic is supporting evidence only. It is not a GitHub Actions check, a production crawl, a deployment proof, a Googlebot verification, or Google indexing evidence. Issue #730 remains open until the owner reviews the result and the repository's fail-closed acceptance contract is explicitly satisfied.

No GSC, GA4, traffic, ranking, search-volume, ad-performance, or revenue data is required or accessed.
%{http_code}\n%{url_effective}\n%{size_download}\n%{time_total}\n' \
    "$url" >"${prefix}.meta"
  rc=$?
  set -e

  python3 - "$label" "$ua" "$url" "$started" "$rc" \
    "${prefix}.meta" "${prefix}.headers" "${prefix}.body" <<'PY'
import json, re, sys
label, ua, requested, started, curl_rc, meta_path, headers_path, body_path = sys.argv[1:]
try:
    meta = open(meta_path, encoding="utf-8", errors="replace").read().splitlines()
except OSError:
    meta = []
try:
    headers = open(headers_path, encoding="iso-8859-1", errors="replace").read()
except OSError:
    headers = ""
try:
    body = open(body_path, encoding="utf-8", errors="replace").read()
except OSError:
    body = ""

# curl -D can contain multiple response blocks; inspect only the final response.
blocks = re.split(r"(?im)^HTTP/[^\r\n]+\r?\n", headers)
last = blocks[-1] if blocks else ""
def header(name):
    match = re.search(r"(?im)^" + re.escape(name) + r"\s*:\s*(.*?)\s*$", last)
    return match.group(1).strip() if match else None

marker = re.search(
    r'<meta\b(?=[^>]*\bname=["\']digdevbox-build-sha["\'])'
    r'(?=[^>]*\bcontent=["\']([a-f0-9]{40})["\'])[^>]*>',
    body, re.I
)
result = {
    "label": label,
    "started_utc": started,
    "user_agent": ua,
    "requested_url": requested,
    "http_status": meta[0] if len(meta) > 0 else None,
    "final_url": meta[1] if len(meta) > 1 else None,
    "body_bytes": meta[2] if len(meta) > 2 else None,
    "curl_exit_code": int(curl_rc),
    "build_sha": marker.group(1) if marker else None,
    "cf_ray": header("cf-ray"),
    "cf_cache_status": header("cf-cache-status"),
    "cache_control": header("cache-control"),
    "age": header("age"),
    "content_encoding": header("content-encoding"),
}
print(json.dumps(result, ensure_ascii=False, sort_keys=True))
PY
}

run_rounds() {
  local scope="$1" url="$2" dir="$3"
  mkdir -p "$dir"

  # Round 1: concurrent pair. Distinct files avoid interleaved output.
  probe "$scope-concurrent-googlebot" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/concurrent-googlebot" >"$dir/concurrent-googlebot.json" &
  local bot_pid=$!
  probe "$scope-concurrent-browser" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/concurrent-browser" >"$dir/concurrent-browser.json" &
  local browser_pid=$!
  wait "$bot_pid"
  wait "$browser_pid"

  # Rounds 2–5: sequential, alternating user agents.
  probe "$scope-sequential-googlebot-1" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/sequential-googlebot-1" >"$dir/sequential-googlebot-1.json"
  probe "$scope-sequential-browser-1" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/sequential-browser-1" >"$dir/sequential-browser-1.json"
  probe "$scope-sequential-googlebot-2" \
    'Googlebot/2.1 (+http://www.google.com/bot.html)' "$url" "$dir/sequential-googlebot-2" >"$dir/sequential-googlebot-2.json"
  probe "$scope-sequential-browser-2" \
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' \
    "$url" "$dir/sequential-browser-2" >"$dir/sequential-browser-2.json"

  cat "$dir"/*.json >>"$OUT"
}

: >"$OUT"
run_rounds production "$PRODUCTION_URL" "$TMP/production"

if [[ -n "$PREVIEW_URL" ]]; then
  case "$PREVIEW_URL" in
    https://*) run_rounds preview "$PREVIEW_URL" "$TMP/preview" ;;
    *) echo "PREVIEW_URL must be an exact HTTPS URL; refusing to probe it." >&2; exit 2 ;;
  esac
else
  echo "PREVIEW_URL not set; Preview probe intentionally skipped."
fi

echo "Wrote metadata-only results to: $OUT"
echo "Review concurrent pairs separately from sequential probes; Preview is not Production evidence."
```

## Interpretation

- Compare the two concurrent Production responses first. Record whether both return HTTP 200, the same final URL, and the same 40-character `digdevbox-build-sha`.
- Compare the four sequential Production responses independently. A stable sequential set does not erase a concurrent mismatch; report both.
- Keep Preview results in a separate group. A Preview-only user-agent response (including 404) is not evidence of a Production user-agent failure.
- Preserve all `CF-Ray`, `CF-Cache-Status`, `Cache-Control`, `Age`, and `Content-Encoding` values. Do not infer a Cloudflare/cache root cause from headers alone.
- If every Production response agrees, record the earlier mismatch as **not reproduced in this bounded local run**, not as proof the historical event never occurred.
- If any Production pair disagrees, preserve the JSONL and request-level metadata for owner-authorized edge diagnostics. Do not purge cache or change settings.

## Acceptance boundary

This local diagnostic is supporting evidence only. It is not a GitHub Actions check, a production crawl, a deployment proof, a Googlebot verification, or Google indexing evidence. Issue #730 remains open until the owner reviews the result and the repository's fail-closed acceptance contract is explicitly satisfied.

No GSC, GA4, traffic, ranking, search-volume, ad-performance, or revenue data is required or accessed.
