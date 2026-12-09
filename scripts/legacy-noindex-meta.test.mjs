import { describe, expect, it } from 'vitest';
import { hasExactlyOneRobotsNoindexFollow } from './legacy-noindex-meta.mjs';

describe('hasExactlyOneRobotsNoindexFollow', () => {
  it('accepts exactly one real robots element with both directives', () => {
    expect(hasExactlyOneRobotsNoindexFollow(
      '<html><head><meta content="index, noindex, follow" name="ROBOTS"></head></html>',
    )).toBe(true);
  });

  it('ignores commented, raw-text and inert-template examples', () => {
    const examples = '<!-- <meta name="robots" content="noindex,follow"> -->'
      + '<script>const sample = \'<meta name="robots" content="noindex,follow">\';</script>'
      + '<style>.x::after { content: \'<meta name="robots" content="noindex,follow">\'; }</style>'
      + '<textarea><meta name="robots" content="noindex,follow"></textarea>'
      + '<title><meta name="robots" content="noindex,follow"></title>'
      + '<template><meta name="robots" content="noindex,follow"></template>'
      + '<meta data-name="robots" name="description" content="noindex,follow">';
    expect(hasExactlyOneRobotsNoindexFollow(examples)).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow(examples + '<meta name="robots" content="noindex,follow">')).toBe(true);
  });

  it('rejects duplicate real robots elements even when both are valid', () => {
    const one = '<meta name="robots" content="noindex,follow">';
    expect(hasExactlyOneRobotsNoindexFollow(one + one)).toBe(false);
  });

  it('requires the robots agent and both noindex and follow directives', () => {
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="googlebot" content="noindex,follow">')).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="robots" content="noindex">')).toBe(false);
    expect(hasExactlyOneRobotsNoindexFollow('<meta name="robots" content="follow">')).toBe(false);
  });
});
