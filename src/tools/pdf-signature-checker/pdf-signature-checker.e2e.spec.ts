import { fileURLToPath } from 'node:url';

import { expect, test } from '@playwright/test';

const fixturePath = (name: string) => fileURLToPath(new URL(`./__fixtures__/${name}`, import.meta.url));

async function uploadFixture(page: import('@playwright/test').Page, name: string) {
  await page.locator('input[type="file"]').setInputFiles(fixturePath(name));
}

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P0 browser acceptance - PDF signature checker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pdf-signature-checker');
  });

  test('Has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('PDF Signature Checker — Verify PDF Signatures & Certificates - DigDevBox');
  });

  test('distinguishes non-PDF, unsigned, unsupported and truncated files', async ({ page }) => {
    await uploadFixture(page, 'not-a-pdf.pdf');
    await expect(page.getByTestId('failure')).toContainText('Not a readable PDF');

    await uploadFixture(page, 'unsigned.pdf');
    await expect(page.getByTestId('failure')).toContainText('No digital signature found');
    await expect(page.getByTestId('failure')).toContainText('normal for an unsigned document');

    await uploadFixture(page, 'unsupported-signature.pdf');
    await expect(page.getByTestId('failure')).toContainText('Signature format not supported');
    await expect(page.getByTestId('failure')).toContainText('adbe.pkcs7.sha1');

    await uploadFixture(page, 'corrupt-truncated.pdf');
    await expect(page.getByTestId('failure')).toContainText('Couldn’t read the PDF structure');
  });

  test('separates signature integrity from certificate trust and detects tampering', async ({ page }) => {
    await uploadFixture(page, 'signed-intact-untrusted.pdf');
    await expect(page.getByTestId('summary')).toContainText('cryptographically intact, but the certificate is not trusted');
    await expect(page.getByTestId('axis-integrity')).toContainText('Intact');
    await expect(page.getByTestId('axis-trust')).toContainText('Not trusted');
    await expect(page.getByTestId('axis-validity')).toContainText('Within validity');

    await uploadFixture(page, 'signed-tampered.pdf');
    await expect(page.getByTestId('summary')).toContainText('content changed after signing');
    await expect(page.getByTestId('axis-integrity')).toContainText('Modified');
  });

  test('renders unsigned and signed result states without horizontal overflow at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });

    await uploadFixture(page, 'unsigned.pdf');
    const unsignedFailure = page.getByTestId('failure');
    await expect(unsignedFailure).toBeVisible();
    await expect(unsignedFailure).toContainText('No digital signature found');
    await expectNoHorizontalOverflow(page);
    await unsignedFailure.scrollIntoViewIfNeeded();
    await page.screenshot({
      path: testInfo.outputPath('p0-seo-pdf-signature-checker-unsigned-320.png'),
    });

    await uploadFixture(page, 'signed-intact-untrusted.pdf');
    const signedSummary = page.getByTestId('summary');
    await expect(signedSummary).toBeVisible();
    await expect(signedSummary).toContainText('cryptographically intact, but the certificate is not trusted');
    await expect(page.getByTestId('axis-integrity')).toContainText('Intact');
    await expect(page.getByTestId('axis-trust')).toContainText('Not trusted');
    const signatureStatus = page.getByTestId('signature-status');
    await expect(signatureStatus).toBeVisible();
    await expect(signatureStatus).toContainText('Intact');
    await expect(signatureStatus).toContainText('Not trusted');
    await expect(signatureStatus).toContainText('Within validity');
    await expectNoHorizontalOverflow(page);
    await signatureStatus.scrollIntoViewIfNeeded();
    await page.screenshot({
      path: testInfo.outputPath('p0-seo-pdf-signature-checker-signed-320.png'),
    });
  });
});
