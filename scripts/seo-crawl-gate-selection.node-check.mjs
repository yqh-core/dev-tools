import assert from 'node:assert/strict';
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
