import { JSDOM } from 'jsdom';
import { type APIRequestContext, expect, test } from '@playwright/test';

const SITE_ORIGIN = 'https://www.digdevbox.com';

/**
 * Parse the response as HTML without enabling script execution or resource loading.
 * The assertions therefore cover links present in the initial server-rendered response,
 * not anchors added later by client-side hydration.
 */
async function fetchStaticDocument(request: APIRequestContext, route: string) {
  const response = await request.get(route);
  expect(response.status(), `Expected ${route} to return HTML successfully`).toBe(200);

  const html = await response.text();
  return new JSDOM(html, {
    url: new URL(route, SITE_ORIGIN).href,
  }).window.document;
}

function hrefPaths(document: Document, selector = 'a[href]'): string[] {
  return [...document.querySelectorAll<HTMLAnchorElement>(selector)].map((anchor) => {
    const href = anchor.getAttribute('href');
    return new URL(href ?? '', document.location.href).pathname;
  });
}

test.describe('Static HTML internal-link discovery', () => {
  test('homepage includes real task and directory anchors in the initial HTML', async ({ request }) => {
    const document = await fetchStaticDocument(request, '/');
    const paths = hrefPaths(document);

    expect(paths).toContain('/tools/');
    expect(paths).toContain('/json-workspace/');
  });

  test('JSON Workspace exposes JSON workflow and related-tool anchors before JavaScript runs', async ({ request }) => {
    const document = await fetchStaticDocument(request, '/json-workspace/');
    const workflowPaths = hrefPaths(document, '.dd-tool-workflow a[href]');
    const relatedPaths = hrefPaths(document, '.dd-tool-related a[href]');

    expect(workflowPaths).toContain('/json-prettify/');
    expect(relatedPaths).toContain('/json-diff/');
  });

  test('JSON Workspace guide links back to its canonical tool route in the initial HTML', async ({ request }) => {
    const document = await fetchStaticDocument(request, '/guides/json-workspace/');
    const breadcrumbPaths = hrefPaths(document, 'article > nav a[href]');

    expect(breadcrumbPaths).toContain('/json-workspace/');
  });


  const representativeToolGuidePairs = [
    { toolPath: '/numeronym-generator/', guidePath: '/guides/numeronym-generator/' },
    { toolPath: '/percentage-calculator/', guidePath: '/guides/percentage-calculator/' },
    { toolPath: '/eta-calculator/', guidePath: '/guides/eta-calculator/' },
    { toolPath: '/text-statistics/', guidePath: '/guides/text-statistics/' },
  ] as const;

  for (const { toolPath, guidePath } of representativeToolGuidePairs) {
    test(`${toolPath} exposes its guide entry and the guide links back in initial HTML`, async ({ request }) => {
      const toolDocument = await fetchStaticDocument(request, toolPath);
      const guideEntryPaths = hrefPaths(toolDocument, '.dd-tool-guide-article a[href]');
      expect(guideEntryPaths).toContain(guidePath);

      const guideDocument = await fetchStaticDocument(request, guidePath);
      const breadcrumbPaths = hrefPaths(guideDocument, 'article > nav a[href]');
      expect(breadcrumbPaths).toContain(toolPath);
    });
  }
});
