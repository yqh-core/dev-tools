import { expect, test } from '@playwright/test';

type WindowWithCameraPermissionCounter = Window & {
  __cameraPermissionRequests?: number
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

    // The global policy stays restrictive; only the recorder route receives
    // same-origin microphone access for its explicit user-initiated workflow.
    const homepageResponse = await page.request.get('/');
    expect(homepageResponse.status()).toBe(200);
    const homepagePolicy = homepageResponse.headers()['permissions-policy'] ?? '';
    expect(homepagePolicy).toContain('geolocation=()');
    expect(homepagePolicy).toContain('microphone=()');
    expect(homepagePolicy).toContain('camera=(self)');

    const documentResponse = await page.goto('/camera-recorder/');
    expect(documentResponse?.status()).toBe(200);
    const permissionsPolicy = documentResponse?.headers()['permissions-policy'] ?? '';
    expect(permissionsPolicy).toContain('geolocation=()');
    expect(permissionsPolicy).toContain('camera=(self)');
    // Audio capture is explicitly requested by Camera Recorder after the user clicks
    // Grant permission; scope microphone access to this route and this origin.
    expect(permissionsPolicy).toContain('microphone=(self)');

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
