import AxeBuilder from '@axe-core/playwright';
import { Page, expect, test } from '@playwright/test';

/** Turns analytics on with a made-up ID and stands in for Google, so nothing leaves the machine. */
async function withAnalytics(page: Page, id = 'G-TEST'): Promise<string[]> {
  const asked: string[] = [];
  await page.route('https://www.googletagmanager.com/**', (route) => {
    asked.push(route.request().url());
    return route.fulfill({ contentType: 'text/javascript', body: 'window.gaRan = true;' });
  });
  await page.route(
    (url) => url.pathname === '/',
    async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        /name="ga-id" content="[^"]*"/,
        `name="ga-id" content="${id}"`,
      );
      await route.fulfill({ response, body });
    },
  );
  return asked;
}

const events = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { dataLayer?: IArguments[] }).dataLayer ?? [])
      .filter((entry) => entry[0] === 'event')
      .map((entry) => entry[1] as string),
  );

const question = (page: Page) => page.getByRole('region', { name: 'Analytics cookies' });

test('asks nothing and shows no notice without a measurement ID', async ({ page }) => {
  await withAnalytics(page, '');
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  await expect(question(page)).toHaveCount(0);
  await expect(page.locator('#privacy')).toHaveCount(0);
});

test('requests nothing from Google until the visitor accepts', async ({ page }) => {
  const asked = await withAnalytics(page);
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(question(page)).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(asked).toEqual([]);

  await question(page).getByRole('button', { name: 'Accept' }).click();
  await expect(question(page)).toHaveCount(0);
  // The script runs under the real content policy.
  await page.waitForFunction(() => 'gaRan' in window);
  expect(asked).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-TEST']);
  expect(errors).toEqual([]);

  await page.locator('#experience').getByRole('link', { name: 'Download CV (PDF)' }).click();
  expect(await events(page)).toContain('cv_download');

  await page.reload();
  await page.waitForFunction(() => 'gaRan' in window);
  await expect(question(page)).toHaveCount(0);
});

test('remembers a refusal and lets it be changed', async ({ page }) => {
  const asked = await withAnalytics(page);
  await page.goto('/');
  await question(page).getByRole('button', { name: 'Decline' }).click();
  await page.reload();
  await page.waitForLoadState('networkidle');

  await expect(question(page)).toHaveCount(0);
  expect(asked).toEqual([]);

  await page.getByRole('button', { name: 'Cookie settings' }).click();
  await question(page).getByRole('button', { name: 'Accept' }).click();
  await page.waitForFunction(() => 'gaRan' in window);
});

test('applies a refusal made in another tab', async ({ context, page }) => {
  await withAnalytics(page);
  await page.goto('/');
  await question(page).getByRole('button', { name: 'Accept' }).click();
  const other = await context.newPage();
  await withAnalytics(other);
  await other.goto('/');
  await other.getByRole('button', { name: 'Cookie settings' }).click();
  await question(other).getByRole('button', { name: 'Decline' }).click();

  await page.waitForFunction(
    () => (window as unknown as Record<string, unknown>)['ga-disable-G-TEST'] === true,
  );
});
