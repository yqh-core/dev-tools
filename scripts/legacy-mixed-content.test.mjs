import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const legacyRoot = resolve('public/legacy');
const insecurePolyfillScript = /<script\\b[^>]*\\bsrc\\s*=\\s*["']http:\\/\\/apps\\.bdimg\\.com\\//i;

function collectHtml(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...collectHtml(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) files.push(fullPath);
  }
  return files.sort();
}

describe('legacy archive mixed-content dependencies', () => {
  it('does not load the retired HTTP-only IE compatibility polyfills', () => {
    const offenders = collectHtml(legacyRoot)
      .filter(file => insecurePolyfillScript.test(readFileSync(file, 'utf8')))
      .map(file => relative(resolve('.'), file).replaceAll('\\\\', '/'));

    expect(offenders).toEqual([]);
  });
});
