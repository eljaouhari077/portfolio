import { defineConfig } from '@playwright/test';

const port = process.env.TEST_PORT ?? 4329;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: `http://localhost:${port}` },
  webServer: { command: `node_modules/.bin/astro preview --port ${port} --ignore-lock`, url: `http://localhost:${port}` },
});
