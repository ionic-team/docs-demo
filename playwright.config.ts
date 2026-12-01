import { defineConfig, devices } from '@playwright/test';

const port = 4320;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'] },
    },
    {
      // An iPhone user agent puts the demos in iOS mode. Chromium runs it so WebKit does not need to be installed.
      name: 'Mobile Chrome (iOS mode)',
      use: { ...devices['iPhone 15'], browserName: 'chromium' },
    },
  ],
  webServer: {
    // A production build, which is what gets deployed. The dev server only keeps running in watch mode,
    // and in watch mode a failed build keeps serving the previous one, so build once first to fail on errors.
    command: `npm run build && npx stencil build --watch --serve --no-open --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
