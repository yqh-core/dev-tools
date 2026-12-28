import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

const CONSENT_KEY = 'digdevbox.analytics-consent.v1';

test('renders the task-first hero headline in both supported locales', async ({ browser }, testInfo) => {
  const cases = [
    { name: 'english-narrow-320', locale: 'en-US', htmlLang: 'en', title: 'Tools for real developer tasks.', width: 320, height: 740 },
    { name: 'english-mobile-360', locale: 'en-US', htmlLang: 'en', title: 'Tools for real developer tasks.', width: 360, height: 800 },
    { name: 'english-mobile', locale: 'en-US', htmlLang: 'en', title: 'Tools for real developer tasks.', width: 390, height: 844 },
    { name: 'english-desktop', locale: 'en-US', htmlLang: 'en', title: 'Tools for real developer tasks.', width: 1440, height: 900 },
    { name: 'chinese-narrow-320', locale: 'zh-CN', htmlLang: 'zh-CN', title: '面向真实开发任务的工具。', width: 320, height: 740 },
    { name: 'chinese-mobile-360', locale: 'zh-CN', htmlLang: 'zh-CN', title: '面向真实开发任务的工具。', width: 360, height: 800 },
    { name: 'chinese-mobile', locale: 'zh-CN', htmlLang: 'zh-CN', title: '面向真实开发任务的工具。', width: 390, height: 844 },
    { name: 'chinese-desktop', locale: 'zh-CN', htmlLang: 'zh-CN', title: '面向真实开发任务的工具。', width: 1440, height: 900 },
  ] as const;

  for (const item of cases) {
    const baseUrl = String(testInfo.project.use.baseURL ?? 'http://localhost:5050');
    const context = await browser.newContext({
      locale: item.locale,
      viewport: { width: item.width, height: item.height },
    });
    const page = await context.newPage();
    await page.goto(new URL('/', baseUrl).toString(), { waitUntil: 'domcontentloaded' });

    const heading = page.locator('h1.home-hero-title');
    await expect(heading).toHaveText(item.title);
    await expect(page.locator('html')).toHaveAttribute('lang', item.htmlLang);
    if (item.locale === 'en-US') {
      // The SEO title deliberately remains unchanged; the visible H1 is a separate assertion.
      await expect(page).toHaveTitle(/Free Online Developer Tools/);
    }

    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(item.width);

    const screenshot = await page.screenshot({ animations: 'disabled', fullPage: false });
    await testInfo.attach(`homepage-hero-${item.name}`, {
      body: screenshot,
      contentType: 'image/png',
    });
    await context.close();
  }
});

test('restores a saved locale when the browser language prefers the other locale', async ({ browser }, testInfo) => {
  const scenarios = [
    {
      name: 'saved-chinese-browser-english',
      browserLocale: 'en-US',
      savedLocale: 'zh',
      htmlLang: 'zh-CN',
      title: '面向真实开发任务的工具。',
    },
    {
      name: 'saved-english-browser-chinese',
      browserLocale: 'zh-CN',
      savedLocale: 'en',
      htmlLang: 'en',
      title: 'Tools for real developer tasks.',
    },
  ] as const;
  const viewports = [
    { name: 'mobile-320x740', width: 320, height: 740 },
    { name: 'mobile-360x800', width: 360, height: 800 },
    { name: 'mobile-390x844', width: 390, height: 844 },
    { name: 'desktop-1440x900', width: 1440, height: 900 },
  ] as const;
  const baseUrl = String(testInfo.project.use.baseURL ?? 'http://localhost:5050');
  const outputDirectory = resolve('artifacts/homepage-visual');
  await mkdir(outputDirectory, { recursive: true });

  for (const scenario of scenarios) {
    for (const viewport of viewports) {
      const context = await browser.newContext({
        locale: scenario.browserLocale,
        viewport: { width: viewport.width, height: viewport.height },
      });
      const page = await context.newPage();
      await page.addInitScript((savedLocale: string) => {
        localStorage.setItem('locale', savedLocale);
      }, scenario.savedLocale);

      const assertSavedLocale = async () => {
        await expect(page.locator('h1.home-hero-title')).toHaveText(scenario.title);
        await expect(page.locator('html')).toHaveAttribute('lang', scenario.htmlLang);
        await expect(page.getByRole('searchbox')).toBeVisible();
        const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(documentWidth).toBeLessThanOrEqual(viewport.width);
      };

      await page.goto(new URL('/', baseUrl).toString(), { waitUntil: 'domcontentloaded' });
      await assertSavedLocale();
      await page.reload({ waitUntil: 'domcontentloaded' });
      await assertSavedLocale();
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      const metrics = await page.evaluate(() => ({
        viewport: { width: window.innerWidth, height: window.innerHeight },
        documentWidth: document.documentElement.scrollWidth,
        htmlLang: document.documentElement.lang,
        heroTitle: document.querySelector('h1.home-hero-title')?.textContent?.replace(/[\s\u00A0]+/g, ' ').trim() ?? null,
        storedLocale: localStorage.getItem('locale'),
        browserLanguage: navigator.language,
      }));
      const screenshot = await page.screenshot({ animations: 'disabled', fullPage: false });
      const basename = `saved-locale-${scenario.name}-${viewport.name}`;
      await writeFile(resolve(outputDirectory, `${basename}.png`), screenshot);
      await writeFile(resolve(outputDirectory, `${basename}.json`), JSON.stringify(metrics, null, 2));
      await testInfo.attach(basename, {
        body: screenshot,
        contentType: 'image/png',
      });
      await testInfo.attach(`${basename}-metrics`, {
        body: JSON.stringify(metrics, null, 2),
        contentType: 'application/json',
      });
      await context.close();
    }
  }
});

test('captures a non-blocking homepage first fold at mobile and desktop viewports', async ({ page }, testInfo) => {
  const cases = [
    { name: 'mobile-320x740', width: 320, height: 740 },
    { name: 'mobile-360x800', width: 360, height: 800 },
    { name: 'mobile-390x844', width: 390, height: 844 },
    { name: 'desktop-1440x900', width: 1440, height: 900 },
  ] as const;

  const outputDirectory = resolve('artifacts/homepage-visual');
  await mkdir(outputDirectory, { recursive: true });

  for (const viewport of cases) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    await expect(page.locator('.home-hero')).toBeVisible();
    await expect(page.getByRole('searchbox')).toBeVisible();
    const quickSearch = page.getByRole('group', { name: 'Quick task searches' });
    await expect(quickSearch).toBeVisible();
    const consent = page.locator('#digdevbox-analytics-consent');
    await expect(consent).toBeVisible();
    await expect(consent).toHaveAttribute('data-placement', 'home-inline');
    await expect(consent.getByRole('button', { name: 'Accept analytics' })).toBeVisible();
    await expect(consent.getByRole('button', { name: 'Reject analytics' })).toBeVisible();
    await expect(page.locator('#home-featured .featured-task-card').first()).toBeVisible();

    const metrics = await page.evaluate(() => {
      const selectors = [
        ['hero', '.home-hero'],
        ['title', '.home-hero-title'],
        ['search', '.hero-search'],
        ['quickSearch', '.hero-quick-search'],
        ['preview', '.home-hero-preview'],
        ['previewTeaser', '.hero-preview-topline-mobile'],
        ['featuredTasks', '#home-featured'],
        ['firstFeaturedCard', '#home-featured .featured-task-card'],
        ['consent', '#digdevbox-analytics-consent'],
      ] as const;

      const rect = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) {
          return null;
        }
        const box = element.getBoundingClientRect();
        return {
          top: Math.round(box.top),
          bottom: Math.round(box.bottom),
          left: Math.round(box.left),
          right: Math.round(box.right),
          width: Math.round(box.width),
          height: Math.round(box.height),
          insideViewport: box.top >= 0 && box.bottom <= window.innerHeight,
        };
      };
      const overlaps = (first: ReturnType<typeof rect>, second: ReturnType<typeof rect>) => {
        if (!first || !second) {
          return false;
        }
        return first.left < second.right
          && first.right > second.left
          && first.top < second.bottom
          && first.bottom > second.top;
      };

      const elements = Object.fromEntries(selectors.map(([name, selector]) => [name, rect(selector)]));
      const previewDisclosure = document.querySelector('details.home-hero-preview-disclosure');
      const consentElement = document.querySelector('#digdevbox-analytics-consent');
      const acceptButton = consentElement?.querySelector('button');
      const rejectButton = consentElement?.querySelectorAll('button')[1];
      const hero = elements.hero;
      const consentRect = elements.consent;
      const previewRect = elements.preview;
      const firstCardRect = elements.firstFeaturedCard;

      const toolbar = document.querySelector('.privacy-settings-toolbar')?.parentElement;
      const privacyButton = document.querySelector('.privacy-settings-toolbar');
      const searchButton = toolbar
        ? [...toolbar.querySelectorAll('button')].find(button => /search/i.test(button.textContent ?? ''))
        : null;
      const toolbarRect = toolbar?.getBoundingClientRect();
      const buttonMetrics = (element: Element | null | undefined) => {
        if (!element) {
          return null;
        }
        const box = element.getBoundingClientRect();
        return {
          left: Math.round(box.left),
          right: Math.round(box.right),
          width: Math.round(box.width),
          height: Math.round(box.height),
          clientWidth: (element as HTMLElement).clientWidth,
          scrollWidth: (element as HTMLElement).scrollWidth,
        };
      };

      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        documentWidth: document.documentElement.scrollWidth,
        toolbar: toolbarRect
          ? {
              left: Math.round(toolbarRect.left),
              right: Math.round(toolbarRect.right),
              width: Math.round(toolbarRect.width),
              scrollWidth: toolbar ? (toolbar as HTMLElement).scrollWidth : 0,
              clientWidth: toolbar ? (toolbar as HTMLElement).clientWidth : 0,
            }
          : null,
        privacyButton: buttonMetrics(privacyButton),
        privacyLabels: {
          ariaLabel: privacyButton?.getAttribute('aria-label') ?? null,
          wideVisible: Boolean(privacyButton?.querySelector('.privacy-settings-toolbar__wide')
            && getComputedStyle(privacyButton.querySelector('.privacy-settings-toolbar__wide')!).display !== 'none'),
          compactVisible: Boolean(privacyButton?.querySelector('.privacy-settings-toolbar__compact')
            && getComputedStyle(privacyButton.querySelector('.privacy-settings-toolbar__compact')!).display !== 'none'),
        },
        searchButton: buttonMetrics(searchButton),
        previewExpanded: previewDisclosure?.hasAttribute('open') ?? false,
        consentPlacement: consentElement?.getAttribute('data-placement') ?? null,
        consentPosition: consentElement ? getComputedStyle(consentElement).position : null,
        consentAcceptHeight: acceptButton ? Math.round(acceptButton.getBoundingClientRect().height) : 0,
        consentRejectHeight: rejectButton ? Math.round(rejectButton.getBoundingClientRect().height) : 0,
        consentOverlapsPreview: overlaps(consentRect, previewRect),
        consentOverlapsFirstFeaturedCard: overlaps(consentRect, firstCardRect),
        consentFollowsHero: Boolean(hero && consentRect && consentRect.top >= hero.bottom),
        elements,
      };
    });

    expect(metrics.documentWidth).toBeLessThanOrEqual(viewport.width);
    expect(metrics.toolbar).not.toBeNull();
    expect(metrics.toolbar!.left).toBeGreaterThanOrEqual(0);
    expect(metrics.toolbar!.right).toBeLessThanOrEqual(viewport.width);
    expect(metrics.privacyButton).not.toBeNull();
    expect(metrics.privacyButton!.right).toBeLessThanOrEqual(viewport.width);
    expect(metrics.privacyButton!.scrollWidth).toBeLessThanOrEqual(metrics.privacyButton!.clientWidth + 1);
    expect(metrics.privacyLabels.ariaLabel).toBeTruthy();
    if (viewport.width <= 380) {
      expect(metrics.privacyLabels.wideVisible).toBe(false);
      expect(metrics.privacyLabels.compactVisible).toBe(true);
    }
    else {
      expect(metrics.privacyLabels.wideVisible).toBe(true);
      expect(metrics.privacyLabels.compactVisible).toBe(false);
    }
    expect(metrics.searchButton).not.toBeNull();
    expect(metrics.searchButton!.scrollWidth).toBeLessThanOrEqual(metrics.searchButton!.clientWidth + 1);
    expect(metrics.elements.quickSearch?.insideViewport).toBe(true);
    expect(metrics.consentPlacement).toBe('home-inline');
    expect(metrics.consentPosition).toBe('relative');
    expect(metrics.consentFollowsHero).toBe(true);
    expect(metrics.consentAcceptHeight).toBeGreaterThanOrEqual(44);
    expect(metrics.consentRejectHeight).toBeGreaterThanOrEqual(44);
    expect(metrics.consentOverlapsPreview).toBe(false);
    expect(metrics.consentOverlapsFirstFeaturedCard).toBe(false);

    if (viewport.width <= 600) {
      expect(metrics.elements.preview).not.toBeNull();
      expect(metrics.elements.preview!.top).toBeLessThanOrEqual(720);
      expect(metrics.elements.preview!.top).toBeLessThan(viewport.height);
      expect(metrics.elements.previewTeaser).not.toBeNull();
      expect(metrics.elements.previewTeaser!.top).toBeGreaterThanOrEqual(0);
      expect(metrics.elements.previewTeaser!.bottom).toBeLessThanOrEqual(viewport.height);
      expect(metrics.previewExpanded).toBe(false);
    }

    const screenshot = await page.screenshot({
      animations: 'disabled',
      fullPage: false,
      type: 'png',
    });
    const screenshotPath = resolve(outputDirectory, `homepage-${viewport.name}.png`);
    await writeFile(screenshotPath, screenshot);
    await writeFile(
      resolve(outputDirectory, `homepage-${viewport.name}.json`),
      JSON.stringify(metrics, null, 2),
    );
    await testInfo.attach(`homepage-${viewport.name}`, {
      body: screenshot,
      contentType: 'image/png',
    });
    await testInfo.attach(`homepage-${viewport.name}-layout-metrics`, {
      body: JSON.stringify(metrics, null, 2),
      contentType: 'application/json',
    });
  }
});

test('keeps analytics denied after Reject and allows users to reopen privacy settings', async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on('request', (request) => {
    if (/googletagmanager\.com|google-analytics\.com/i.test(request.url())) {
      analyticsRequests.push(request.url());
    }
  });
  await page.route('https://www.googletagmanager.com/**', route => route.abort());

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const consent = page.locator('#digdevbox-analytics-consent');
  await expect(consent).toHaveAttribute('data-placement', 'home-inline');
  await consent.getByRole('button', { name: 'Reject analytics' }).click();

  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), CONSENT_KEY)).toBe('rejected');
  await expect(consent).toHaveCount(0);
  const settings = page.locator('[data-privacy-settings]');
  await expect(settings).toBeVisible();
  await settings.click();
  const dialog = page.getByRole('dialog', { name: 'Privacy settings' });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('Current choice: optional analytics is disabled.');
  await expect(dialog.getByRole('button', { name: 'Accept analytics' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Reject analytics' })).toBeVisible();
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog).toBeHidden();
  await page.reload({ waitUntil: 'domcontentloaded' });

  await expect(page.locator('#digdevbox-analytics-consent')).toHaveCount(0);
  const savedSettings = page.locator('[data-privacy-settings]');
  await savedSettings.click();
  await expect(page.getByRole('dialog', { name: 'Privacy settings' })).toContainText(
    'Current choice: optional analytics is disabled.',
  );
  expect(analyticsRequests).toEqual([]);
});

test('loads analytics only after explicit Accept and persists the choice', async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on('request', (request) => {
    if (/googletagmanager\.com|google-analytics\.com/i.test(request.url())) {
      analyticsRequests.push(request.url());
    }
  });
  await page.route('https://www.googletagmanager.com/**', route => route.abort());

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const consent = page.locator('#digdevbox-analytics-consent');
  await expect(consent).toHaveAttribute('data-placement', 'home-inline');
  await consent.getByRole('button', { name: 'Accept analytics' }).click();

  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), CONSENT_KEY)).toBe('accepted');
  await expect.poll(() => page.locator('script[src*="googletagmanager.com/gtag/js"]').count()).toBe(1);
  await expect.poll(() => analyticsRequests.length).toBeGreaterThan(0);

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('#digdevbox-analytics-consent')).toHaveCount(0);
  const savedSettings = page.locator('[data-privacy-settings]');
  await savedSettings.click();
  await expect(page.getByRole('dialog', { name: 'Privacy settings' })).toContainText(
    'Current choice: optional analytics is enabled.',
  );
});

test('keeps the undecided consent prompt in the normal flow on tool routes', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/percentage-calculator', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.home-hero')).toHaveCount(0);

  const consent = page.locator('#digdevbox-analytics-consent');
  await expect(consent).toBeVisible();
  await expect(consent).toHaveAttribute('data-placement', 'tool-inline');
  await expect(consent).not.toHaveCSS('position', 'fixed');
  const isBeforeWorkspace = await page.evaluate(() => {
    const prompt = document.querySelector('#digdevbox-analytics-consent');
    const workspace = document.querySelector('.tool-content');
    return Boolean(prompt && workspace && prompt.nextElementSibling === workspace);
  });
  expect(isBeforeWorkspace).toBe(true);
  await expect(consent.getByRole('button', { name: 'Accept analytics' })).toBeVisible();
  await expect(consent.getByRole('button', { name: 'Reject analytics' })).toBeVisible();
});

test('repositions the in-flow consent prompt during SPA navigation to a tool', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const consent = page.locator('#digdevbox-analytics-consent');
  await expect(consent).toHaveAttribute('data-placement', 'home-inline');
  await page.locator('.hero-preview-link').click();
  await expect(page).toHaveURL(/\/json-workspace\/?$/);
  await expect(page.locator('.home-hero')).toHaveCount(0);
  await expect(page.locator('.tool-content')).toBeVisible();
  await expect(consent).toHaveAttribute('data-placement', 'tool-inline');
  await expect(consent).not.toHaveCSS('position', 'fixed');
  const isBeforeWorkspace = await page.evaluate(() => {
    const prompt = document.querySelector('#digdevbox-analytics-consent');
    const workspace = document.querySelector('.tool-content');
    return Boolean(prompt && workspace && prompt.nextElementSibling === workspace);
  });
  expect(isBeforeWorkspace).toBe(true);
});

test('captures the violet palette in light and dark modes', async ({ page }, testInfo) => {
  const cases = [
    { theme: 'light', dark: false, primary: 'rgb(126, 69, 239)', onPrimary: 'rgb(255, 255, 255)', info: 'rgb(104, 66, 194)' },
    { theme: 'dark', dark: true, primary: 'rgb(167, 139, 250)', onPrimary: 'rgb(32, 19, 56)', info: 'rgb(185, 163, 255)' },
  ] as const;
  const viewports = [
    { name: 'mobile-320x740', width: 320, height: 740 },
    { name: 'mobile-360x800', width: 360, height: 800 },
    { name: 'mobile-390x844', width: 390, height: 844 },
    { name: 'desktop-1440x900', width: 1440, height: 900 },
  ] as const;

  const outputDirectory = resolve('artifacts/homepage-visual');
  await mkdir(outputDirectory, { recursive: true });

  for (const themeCase of cases) {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate((theme) => {
      localStorage.setItem('vueuse-color-scheme', theme);
    }, themeCase.theme);

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('dark')))
        .toBe(themeCase.dark);

      const previewDisclosure = page.locator('details.home-hero-preview-disclosure');
      const previewIsOpen = await previewDisclosure.evaluate(element => (element as HTMLDetailsElement).open);
      if (!previewIsOpen) {
        await page.locator('summary.hero-preview-topline-mobile').click();
      }

      const previewCta = page.locator('.hero-preview-link');
      const secondaryCta = page.locator('.hero-cta:not(.hero-cta-workspace)');
      await expect(previewCta).toBeVisible();
      await expect(secondaryCta).toBeVisible();

      const palette = await page.evaluate(() => {
        const root = getComputedStyle(document.documentElement);
        const preview = document.querySelector('.hero-preview-link');
        const secondary = document.querySelector('.hero-cta:not(.hero-cta-workspace)');
        if (!preview || !secondary) {
          throw new Error('Expected homepage primary and secondary actions to render');
        }
        return {
          primary: root.getPropertyValue('--dd-primary').trim(),
          onPrimary: root.getPropertyValue('--dd-on-primary').trim(),
          action: root.getPropertyValue('--main-action').trim(),
          info: root.getPropertyValue('--main-info').trim(),
          previewBackground: getComputedStyle(preview).backgroundColor,
          previewColor: getComputedStyle(preview).color,
          secondaryColor: getComputedStyle(secondary).color,
          documentWidth: document.documentElement.scrollWidth,
        };
      });

      expect(palette.primary.toLowerCase()).toBe(themeCase.dark ? '#a78bfa' : '#7e45ef');
      expect(palette.onPrimary.toLowerCase()).toBe(themeCase.dark ? '#201338' : '#ffffff');
      expect(palette.action.toLowerCase()).toBe('#814ee8');
      expect(palette.info).toBe(themeCase.dark ? '#B9A3FF' : '#6842C2');
      expect(palette.previewBackground).toBe(themeCase.primary);
      expect(palette.previewColor).toBe(themeCase.onPrimary);
      expect(palette.secondaryColor).toBe(themeCase.dark ? 'rgb(185, 163, 255)' : 'rgb(104, 66, 194)');
      expect(palette.documentWidth).toBeLessThanOrEqual(viewport.width);

      await expect(page.locator('.home-hero')).toBeVisible();
      const screenshot = await page.screenshot({
        animations: 'disabled',
        fullPage: false,
        type: 'png',
      });
      await testInfo.attach(`homepage-${themeCase.theme}-${viewport.name}`, {
        body: screenshot,
        contentType: 'image/png',
      });
      await writeFile(
        resolve(outputDirectory, `homepage-${themeCase.theme}-${viewport.name}.png`),
        screenshot,
      );
    }
  }
});
