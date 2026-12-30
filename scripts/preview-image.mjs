import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { home } from '../src/copy/en.ts';

const root = new URL('../', import.meta.url);
const font = readFileSync(new URL('src/assets/fonts/figtree-latin-wght-normal.woff2', root), 'base64');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('dist/index.html', root).href);
const machine = await page.locator('[data-machine=app]').first().innerHTML();

await page.setContent(`
  <style>
    @font-face { font-family: Figtree; font-weight: 300 900; src: url(data:font/woff2;base64,${font}); }
    :root { --color-paper: #fff; --color-line: #111; --color-accent: #ff9100; --color-on-accent: #111; }
    body { margin: 0; padding: 64px 72px; color: #111; background: #fff; font-family: Figtree; }
    h1 { margin: 0; font-size: 100px; font-weight: 900; line-height: 1; letter-spacing: -0.035em; white-space: nowrap; }
    p { margin: 20px 0 0; font-size: 38px; font-weight: 500; }
    ul { position: absolute; left: 72px; bottom: 60px; margin: 0; padding: 0; list-style: none; font-size: 30px; line-height: 1.5; }
    li:last-child { font-weight: 800; }
    svg { position: absolute; right: 72px; bottom: 56px; width: 660px; overflow: visible; }
  </style>
  <h1>${home.name}</h1>
  <p>${home.previewRole}</p>
  <ul>${home.previewDetails.map((line) => `<li>${line}</li>`).join('')}</ul>
  ${machine}`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('public/preview.png', root)) });
await browser.close();
