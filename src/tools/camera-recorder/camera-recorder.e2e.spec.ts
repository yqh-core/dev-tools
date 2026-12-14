import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

type WindowWithCameraPermissionCounter = Window & {
  __cameraPermissionRequests?: number
};

test.describe('P1 browser acceptance - Camera Recorder permission boundary', () => {
  test('keeps microphone access route-scoped and does not request media before user action', async ({ page }, testInfo) => {
    // Playwright Verify serves the built app with local Vite Preview, which does not
    // execute Cloudflare Pages' _headers rules. Assert the deployed header source
    // contract here; validate the user interaction in the browser below.
    const headerSource = await readFile(new URL('../../../public/_headers', import.meta.url), 'utf8');
    expect(headerSource).toContain('Permissions-Policy: geolocation=(), microphone=(), camera=(self)');
    for (const route of ['/camera-recorder', '/camera-recorder/', '/camera-recorder/*']) {
      const escapedRoute = route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const routeRule = new RegExp(
        `^${escapedRoute}\\r?\\n[\\t ]*! Permissions-Policy\\r?\\n[\\t ]*Permissions-Policy: geolocation=\\(\\), microphone=\\(self\\), camera=\\(self\\)$`,
        'm',
      );
      expect(headerSource).toMatch(routeRule);
    }

    await page.addInitScript(() => {
      Object.defineProperty(window, '__cameraPermissionRequests', {
        configurable: true,
        writable: true,
        value: 0,
      });

      const mediaDevices = navigator.mediaDevices;
      if (mediaDevices) {
        Object.defineProperty(mediaDevices, 'getUserMedia', {
          configurable: true,
          value: async () => {
            const testWindow = window as WindowWithCameraPermissionCounter;
            testWindow.__cameraPermissionRequests = (testWindow.__cameraPermissionRequests ?? 0) + 1;
            throw new DOMException('Permission denied by browser test', 'NotAllowedError');
          },
        });
      }

      // Keep the permission state deterministic without granting real hardware access.
      const permissions = navigator.permissions;
      const originalQuery = permissions.query.bind(permissions);
      const cameraPermissionStatus = new EventTarget() as unknown as PermissionStatus;
      Object.defineProperty(cameraPermissionStatus, 'state', { value: 'prompt' });
      Object.defineProperty(permissions, 'query', {
        configurable: true,
        value: async (descriptor: { name: string }) => {
          if (descriptor.name === 'camera') {
            return cameraPermissionStatus;
          }
          return originalQuery(descriptor as PermissionDescriptor);
        },
      });
    });

    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/camera-recorder/');

    const permissionButton = page.getByRole('button', { name: 'Grant permission', exact: true });
    await expect(permissionButton).toBeVisible();
    await expect.poll(() => page.evaluate(() => (window as WindowWithCameraPermissionCounter).__cameraPermissionRequests ?? -1)).toBe(0);

    await permissionButton.click();
    await expect.poll(() => page.evaluate(() => (window as WindowWithCameraPermissionCounter).__cameraPermissionRequests ?? -1)).toBe(1);
    await expect(page.getByText(/Your browser has blocked permission request or does not support it/)).toBeVisible();

    await page.setViewportSize({ width: 320, height: 844 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-camera-recorder-320.png'),
      fullPage: true,
    });
  });
});
