import { describe, expect, it } from 'vitest';
import { getPageMeta } from './page-meta';
import { STATIC_ROUTES } from './routes';

describe('static trust-page SEO descriptions', () => {
  it('keeps About, Contact and FAQ descriptions concise and distinct', () => {
    const paths = ['/about', '/contact', '/faq'];
    const descriptions = paths.map(path => getPageMeta(path, 'en').description);
    for (const description of descriptions) {
      expect(description.length).toBeGreaterThanOrEqual(50);
      expect(description.length).toBeLessThanOrEqual(160);
    }
    expect(new Set(descriptions).size).toBe(paths.length);
  });
});


describe('static-route SEO description coverage', () => {
  it.each(['en', 'zh'] as const)('keeps every static route populated and distinct for %s', (locale) => {
    const paths = STATIC_ROUTES.map(route => route.path);
    const descriptions = paths.map(path => getPageMeta(path, locale).description);

    expect(descriptions.every(description => description.trim().length > 0)).toBe(true);
    expect(new Set(descriptions).size).toBe(paths.length);

    const homepageDescription = getPageMeta('/', locale).description;
    for (const path of paths.filter(path => path !== '/')) {
      expect(getPageMeta(path, locale).description).not.toBe(homepageDescription);
    }
  });
});
