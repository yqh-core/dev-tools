// Cloudflare Pages Function: /api/webstatus?url=example.com
// 由服务端发起请求，返回 Cloudflare 边缘实际收到的 HTTP 响应和逐跳诊断信息。
//
// SSRF 校验链已抽至 ./_ssrf.js（WP-003 阶段 B，与 apiproxy.js 共用同一套）。
// 分层校验语义、已知残余风险（DNS rebinding 理论窗口）与 2026-09-19 实测缓解记录
// 全部保留在 _ssrf.js 头部注释，不得删除。本文件行为不得绕过 guardTarget。

import { MAX_HEADER_COUNT, MAX_HOPS, TIMEOUT_MS, abortLike, guardTarget, isRedirect, parseTarget } from './_ssrf.js'

function monotonicNow() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now()
}

function elapsedSince(startedAt) {
  return Math.max(0, Math.round(monotonicNow() - startedAt))
}

function normalizeLoopKey(value) {
  const normalized = new URL(value)
  // URL fragments are never sent in an HTTP request and cannot distinguish hops.
  normalized.hash = ''
  return normalized.toString()
}

function pickResponseHeaders(response) {
  const headers = {}
  let count = 0
  response.headers.forEach((value, name) => {
    if (count >= MAX_HEADER_COUNT || name.toLowerCase() === 'set-cookie') return
    headers[name] = value
    count += 1
  })
  return headers
}

function resultDetails({ url, status = null, headers = {}, hops = [], totalStartedAt, traceState }) {
  return {
    url,
    status,
    headers,
    hops,
    totalElapsedMs: elapsedSince(totalStartedAt),
    traceState,
  }
}

export async function onRequestGet({ request }) {
  const raw = (new URL(request.url).searchParams.get('url') || '').trim()
  const parsed = parseTarget(raw)
  if (parsed.error) return fail(parsed.error, 400)

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  const totalStartedAt = monotonicNow()
  let current = parsed.url
  let followedRedirects = 0
  const hops = []
  const visited = new Set([normalizeLoopKey(current)])

  try {
    for (;;) {
      // Every hop re-runs the full guard (including DNS revalidation) before fetch.
      const hopStartedAt = monotonicNow()
      const guard = await guardTarget(current, controller.signal)
      if (guard.error) {
        return fail(guard.error, 403, resultDetails({
          url: current, hops, totalStartedAt, traceState: 'blocked',
        }))
      }

      let response
      let method = 'HEAD'
      try {
        response = await send(current, method, controller.signal)
      }
      catch {
        // Record only the response actually received. A thrown HEAD attempt is not a hop.
        method = 'GET'
        try {
          response = await send(current, method, controller.signal)
        }
        catch (error) {
          return upstreamFail(error, {
            url: current,
            hops,
            totalStartedAt,
            traceState: 'error',
          })
        }
      }

      // Timing covers per-hop target revalidation and fetch until response headers arrive.
      const hop = {
        url: current,
        status: typeof response.status === 'number' ? response.status : null,
        method,
        elapsedMs: elapsedSince(hopStartedAt),
      }
      const location = response.headers.get('location')
      if (isRedirect(response.status) && location) {
        let next
        try {
          next = new URL(location, current).toString()
        }
        catch {
          hops.push(hop)
          return fail('重定向目标不是合法 URL', 502, resultDetails({
            url: current,
            status: response.status,
            headers: pickResponseHeaders(response),
            hops,
            totalStartedAt,
            traceState: 'error',
          }))
        }

        const nextParsed = parseTarget(next)
        if (nextParsed.error) {
          hops.push(hop)
          return fail(`重定向被拒绝：${nextParsed.error}`, 403, resultDetails({
            url: current,
            status: response.status,
            headers: pickResponseHeaders(response),
            hops,
            totalStartedAt,
            traceState: 'blocked',
          }))
        }

        hop.redirectTo = nextParsed.url
        hops.push(hop)
        const nextKey = normalizeLoopKey(nextParsed.url)

        if (visited.has(nextKey)) {
          return Response.json(resultDetails({
            url: current,
            status: response.status,
            headers: pickResponseHeaders(response),
            hops,
            totalStartedAt,
            traceState: 'loop',
          }))
        }

        if (followedRedirects >= MAX_HOPS) {
          // Keep the last received redirect and its Location visible; do not follow it.
          return Response.json(resultDetails({
            url: current,
            status: response.status,
            headers: pickResponseHeaders(response),
            hops,
            totalStartedAt,
            traceState: 'limit',
          }))
        }

        followedRedirects += 1
        visited.add(nextKey)
        current = nextParsed.url
        continue
      }

      hops.push(hop)
      return Response.json(resultDetails({
        url: current,
        status: typeof response.status === 'number' ? response.status : null,
        headers: pickResponseHeaders(response),
        hops,
        totalStartedAt,
        traceState: 'complete',
      }))
    }
  }
  catch (error) {
    return upstreamFail(error, {
      url: current,
      hops,
      totalStartedAt,
      traceState: 'error',
    })
  }
  finally {
    clearTimeout(timer)
  }
}

function send(url, method, signal) {
  return fetch(url, {
    method,
    redirect: 'manual',
    signal,
    headers: {
      'user-agent': 'DigDevBox/1.0 (+https://digdevbox.com/)',
      accept: '*/*',
    },
  })
}

function fail(message, status, details = {}) {
  return Response.json({ error: message, ...details }, { status })
}

function upstreamFail(error, details) {
  const message = abortLike(error)
    ? '目标站点响应超时，请稍后重试。'
    : '无法连接到目标站点（可能不存在、拒绝访问或网络不可达）。'
  const { totalStartedAt, ...result } = details ?? {}
  return Response.json({
    error: message,
    status: null,
    headers: {},
    ...result,
    ...(typeof totalStartedAt === 'number' ? { totalElapsedMs: elapsedSince(totalStartedAt) } : {}),
  }, { status: 502 })
}
