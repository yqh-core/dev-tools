import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.describe('P2 browser acceptance - SVG Placeholder Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/svg-placeholder-generator/');
  });

  test('escapes XML text and preserves literal content in the SVG preview and download', async ({ page }) => {
    const literal = '</text><script>alert(1)</script> & <placeholder> "quoted"';
    await page.getByPlaceholder('Default is 600x350').fill(literal);

    const svgOutput = page.getByTestId('area-content').first();
    const svgSource = (await svgOutput.textContent()) ?? '';
    expect(svgSource).toContain('&lt;/text&gt;&lt;script&gt;alert(1)&lt;/script&gt; &amp; &lt;placeholder&gt; "quoted"');

    const parsed = await page.evaluate((source) => {
      const document = new DOMParser().parseFromString(source, 'image/svg+xml');
      const text = document.querySelector('svg > text');
      return {
        parserError: Boolean(document.querySelector('parsererror')),
        svgNamespace: document.documentElement.namespaceURI,
        textContent: text?.textContent ?? null,
        childElements: text?.children.length ?? -1,
        scriptCount: document.querySelectorAll('script').length,
      };
    }, svgSource);

    expect(parsed.parserError).toBe(false);
    expect(parsed.svgNamespace).toBe('http://www.w3.org/2000/svg');
    expect(parsed.textContent).toBe(literal);
    expect(parsed.childElements).toBe(0);
    expect(parsed.scriptCount).toBe(0);

    const preview = page.locator('img[alt="Image"]');
    await expect.poll(() => preview.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(600);
    await expect.poll(() => preview.evaluate(image => (image as HTMLImageElement).naturalHeight)).toBe(350);

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download svg', exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.svg$/);
    const downloadedPath = await download.path();
    expect(downloadedPath).toBeTruthy();
    expect(await readFile(downloadedPath!, 'utf8')).toBe(svgSource);
  });

  test('fits the form and live preview into a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('Default is 600x350').fill('320 x 180');
    await expect(page.getByTestId('area-content').first()).toContainText('320 x 180');

    const formGeometry = await page.locator('.svg-placeholder-form-row').evaluateAll(rows => rows.flatMap(row =>
      Array.from(row.children).map((item) => {
        const label = item.querySelector('.n-form-item-label');
        const blank = item.querySelector('.n-form-item-blank');
        const control = blank?.querySelector('.n-input-number, .n-color-picker, .n-input');
        if (!label || !blank || !control) {
          return null;
        }

        const labelRect = label.getBoundingClientRect();
        const blankRect = blank.getBoundingClientRect();
        const controlRect = control.getBoundingClientRect();
        return {
          labelBottom: labelRect.bottom,
          controlTop: controlRect.top,
          controlWidth: controlRect.width,
          controlLeft: controlRect.left,
          controlRight: controlRect.right,
          blankLeft: blankRect.left,
          blankRight: blankRect.right,
        };
      }),
    ));
    const visibleControls = formGeometry.filter((entry): entry is NonNullable<typeof entry> => entry !== null);
    expect(visibleControls).toHaveLength(6);
    for (const geometry of visibleControls) {
      expect(geometry.labelBottom).toBeLessThanOrEqual(geometry.controlTop);
      expect(geometry.controlWidth).toBeGreaterThanOrEqual(180);
      expect(geometry.controlLeft).toBeGreaterThanOrEqual(geometry.blankLeft - 1);
      expect(geometry.controlRight).toBeLessThanOrEqual(geometry.blankRight + 1);
    }

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-svg-placeholder-generator-320.png'),
      fullPage: true,
    });
  });
});
