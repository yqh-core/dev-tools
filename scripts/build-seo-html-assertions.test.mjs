import { describe, expect, it } from 'vitest';
import {
  inspectAppShellSeoElements,
  inspectPrerenderedSeoElements,
} from './build-seo-html-assertions.mjs';

describe('inspectPrerenderedSeoElements', () => {
  it('counts actual page title, canonical, description and main elements', () => {
    const html = [
      '<html><head><title>JSON Workspace</title>',
      '<link rel="canonical" href="https://www.example.com/json-workspace/">',
      '<meta name="description" content="Format and inspect JSON.">',
      '</head><body><main id="main-content">Tool UI</main></body></html>',
    ].join('');
    expect(inspectPrerenderedSeoElements(html)).toEqual({
      titleCount: 1,
      canonicalCount: 1,
      canonicalHrefs: ['https://www.example.com/json-workspace/'],
      hasDescription: true,
      mainLandmarkCount: 1,
    });
  });

  it('ignores markup inside comments, raw-text and inert templates', () => {
    const html = [
      '<html><head><!-- <title>Fake</title>',
      '<link rel="canonical" href="https://fake.example/">',
      '<meta name="description" content="Fake">',
      '<main>fake</main> -->',
      '<title>Real page</title><link rel="canonical" href="https://www.example.com/">',
      '<meta name="description" content="Real"></head>',
      '<body><main>Real body</main>',
      '<script>const sample = \'<main><link rel="canonical">\';</script>',
      '<style>.x::after { content: \'<meta name="description">\'; }</style>',
      '<template><title>Inert</title><main>Inert</main>',
      '<link rel="canonical"><meta name="description"></template>',
      '</body></html>',
    ].join('');
    expect(inspectPrerenderedSeoElements(html)).toEqual({
      titleCount: 1,
      canonicalCount: 1,
      canonicalHrefs: ['https://www.example.com/'],
      hasDescription: true,
      mainLandmarkCount: 1,
    });
  });

  it('does not accept metadata attribute lookalikes', () => {
    const html = [
      '<link data-rel="canonical" data-href="https://fake.example/">',
      '<meta data-name="description" content="Fake">',
      '<main data-main="true">Not a main landmark</main>',
    ].join('');
    expect(inspectPrerenderedSeoElements(html)).toEqual({
      titleCount: 0,
      canonicalCount: 0,
      canonicalHrefs: [],
      hasDescription: false,
      mainLandmarkCount: 1,
    });
  });
});

describe('inspectAppShellSeoElements', () => {
  it('accepts the actual empty noindex app-shell metadata contract', () => {
    const html = [
      '<html><head><title>API Studio</title>',
      '<meta name="robots" content="noindex,follow">',
      '<meta name="description" content="Manage API requests.">',
      '</head><body><div id="app"></div></body></html>',
    ].join('');
    expect(inspectAppShellSeoElements(html, 'noindex,follow')).toEqual({
      titleCount: 1,
      robotsCount: 1,
      robotsMatchesExpected: true,
      hasCanonical: false,
      hasHreflang: false,
      hasDescription: true,
    });
  });

  it('ignores fake robots/canonical/hreflang metadata in comments, scripts and templates', () => {
    const html = [
      '<!-- <meta name="robots" content="noindex,follow">',
      '<link rel="canonical" href="https://fake.example/"><link hreflang="zh">',
      '--><script>const x = \'<meta name="robots" content="noindex,follow">\';</script>',
      '<template><meta name="robots" content="noindex,follow">',
      '<link rel="canonical"><link hreflang="zh"></template>',
      '<title>API Studio</title><meta name="robots" content="noindex,follow">',
      '<meta name="description" content="Manage API requests.">',
    ].join('');
    expect(inspectAppShellSeoElements(html, 'noindex,follow')).toEqual({
      titleCount: 1,
      robotsCount: 1,
      robotsMatchesExpected: true,
      hasCanonical: false,
      hasHreflang: false,
      hasDescription: true,
    });
  });

  it('reports real canonical/hreflang elements and duplicate robots metadata', () => {
    const html = [
      '<title>API Studio</title><meta name="robots" content="noindex,follow">',
      '<meta name="robots" content="noindex,follow">',
      '<meta name="description" content="Workspace">',
      '<link rel="canonical" href="https://www.example.com/api-studio/">',
      '<link rel="alternate" hreflang="zh" href="https://www.example.com/zh/api-studio/">',
    ].join('');
    expect(inspectAppShellSeoElements(html, 'noindex,follow')).toEqual({
      titleCount: 1,
      robotsCount: 2,
      robotsMatchesExpected: false,
      hasCanonical: true,
      hasHreflang: true,
      hasDescription: true,
    });
  });
});
