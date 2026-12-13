import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const STATUS_MARKER = '\n__STATUS__=';

function runCurl(args) {
  return execFileSync('curl', args, {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

export function parseHeaderDump(raw) {
  const markerIndex = raw.lastIndexOf(STATUS_MARKER);
  if (markerIndex < 0) {
    throw new Error('curl output did not contain the HTTP status marker');
  }

  const statusCode = raw.slice(markerIndex + STATUS_MARKER.length).trim();
  const headerOutput = raw.slice(0, markerIndex);
  const blocks = headerOutput
    .split(/\r?\n\r?\n/)
    .filter(block => /^HTTP\/\S+\s+\d{3}/i.test(block));
  const lastBlock = blocks.at(-1);

  if (!lastBlock) {
    throw new Error('curl output did not contain a final HTTP response header block');
  }

  const headers = {};
  for (const line of lastBlock.split(/\r?\n/).slice(1)) {
    const separator = line.indexOf(':');
    if (separator < 0) continue;
    const name = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (name) headers[name] = headers[name] ? headers[name] + ', ' + value : value;
  }

  return {
    statusCode,
    headers,
  };
}

export function extractHashedAssetPaths(html) {
  const paths = new Set();
  const attributePattern = /(?:src|href)\s*=\s*["']([^"']+)["']/gi;
  let match;

  while ((match = attributePattern.exec(html)) !== null) {
    const rawValue = match[1];
    if (!rawValue.includes('/assets/')) continue;

    const path = rawValue.split(/[?#]/, 1)[0];
    if (/^\/assets\/.+\.(?:js|css)$/i.test(path)) paths.add(path);
  }

  return [...paths].sort();
}

function cleanTsv(value) {
  return String(value ?? 'missing').replace(/[\t\r\n]+/g, ' ');
}

function rowToTsv(row) {
  return [
    row.kind,
    row.url,
    row.statusCode,
    row.requestEncoding,
    row.contentEncoding,
    row.vary,
    row.transferEncoding,
    row.contentLength,
    row.contentType,
    row.cacheControl,
    row.etag,
    row.note,
  ].map(cleanTsv).join('\t');
}

function probeUrl(kind, url) {
  const raw = runCurl([
    '--silent',
    '--show-error',
    '--location',
    '--max-time', '20',
    '--dump-header', '-',
    '--output', '/dev/null',
    '--header', 'Accept-Encoding: br',
    '--write-out', STATUS_MARKER + '%{http_code}',
    url,
  ]);
  const parsed = parseHeaderDump(raw);
  const headers = parsed.headers;
  const contentEncoding = (headers['content-encoding'] || 'identity').toLowerCase();
  const statusOk = /^2\d\d$/.test(parsed.statusCode);
  const brotli = statusOk && contentEncoding === 'br';

  return {
    kind,
    url,
    statusCode: parsed.statusCode,
    requestEncoding: 'br',
    contentEncoding,
    vary: headers.vary || 'missing',
    transferEncoding: headers['transfer-encoding'] || 'missing',
    contentLength: headers['content-length'] || 'missing',
    contentType: headers['content-type'] || 'missing',
    cacheControl: headers['cache-control'] || 'missing',
    etag: headers.etag || 'missing',
    note: brotli ? 'brotli-confirmed' : 'brotli-not-confirmed',
  };
}

function fetchIdentityHtml(url) {
  const raw = runCurl([
    '--silent',
    '--show-error',
    '--location',
    '--max-time', '20',
    '--header', 'Accept-Encoding: identity',
    '--write-out', STATUS_MARKER + '%{http_code}',
    url,
  ]);
  const markerIndex = raw.lastIndexOf(STATUS_MARKER);
  if (markerIndex < 0) throw new Error('curl output did not contain the HTTP status marker');

  const statusCode = raw.slice(markerIndex + STATUS_MARKER.length).trim();
  return {
    statusCode,
    html: raw.slice(0, markerIndex),
  };
}

export function buildBrotliHeaderMatrix(baseUrl) {
  const base = new URL(baseUrl);
  base.pathname = base.pathname.replace(/\/+$/, '') + '/';
  base.search = '';
  base.hash = '';
  const origin = base.origin;
  const rows = [];
  const warnings = [];

  function record(kind, url) {
    try {
      const row = probeUrl(kind, url, curl);
      rows.push(row);
      if (row.note !== 'brotli-confirmed') {
        warnings.push(kind + ': HTTP ' + row.statusCode + ', Content-Encoding ' + row.contentEncoding);
      }
    } catch (error) {
      rows.push({
        kind,
        url,
        statusCode: 'transport-error',
        requestEncoding: 'br',
        contentEncoding: 'unknown',
        vary: 'unknown',
        transferEncoding: 'unknown',
        contentLength: 'unknown',
        contentType: 'unknown',
        cacheControl: 'unknown',
        etag: 'unknown',
        note: 'probe-error',
      });
      warnings.push(kind + ': ' + (error instanceof Error ? error.message : String(error)));
    }
  }

  record('homepage-html', new URL('/', origin).toString());
  record('json-to-code-html', new URL('/json-to-code/', origin).toString());

  let html = '';
  try {
    const identity = fetchIdentityHtml(new URL('/', origin).toString());
    if (/^2\d\d$/.test(identity.statusCode)) {
      html = identity.html;
    } else {
      warnings.push('homepage asset discovery returned HTTP ' + identity.statusCode);
    }
  } catch (error) {
    warnings.push('homepage asset discovery failed: ' + (error instanceof Error ? error.message : String(error)));
  }

  const assets = extractHashedAssetPaths(html);
  const jsAsset = assets.find(path => /\.js$/i.test(path));
  const cssAsset = assets.find(path => /\.css$/i.test(path));

  if (jsAsset) record('hashed-js', new URL(jsAsset, origin).toString());
  else warnings.push('no content-hashed JS asset found in homepage HTML');

  if (cssAsset) record('hashed-css', new URL(cssAsset, origin).toString());
  else warnings.push('no content-hashed CSS asset found in homepage HTML');

  return { rows, warnings };
}

function isDirectExecution() {
  const entry = process.argv[1];
  return Boolean(entry) && pathToFileURL(resolve(entry)).href === import.meta.url;
}

if (isDirectExecution()) {
  const baseUrl = process.argv[2];
  const outputPath = process.argv[3];

  if (!baseUrl || !outputPath) {
    console.error('Usage: node scripts/probe-production-brotli.mjs <base-url> <output.tsv>');
    process.exitCode = 2;
  } else {
    const result = buildBrotliHeaderMatrix(baseUrl);
    const output = [
      [
        'kind', 'url', 'http_status', 'accept_encoding', 'content_encoding',
        'vary', 'transfer_encoding', 'content_length', 'content_type',
        'cache_control', 'etag', 'note',
      ].join('\t'),
      ...result.rows.map(rowToTsv),
    ].join('\n') + '\n';

    mkdirSync(dirname(resolve(outputPath)), { recursive: true });
    writeFileSync(outputPath, output, 'utf8');
    for (const warning of result.warnings) {
      console.log('::warning::' + warning + '; this diagnostic does not change the crawl quality gate');
    }
    console.log('Read-only Brotli response-header matrix saved to ' + outputPath);
  }
}
