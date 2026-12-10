/**
 * Apply archive-wide noindex,follow to every retained legacy HTML page.
 *
 * The archive remains available to visitors and links remain crawlable, but
 * these historical pages are outside the English-first US/EU indexation scope.
 * Response headers remain defense in depth; the HTML directive is explicitly
 * normalized on each retained page during build preparation.
 *
 * The transformer uses the shared HTML element scanner so comments, raw-text
 * examples, inert templates and attribute lookalikes are never mistaken for
 * live robots metadata. It fails closed if a complete unique head is missing.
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
    if (entry.isDirectory()) found.push(...await collectHtml(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) found.push(fullPath);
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
  if (next === html) alreadyCorrect += 1;
  else {
    await writeFile(file, next, 'utf8');
    patched += 1;
  }
}

console.log('[legacy noindex] PASS: ' + files.length + ' HTML files covered; '
  + patched + ' updated, ' + alreadyCorrect + ' already correct');
console.log('[legacy noindex] All pages remain available; meta robots is noindex, follow; '
  + 'sitemap exclusion and X-Robots-Tag remain separately checked.');
