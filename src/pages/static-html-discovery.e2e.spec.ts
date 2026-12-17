import process from 'node:process';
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

  test('keeps the canonical URL identical from initial HTML through tool-page hydration', async ({ page, request }) => {
    const document = await fetchStaticDocument(request, '/json-workspace/');
    const sourceCanonicalLinks = [...document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')];

    expect(sourceCanonicalLinks, 'Initial HTML should contain exactly one canonical link').toHaveLength(1);
    const sourceCanonical = sourceCanonicalLinks[0]?.getAttribute('href') ?? '';
    expect(sourceCanonical).toBe(`${SITE_ORIGIN}/json-workspace/`);

    await page.goto('/json-workspace/');

    // The source-only SEO skeleton must be replaced by the working tool UI before
    // comparing the hydrated head; this ensures the assertion covers real hydration.
    await expect(page.locator('.dd-tool-seo')).toHaveCount(0);
    await expect(page.locator('.tool-content')).toBeVisible();

    const renderedCanonical = page.locator('head link[rel="canonical"]');
    await expect(renderedCanonical, 'Hydrated HTML should still contain exactly one canonical link').toHaveCount(1);
    await expect.poll(async () => renderedCanonical.getAttribute('href')).toBe(sourceCanonical);
  });

  test('JSON Workspace guide links back to its canonical tool route in the initial HTML', async ({ request }) => {
    const document = await fetchStaticDocument(request, '/guides/json-workspace/');
    const breadcrumbPaths = hrefPaths(document, 'article > nav a[href]');

    expect(breadcrumbPaths).toContain('/json-workspace/');
  });

  test('renders the guide article summary in the saved UI locale', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('locale', 'zh');
    });
    await page.goto('/guides/eta-calculator/');

    await expect(page.locator('html')).toHaveAttribute('lang', /^zh/i);
    await expect(page.locator('article > h1')).toContainText('ETA 计算器');
    await expect(page.locator('article > p').first()).toHaveText(
      '根据已知处理速率或手动输入的进度，估算下载、构建和批处理何时完成。可标注工作单位、加入计划缓冲，并选择连续或工作日排程。',
    );
  });

  test('does not show a previous-locale guide while the selected locale chunk is loading', async ({ page }) => {
    await page.goto('/guides/eta-calculator/');
    await expect(page.locator('#what-it-is')).toContainText('Estimate remaining task time');

    let delayedGuideChunks = 0;
    await page.route(/guides[.]zh.*[.]js/, async (route) => {
      delayedGuideChunks += 1;
      await new Promise(resolve => setTimeout(resolve, 750));
      await route.continue();
    });

    await page.locator('.c-select-input').first().click();
    await page.locator('.c-select-dropdown-option').filter({ hasText: '中文' }).click();

    await expect.poll(() => delayedGuideChunks).toBeGreaterThan(0);
    await expect(page.locator('html')).toHaveAttribute('lang', /^zh/i);
    await expect(page.locator('article')).toHaveAttribute('aria-busy', 'true');
    await expect(page.locator('article > h1')).toContainText('ETA 计算器');
    await expect(page.locator('article > p').first()).toContainText('根据已知处理速率');

    // The previous English article must not remain under a newly selected Chinese header.
    await expect(page.locator('#what-it-is')).toHaveCount(0);
    await expect(page.locator('article')).toHaveAttribute('aria-busy', 'false');
    await expect(page.locator('#what-it-is')).toContainText('根据已知吞吐速率或手动输入的进度样本');
  });

  test('Tools Catalog exposes all 121 tool destinations in the initial HTML', async ({ request }) => {
    const document = await fetchStaticDocument(request, '/tools/');
    const cards = [...document.querySelectorAll<HTMLElement>('.catalog-card')];
    const rawHrefs = cards.map(card => card.getAttribute('href')?.trim() ?? '');

    // Pin the accepted route inventory; update this only alongside the canonical tool registry.
    expect(cards, 'The server-rendered catalog should expose all 121 registered tools').toHaveLength(121);
    expect(rawHrefs.every(Boolean), 'Every catalog card must have a non-empty href').toBe(true);
    expect(rawHrefs.every(href => href.startsWith('/') && !href.startsWith('//'))).toBe(true);

    const toolPaths = rawHrefs.map(href => new URL(href, document.location.href).pathname);
    expect(new Set(toolPaths).size, 'Catalog destinations must be unique').toBe(121);
    expect(toolPaths.every(path => path.endsWith('/'))).toBe(true);

    for (const path of ['/json-workspace/', '/jwt-parser/', '/percentage-calculator/', '/http-status-codes/']) {
      expect(toolPaths, `The initial catalog HTML should include ${path}`).toContain(path);
    }

    // API Studio is a separate flagship product destination, not one of the 121 tool routes.
    expect(hrefPaths(document, '.catalog-flagship[href]')).toContain('/api-studio/');
    expect(toolPaths).not.toContain('/api-studio/');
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

  test('tool SEO skeleton keeps its initial layout with JavaScript disabled on desktop and 320px screens', async ({ browser }) => {
    const baseURL = process.env.BASE_URL || 'http://localhost:5050';

    for (const width of [1440, 320]) {
      const context = await browser.newContext({
        baseURL,
        javaScriptEnabled: false,
        viewport: { width, height: 900 },
      });
      const page = await context.newPage();
      const stylesheetResponse = page.waitForResponse((response) => {
        return new URL(response.url()).pathname === '/css/dd-tool-seo.css';
      });

      const response = await page.goto('/json-workspace/', { waitUntil: 'load' });
      expect(response?.status(), 'The no-JavaScript tool route should return prerendered HTML').toBe(200);
      expect((await stylesheetResponse).status(), 'The dedicated SEO stylesheet should load').toBe(200);

      const skeleton = page.locator('article.dd-tool-seo');
      await expect(skeleton).toHaveCount(1);
      await expect(skeleton.locator('h1')).toBeVisible();
      await expect(skeleton.locator('details > summary')).toBeVisible();
      await expect(skeleton.locator('[style]')).toHaveCount(0);
      await expect(page.locator('link[rel="stylesheet"][href="/css/dd-tool-seo.css"]')).toHaveCount(1);

      const layout = await skeleton.evaluate((element) => {
        const root = window.getComputedStyle(element);
        const heading = window.getComputedStyle(element.querySelector('h1')!);
        const lead = window.getComputedStyle(element.querySelector('.dd-tool-lead')!);
        const rect = element.getBoundingClientRect();

        return {
          maxWidth: root.maxWidth,
          boxSizing: root.boxSizing,
          paddingTop: root.paddingTop,
          paddingLeft: root.paddingLeft,
          headingFontSize: heading.fontSize,
          headingLineHeight: heading.lineHeight,
          headingMarginBottom: heading.marginBottom,
          leadFontSize: lead.fontSize,
          viewportWidth: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          left: rect.left,
          right: rect.right,
          width: rect.width,
        };
      });

      expect(layout.maxWidth).toBe('800px');
      expect(layout.boxSizing).toBe('border-box');
      expect(layout.paddingTop).toBe('32px');
      expect(layout.paddingLeft).toBe('16px');
      expect(layout.headingFontSize).toBe('32px');
      expect(layout.headingLineHeight).toBe('40px');
      expect(layout.headingMarginBottom).toBe('12px');
      expect(layout.leadFontSize).toBe('16px');
      expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
      expect(layout.left).toBeGreaterThanOrEqual(0);
      expect(layout.right).toBeLessThanOrEqual(layout.viewportWidth);
      expect(layout.width).toBeLessThanOrEqual(width);

      await context.close();
    }
  });
});
