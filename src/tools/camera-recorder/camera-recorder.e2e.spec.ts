import { type Page, expect, test } from '@playwright/test';

type WindowWithCameraPermissionCounter = Window & {
  __cameraPermissionRequests?: number;
};

test.describe('P1 browser acceptance - Camera Recorder permission boundary', () => {
  test('does not request camera or microphone access until the user clicks Grant permission', async ({ page }, testInfo) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, '__cameraPermissionRequests', {
        configurable: true,
        writable: true,
        value: 0,
      });

      const mediaDevices = navigator.mediaDevices;
      if (mediaDevices?.getUserMedia) {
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
      if (permissions?.query) {
        const originalQuery = permissions.query.bind(permissions);
        Object.defineProperty(permissions, 'query', {
          configurable: true,
          value: async (descriptor: PermissionDescriptor) => {
            if (descriptor.name === 'camera') {
              return {
                state: 'prompt',
                onchange: null,
                addEventListener() {},
                removeEventListener() {},
              } as PermissionStatus;
            }
            return originalQuery(descriptor);
          },
        });
      }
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
