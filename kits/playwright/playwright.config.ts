import { defineConfig, devices } from '@playwright/test';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Without BASE_URL the suite starts its own copy of ../backend on port 3100, with a new database each run.
// Orders lower the stock, so a shared database would make the tests fail one day for no visible reason.
const external = process.env.BASE_URL;
const baseURL = external ?? 'http://localhost:3100';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['blob'], ['list']] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: external ? undefined : {
    command: 'npm --prefix ../backend start',
    url: `${baseURL}/api/health`,
    reuseExistingServer: false,
    env: { PORT: '3100', DB_PATH: join(tmpdir(), `nimbuscart-e2e-${process.pid}.sqlite`) },
  },
});
