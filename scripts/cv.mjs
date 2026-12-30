import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { cv, email } from '../src/site.ts';

const html = readFileSync(`${homedir()}/career-ops/output/cv-default.html`, 'utf8')
  .replace(/<a href="tel:[^<]*<\/a>/, '')
  .replace(/<a href="mailto:[^<]*<\/a>/, `<a href="mailto:${email}">${email}</a>`)
  .replace('Agadir, Morocco', 'Morocco')
  .replace(/<div class="edu-location">Agadir<\/div>/, '')
  .replace(/<title>[^<]*<\/title>/, '<title>El Mahdi El Jaouhari - CV</title>');

// This file is public, so stop if the CV's layout changed and something private got through.
if (html.includes('Agadir')) throw new Error('The CV still names the city. Nothing was written.');
const emails = new Set(html.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi));
if (/tel:|\+212/.test(html) || emails.size !== 1 || !emails.has(email)) {
  throw new Error('The CV still has a phone number or another email address. Nothing was written.');
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({
  path: fileURLToPath(new URL(`../public${cv}`, import.meta.url)),
  format: 'Letter',
  printBackground: true,
  margin: { top: '0.6in', right: '0.6in', bottom: '0.6in', left: '0.6in' },
});
await browser.close();
