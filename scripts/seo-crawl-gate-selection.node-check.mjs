import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { selectCrawlSites } from './seo-crawl-gate.mjs';

test('full scheduled/manual scope retains all nine sites', () => {
  const sites = selectCrawlSites('all');
  assert.equal(sites.length, 9);
  assert.deepEqual(sites.map(site => site.slug), [
    'main', 'digimg', 'ip-locator', 'streamplay', 'tts-reader',
    'imageforge', 'forge-notes', 'fangdai', 'geek-typing',
  ]);
});

test('ordinary Main deployment scope selects only Main', () => {
  const sites = selectCrawlSites('main');
  assert.equal(sites.length, 1);
  assert.equal(sites[0].slug, 'main');
});

test('unknown scope is rejected instead of silently skipping checks', () => {
  assert.throws(() => selectCrawlSites('unknown'), /Unsupported crawl site scope/);
});

test('production crawls explicitly negotiate Brotli for Main and DigImg', async () => {
  const workflow = await readFile(new URL('../.github/workflows/seo-production-crawl.yml', import.meta.url), 'utf8');

  assert.match(
    workflow,
    /if \[\[ "\$\{\{ matrix\.slug \}\}" == "main" \]\]; then\s+crawl_args\+=\(--accept-encoding=br\)/,
  );
  assert.match(
    workflow,
    /elif \[\[ "\$\{\{ matrix\.slug \}\}" == "digimg" \]\]; then\s+crawl_args\+=\(--remove-query-params --accept-encoding=br\)/,
  );
  assert.match(workflow, /--accept-encoding=br/);
  assert.match(workflow, /Measure live Brotli negotiation at the Cloudflare edge/);
});
