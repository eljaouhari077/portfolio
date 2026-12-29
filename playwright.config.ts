import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:4329' },
  webServer: { command: 'node_modules/.bin/astro preview --port 4329 --ignore-lock', url: 'http://localhost:4329' },
});
