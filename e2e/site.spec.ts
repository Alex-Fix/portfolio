import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('passes the automatic accessibility checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#alexos .device').scrollIntoViewIfNeeded();
  await expect(page.locator('app-os .lock')).toHaveCount(0);
  const { violations } = await new AxeBuilder({ page }).analyze();

  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([]);
});

test('fits the narrowest phones and a phone on its side', async ({ page }) => {
  for (const [width, height] of [
    [320, 640],
    [667, 375],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      `${width}x${height}`,
    ).toBeLessThanOrEqual(0);
  }
});

test('loads under the real security headers without errors or third parties', async ({
  page,
  baseURL,
}) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL!)) problems.push(`third party: ${request.url()}`);
  });

  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('From design to deployment.');
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].map((face) => `${face.family} ${face.status}`);
  });
  expect(fonts).toContain('Inter loaded');
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});

test('has the text and metadata without JavaScript', async ({ request }) => {
  const html = await (await request.get('/')).text();

  expect(html).toContain('From design to deployment.');
  expect(html).toContain('rel="canonical" href="https://alexfix.dev/"');
  const json = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1];
  expect(JSON.parse(json ?? '').mainEntity.name).toBe('Alex Papish');
});

test('serves the files for crawlers and AI tools', async ({ request }) => {
  for (const [path, expected] of [
    ['/robots.txt', 'Sitemap: https://alexfix.dev/sitemap.xml'],
    ['/sitemap.xml', '<loc>https://alexfix.dev/</loc>'],
    ['/llms.txt', '# Alex Papish'],
    ['/llms.txt', 'Alex (Oleksandr) Papish, Teesside, UK'],
    ['/3rdpartylicenses.txt', '@angular/core'],
    ['/fonts/inter-LICENSE.txt', 'SIL OPEN FONT LICENSE'],
  ]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(await response.text(), path).toContain(expected);
  }
  expect((await request.get('/og-image.png')).status()).toBe(200);
  expect((await request.get('/favicon.svg')).status()).toBe(200);
});

test('answers unknown addresses with a 404 page', async ({ request }) => {
  const response = await request.get('/nothing-here');

  expect(response.status()).toBe(404);
  expect(await response.text()).toContain('Page not found');
});

test('caches hashed files for a year and the page not at all', async ({ request }) => {
  const page = await request.get('/');
  expect(page.headers()['cache-control']).toBeUndefined();
  const script = /src="(main-[^"]+\.js)"/.exec(await page.text())?.[1];
  const response = await request.get(`/${script}`);
  expect(response.headers()['cache-control']).toContain('immutable');
});

test('shows every section and fits the screen', async ({ page }) => {
  await page.goto('/');

  for (const id of ['work', 'highlights', 'experience', 'skills', 'contact']) {
    await expect(page.locator(`#${id} h2`), id).toBeVisible();
  }
  for (const image of await page.locator('img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).not.toBe(0);
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);
  const small = await page
    .locator('nav a, summary, #contact a, #experience a, .links a')
    .evaluateAll((all) => all.filter((el) => el.getBoundingClientRect().height < 44).length);
  expect(small).toBe(0);
});

test('opens the rest of the About text with the keyboard', async ({ page }) => {
  await page.goto('/');
  const rest = page.getByText('My core stack is .NET, Angular and DevOps.');

  await expect(rest).toBeHidden();
  await page.locator('#about summary').focus();
  await page.keyboard.press('Enter');
  await expect(rest).toBeVisible();
});

test('offers the CV as a PDF', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.locator('#experience a[download]').getAttribute('href');
  const response = await request.get(`/${href}`);

  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('lights the chip while scrolling and explains a core on click', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('app-chip.scrolls')).toBeAttached();
  await expect(page.locator('.core.lit')).toHaveCount(0);

  await page.evaluate(() => {
    const chip = document.querySelector('app-chip')!;
    const end = chip.getBoundingClientRect().bottom + scrollY - innerHeight;
    scrollTo({ top: end, behavior: 'instant' });
  });
  await expect(page.locator('.core.lit')).toHaveCount(9);
  await page.getByRole('button', { name: 'DevOps' }).click();
  await expect(page.locator('.info')).toHaveText('DevOps on every previous project.');
});

test('shows everything at once with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(page.locator('.core.lit')).toHaveCount(9);
  await expect(page.locator('app-chip.scrolls')).toHaveCount(0);
  await expect(page.getByText('your data stays yours')).toBeVisible();
});

test('lists the core descriptions without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.getByText('Data access in .NET.')).toBeVisible();
  await context.close();
});

test('does not pin the chip on a short screen', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 375 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(page.locator('.core.lit')).toHaveCount(9);
  await expect(page.locator('#chip .stage')).toHaveCSS('position', 'static');
  await page.getByRole('button', { name: 'DevOps' }).click();
  await page.locator('.info').scrollIntoViewIfNeeded();
  await expect(page.locator('.info')).toBeInViewport();
});

test('opens AlexOS from the button and uses it', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await page.locator('#alexos').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Open AlexOS' }).click();
  const os = page.locator('app-os');
  await expect(os.locator('.lock')).toHaveCount(0);

  await os.getByRole('button', { name: 'Search', exact: true }).click();
  await os.getByRole('combobox', { name: 'Search apps' }).fill('term');
  await page.keyboard.press('Enter');
  const input = os.getByRole('textbox', { name: 'Terminal input' });
  await input.fill('projects');
  await input.press('Enter');
  await expect(os.locator('.term pre')).toContainText('cipheroom');

  await page.keyboard.press('Escape');
  await expect(os.getByRole('region', { name: 'alex: zsh' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Leave AlexOS ↓' }).click();
  await expect(page.locator('body')).not.toHaveClass(/in-os/);
  expect(errors).toEqual([]);
});

test('shows AlexOS framed, without the scroll effect, with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#alexos .device').scrollIntoViewIfNeeded();

  await expect(page.locator('app-os .lock')).toHaveCount(0);
  await expect(page.locator('#alexos .stage')).toHaveCSS('position', 'relative');
});

test('keeps the keyboard inside AlexOS as windows open and close', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#alexos .device').scrollIntoViewIfNeeded();
  const os = page.locator('app-os');
  await expect(os.locator('.lock, .dock').first()).toBeAttached();
  const locked = os.locator('.lock');
  if (await locked.isVisible()) await locked.press('Enter');
  await expect(locked).toHaveCount(0);

  await os.focus();
  await page.keyboard.press('Control+k');
  await expect(os.getByRole('combobox', { name: 'Search apps' })).toBeFocused();
  await page.keyboard.type('mail');
  await page.keyboard.press('Enter');
  await expect(os.locator('[data-app="mail"]')).toBeFocused();

  await page.keyboard.press('Control+k');
  await os.getByRole('button', { name: 'Close search' }).click();
  await expect(os.locator('.spotlight')).toHaveCount(0);

  await os.locator('[data-app="mail"]').focus();
  await page.keyboard.press('Escape');
  await expect(os.locator('[data-app="mail"]')).toHaveCount(0);
  expect(await page.evaluate(() => !!document.activeElement?.closest('app-os'))).toBe(true);
});
