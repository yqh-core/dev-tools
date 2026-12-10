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

async function registeredRoutes() {
  const directory = join(ROOT, 'src', 'tools');
  const routes = new Set();
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = join(directory, entry.name, 'index.ts');
    try {
      const source = await readFile(file, 'utf8');
      const match = source.match(/path:\s*'([^']+)'/);
      if (match) routes.add(match[1]);
    }
    catch {
      // Directories without index.ts do not define a tool route.
    }
  }
  return routes;
}

const routes = await registeredRoutes();
const entries = await readdir(LEGACY, { withFileTypes: true });
let selfCanonicalPages = 0;
let canonicalToNewToolPages = 0;
let archiveHomePages = 0;
let hostRewritePages = 0;
let canonicalAlreadyCorrect = 0;
let canonicalChanged = 0;
let ogUrlChanged = 0;
const errors = [];

for (const entry of entries) {
  if (!entry.isDirectory()) continue;
  const file = join(LEGACY, entry.name, 'index.html');
  let originalHtml;
  try {
    originalHtml = await readFile(file, 'utf8');
  }
  catch {
    continue;
  }

  const hostResult = rewriteLegacyAbsoluteHrefs(originalHtml);
  const html = hostResult.html;
  if (hostResult.rewritten > 0) hostRewritePages += 1;

  let target;
  if (entry.name === 'index') {
    target = ORIGIN + '/legacy/';
    archiveHomePages += 1;
  }
  else {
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
      canonicalToNewToolPages += 1;
    }
    else {
      target = ORIGIN + '/legacy/' + entry.name + '/';
      selfCanonicalPages += 1;
    }
  }

  let normalized;
  try {
    normalized = normalizeLegacyCanonicalMetadata(html, target);
  }
  catch (error) {
    errors.push(entry.name + ': ' + String(error?.message ?? error));
    continue;
  }

  if (normalized.canonicalChanged) canonicalChanged += 1;
  else canonicalAlreadyCorrect += 1;
  if (normalized.ogUrlChanged) ogUrlChanged += 1;

  if (!DRY && normalized.html !== originalHtml) {
    await writeFile(file, normalized.html, 'utf8');
  }
}

console.log('Self canonical pages : ' + selfCanonicalPages);
console.log('Canonical to new tool : ' + canonicalToNewToolPages + ' (notice targets verified against registered routes)');
console.log('Legacy archive home   : ' + archiveHomePages);
console.log('Absolute href host fix: ' + hostRewritePages + ' pages');
console.log('Canonical already OK  : ' + canonicalAlreadyCorrect + ' pages');
console.log('Canonical changed     : ' + canonicalChanged + ' pages');
console.log('OG:url changed        : ' + ogUrlChanged + ' pages');

if (errors.length > 0) {
  console.error('\n' + errors.length + ' legacy pages could not be processed (fail-closed):');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log(DRY ? '\n[dry-run] no files written' : '\nLegacy canonical/OG metadata normalized.');
