import { describe, expect, it } from 'vitest';
import { injectBuildMarker, readBuildSha, readHomeHeroTitle } from './build-marker.mjs';

const SHA = 'a'.repeat(40);

describe('DigDevBox build marker', () => {
  it('injects the exact 40-character Pages commit SHA into the document head', () => {
    const html = '<!doctype html><html><head><title>Home</title></head><body></body></html>';
    const built = injectBuildMarker(html, SHA);

    expect(built).toContain('<meta name="digdevbox-build-sha" content="' + SHA + '">');
    expect(readBuildSha(built)).toBe(SHA);
  });

  it('does not publish a fake release SHA for local or malformed builds', () => {
    const html = '<html><head><title>Home</title></head></html>';
    expect(injectBuildMarker(html, '')).toBe(html);
    expect(injectBuildMarker(html, 'local')).toBe(html);
    expect(readBuildSha(html)).toBe('');
  });

  it('replaces an earlier marker instead of creating duplicates', () => {
    const html = '<html><head><meta name="digdevbox-build-sha" content="' + 'b'.repeat(40) + '"></head></html>';
    const built = injectBuildMarker(html, SHA);

    expect(built.match(/name="digdevbox-build-sha"/g)).toHaveLength(1);
    expect(readBuildSha(built)).toBe(SHA);
  });

  it('normalizes the actual H1 independently from the retained SEO title', () => {
    const html = [
      '<title>Free Online Developer Tools — Private, No Signup | DigDevBox</title>',
      '<h1 class="home-hero-title">',
      '  Tools for <strong>real developer tasks.</strong> ',
      '</h1>',
    ].join('\n');

    expect(readHomeHeroTitle(html)).toBe('Tools for real developer tasks.');
  });

  it('does not mistake the unchanged SEO title for the expected homepage H1', () => {
    const html = '<title>Free Online Developer Tools</title><h1 class="home-hero-title">Free Online Developer Tools</h1>';

    expect(readHomeHeroTitle(html)).toBe('Free Online Developer Tools');
    expect(readHomeHeroTitle(html)).not.toBe('Tools for real developer tasks.');
  });
});
