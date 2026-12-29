import { defineConfig } from '@playwright/test';

const port = 4350;

// Uses the installed Google Chrome, so no browser download is needed.
export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  forbidOnly: !!process.env['CI'],
  use: { baseURL: `http://127.0.0.1:${port}`, channel: 'chrome' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 850 } } },
    { name: 'phone', use: { viewport: { width: 360, height: 780 }, hasTouch: true } },
  ],
  webServer: {
    command: 'node scripts/serve.mjs',
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
