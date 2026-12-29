import { expect, test } from '@playwright/test';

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
