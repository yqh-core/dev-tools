import assert from 'node:assert/strict';
import test from 'node:test';
import { assertHomepageDiscovery } from './homepage-discovery.mjs';

function fixture() {
  const cards = Array.from({ length: 5 }, (_, i) => '<article class="featured-task-card" id="task-' + i + '"></article>').join('');
  const chips = Array.from({ length: 20 }, (_, i) => '<a class="task-chip" href="/tool-' + i + '/">tool</a>').join('');
  const hrefs = ['/json-workspace/', '/jwt-parser/', '/percentage-calculator/', '/http-status-checker/', '/tools/']
    .map(href => '<a href="' + href + '">entry</a>').join('');
  return '<main><section id="home-featured">' + cards + hrefs
    + '</section><section id="home-tasks">' + chips + '<a href="/tools/">all tools</a></section></main>';
}

test('accepts static homepage task cards, categories and directory entry', () => {
  const result = assertHomepageDiscovery(fixture());
  assert.equal(result.featuredTaskCards, 5);
  assert.equal(result.categoryToolLinks, 20);
  assert.equal(result.requiredLinks.length, 5);
});

test('ignores comments, raw-text and inert template descendants', () => {
  const html = fixture().replaceAll('href="/tools/"', 'href="/directory/"')
    .replace('</main>', '<!-- <a href="/tools/">fake</a> -->'
      + '<script>"<a href=\\"/tools/\\">fake</a>"</script>'
      + '<style>.x::after{content:"<a href=/tools/>"}</style>'
      + '<template><a href="/tools/">fake</a></template></main>');
  assert.throws(() => assertHomepageDiscovery(html), error => error instanceof Error && error.message.includes('missing initial-HTML entry links: /tools/'));
});

test('requires exact href, not data-href or xlink:href', () => {
  const html = fixture().replaceAll('href="/tools/"', 'data-href="/tools/" xlink:href="/tools/"');
  assert.throws(() => assertHomepageDiscovery(html), error => error instanceof Error && error.message.includes('missing initial-HTML entry links: /tools/'));
});

test('fails closed when a discovery section or enough task cards disappear', () => {
  const html = fixture().replace('id="home-featured"', 'id="home-featured-old"')
    .replace('<article class="featured-task-card" id="task-0"></article>', '');
  assert.throws(() => assertHomepageDiscovery(html), /home-featured|featured task cards/);
});
