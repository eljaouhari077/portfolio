import { defineConfig } from '@playwright/test';

// Two worktrees can test at the same time.
const port = process.env.TEST_PORT ?? 4329;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: `http://localhost:${port}` },
  webServer: { command: `node_modules/.bin/astro preview --port ${port} --ignore-lock`, url: `http://localhost:${port}` },
});
