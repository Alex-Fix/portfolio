// Redraws public/og-image.png (1200x630). Run by hand when the name or tagline changes.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const font = readFileSync('public/fonts/inter.woff2').toString('base64');
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: Inter; src: url(data:font/woff2;base64,${font}); }
  body { margin: 0; height: 630px; display: grid; place-content: center; text-align: center;
    background: #070604; color: #f8f1e0; font: 34px Inter; }
  h1 { font-size: 76px; margin: 24px 0; color: #d9a441; letter-spacing: -2px; }
  p { margin: 0; }
</style>
<p>Alex Papish · Software Engineer</p>
<h1>From design to deployment.</h1>
<p>Agentic Development · .NET · Angular · DevOps</p>`);
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
