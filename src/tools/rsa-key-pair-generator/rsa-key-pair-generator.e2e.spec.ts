import forge from 'node-forge';
import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - RSA Key Pair Generator', () => {
  test('generates a parseable PEM public/private pair with matching RSA parameters', async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/rsa-key-pair-generator/');

    const publicOutput = page.locator('pre').filter({ hasText: 'BEGIN PUBLIC KEY' });
    const privateOutput = page.locator('pre').filter({ hasText: 'BEGIN RSA PRIVATE KEY' });
    await expect(publicOutput).toContainText('BEGIN PUBLIC KEY', { timeout: 90000 });
    await expect(privateOutput).toContainText('BEGIN RSA PRIVATE KEY', { timeout: 90000 });

    const publicPem = await publicOutput.innerText();
    const privatePem = await privateOutput.innerText();
    const publicKey = forge.pki.publicKeyFromPem(publicPem);
    const privateKey = forge.pki.privateKeyFromPem(privatePem);
    expect(publicKey.n.compareTo(privateKey.n) === 0).toBe(true);
    expect(publicKey.e.compareTo(privateKey.e) === 0).toBe(true);

    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
    // Do not capture this screen: it contains a generated private key.
  });
});
