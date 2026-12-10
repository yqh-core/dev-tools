/**
 * Apply archive-wide noindex,follow to every retained legacy HTML page.
 *
 * The archive remains available to visitors and links remain crawlable.
 * Response-header rules stay as defense in depth; this script normalizes the
 * actual HTML robots element without rewriting examples in comments/raw text.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyLegacyNoindexMeta } from './legacy-noindex-transform.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const legacyDir = join(root, 'public', 'legacy');

async function collectHtml(directory) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...await collectHtml(fullPath));
    }
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      found.push(fullPath);
    }
  }
  return found.sort();
}

const files = await collectHtml(legacyDir);
if (files.length === 0) {
  throw new Error('[legacy noindex] no legacy HTML files found; refusing an empty pass');
}

let patched = 0;
let alreadyCorrect = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const next = applyLegacyNoindexMeta(html, relative(root, file));
  if (next === html) {
    alreadyCorrect += 1;
  }
  else {
    await writeFile(file, next, 'utf8');
    patched += 1;
  }
}

console.log('[legacy noindex] PASS: ' + files.length + ' HTML files covered; '
  + patched + ' updated, ' + alreadyCorrect + ' already correct');
console.log('[legacy noindex] Archive pages remain available, with noindex,follow; '
  + 'Sitemap exclusion and X-Robots-Tag remain separately checked.');
