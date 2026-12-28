import { defineConfig } from '@playwright/test';

const screen = (name, width, height, colorScheme) => ({ name, use: { browserName: 'chromium', viewport: { width, height }, colorScheme, hasTouch: width < 900 } });

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: 'http://localhost:8099', trace: 'retain-on-failure' },
  webServer: { command: 'node scripts/serve.mjs', port: 8099, env: { PORT: '8099' } },
  projects: [screen('phone', 375, 740, 'light'), screen('small phone', 320, 640, 'dark'), screen('tablet', 820, 1180, 'light'), screen('desktop', 1366, 820, 'dark')],
});
