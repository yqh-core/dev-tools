import { expect, test } from '@playwright/test';

test.describe('Tool - Docker Run to Docker Compose Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docker-run-to-docker-compose-converter/');
  });

  const output = (page: import('@playwright/test').Page) => page.getByTestId('area-content');

  test('converts the default Docker command into the expected Compose fields', async ({ page }) => {
    const yaml = output(page);

    await expect(yaml).toContainText('services:');
    await expect(yaml).toContainText('nginx:');
    await expect(yaml).toContainText('image: nginx');
    await expect(yaml).toContainText('80:80');
    await expect(yaml).toContainText('/var/run/docker.sock:/tmp/docker.sock:ro');
    await expect(yaml).toContainText('restart: always');
    await expect(yaml).toContainText('max-size: 1g');
  });

  test('recomputes the Compose output when the Docker command changes', async ({ page }) => {
    const yaml = output(page);
    await page.getByLabel('Your docker run command:').fill('docker run --name web -p 8080:80 nginx:alpine');

    await expect(yaml).toContainText(/image:\s*['"]?nginx:alpine['"]?/);
    await expect(yaml).toContainText('container_name: web');
    await expect(yaml).toContainText('8080:80');
    await expect(yaml).not.toContainText('/var/run/docker.sock:/tmp/docker.sock:ro');
  });

  test('explains Docker options that cannot be translated without hiding the YAML', async ({ page }) => {
    await page.getByLabel('Your docker run command:').fill('docker run --rm -p 8080:80 nginx:alpine');

    await expect(page.getByText('The option "--rm" could not be translated to docker-compose.yml.', { exact: true })).toBeVisible();
    await expect(output(page)).toContainText(/image:\s*['"]?nginx:alpine['"]?/);
    await expect(output(page)).toContainText('8080:80');
  });

  test('explains recognized options that are not implemented yet', async ({ page }) => {
    await page.getByLabel('Your docker run command:').fill('docker run --cidfile /tmp/container.id nginx');

    await expect(page.getByText('The option "--cidfile" is not yet implemented.', { exact: true })).toBeVisible();
    await expect(output(page)).toContainText('image: nginx');
  });

  test('shows parser errors for unknown Docker options instead of silently ignoring them', async ({ page }) => {
    await page.getByLabel('Your docker run command:').fill('docker run --not-real nginx');

    await expect(page.getByText('Unknown option: not-real', { exact: true })).toBeVisible();
    await expect(output(page)).toContainText('image: nginx');
  });

  test('copies the generated YAML and downloads it with the Compose filename', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const outputCard = output(page).locator('xpath=ancestor::*[.//button][1]');
    await outputCard.getByRole('button').first().click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('services:');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download docker-compose.yml' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('docker-compose.yml');
  });

  test('keeps the converter usable without horizontal overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.getByLabel('Your docker run command:').fill('docker run -p 8080:80 nginx:alpine');

    await expect(output(page)).toContainText('8080:80');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
