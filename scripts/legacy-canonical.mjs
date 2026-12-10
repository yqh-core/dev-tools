/**
 * Keep legacy archive canonical/OG URLs and real internal href attributes on
 * the main site's final www host. Metadata transforms operate on actual HTML
 * elements; examples in comments, scripts, styles and templates remain intact.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  inspectLegacyToolNotice,
  normalizeLegacyCanonicalMetadata,
  rewriteLegacyAbsoluteHrefs,
} from './legacy-canonical-transform.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LEGACY = join(ROOT, 'public', 'legacy');
const ORIGIN = 'https://www.digdevbox.com';
const DRY = process.argv.includes('--dry');

// Main-site registered routes (source of truth: each tool's defineTool.path).
async function registeredRoutes() {
  const dir = join(ROOT, 'src', 'tools');
  const out = new Set();
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = join(dir, entry.name, 'index.ts');
    try {
      const source = await readFile(file, 'utf8');
      const match = source.match(/path:\s*'([^']+)'/);
      if (match) out.add(match[1]);
    } catch {
      // A directory without index.ts is not a registered tool.
    }
  }
  return out;
}

const routes = await registeredRoutes();
const entries = await readdir(LEGACY, { withFileTypes: true });
let self = 0;
let toNew = 0;
let indexPage = 0;
let skipped = 0;
let fixed = 0;
let hostRewrites = 0;
let ogFixed = 0;
const errors = [];

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const file = join(LEGACY, entry.name, 'index.html');
  let originalHtml;
  try {
    originalHtml = await readFile(file, 'utf8');
  } catch {
    continue;
  }

  const hostResult = rewriteLegacyAbsoluteHrefs(originalHtml);
  const html = hostResult.html;
  if (hostResult.rewritten > 0) hostRewrites += 1;

  let target;
  if (entry.name === 'index') {
    target = ORIGIN + '/legacy/';
    indexPage += 1;
  } else {
    const notice = inspectLegacyToolNotice(html);
    if (notice.found) {
      if (!notice.href) {
        errors.push(entry.name + ': a real dd-toolnotice banner has no real link href');
        continue;
      }
      const path = notice.href.replace(/^\/+/, '').replace(/\/+$/, '');
      if (!routes.has('/' + path) && !routes.has(path)) {
        errors.push(entry.name + ': notice points to /' + path + ', but no registered main-site route exists');
        continue;
      }
      target = ORIGIN + '/' + path + '/';
      toNew += 1;
    } else {
      target = ORIGIN + '/legacy/' + entry.name + '/';
      self += 1;
    }
  }

  let normalized;
  try {
    normalized = normalizeLegacyCanonicalMetadata(html, target);
  } catch (error) {
    errors.push(entry.name + ': ' + String(error?.message ?? error));
    continue;
  }
  if (normalized.canonicalChanged) fixed += 1;
  else skipped += 1;
  if (normalized.ogUrlChanged) ogFixed += 1;

  if (normalized.html !== originalHtml && !DRY) {
    await writeFile(file, normalized.html, 'utf8');
  }
}

console.log('Self canonical pages : ' + self);
console.log('Canonical to new tool : ' + toNew + ' (each notice href verified against the registered route set)');
console.log('Legacy archive home   : ' + indexPage);
console.log('Absolute href host fix: ' + hostRewrites + ' pages');
console.log('Canonical already OK  : ' + skipped + ' pages');
console.log('Canonical changed     : ' + fixed + ' pages');
console.log('OG:url changed        : ' + ogFixed + ' pages');

if (errors.length > 0) {
  console.error('\n' + errors.length + ' legacy pages could not be processed (fail-closed):');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log(DRY ? '\n[dry-run] no files written' : '\nLegacy canonical/OG metadata normalized.');
