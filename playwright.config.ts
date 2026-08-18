import { defineConfig, devices } from '@playwright/test';
import path from 'path';

/**
 * Storage state paths for multi-role session sharing
 */
export const AUTH_STATES = {
  ADMIN: path.join(__dirname, '.auth/admin.json'),
  MANAGER: path.join(__dirname, '.auth/manager.json'),
  LEAD: path.join(__dirname, '.auth/lead.json'),
  PADMIN: path.join(__dirname, '.auth/padmin.json'),
};

export default defineConfig({
  testDir: './specs',
  timeout: 30 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://frs.virtualcodershub.com',
    actionTimeout: 10 * 1000,
    navigationTimeout: 15 * 1000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    headless: true,
  },

  projects: [
    {
      name: 'setup',
      testDir: './src/fixtures',
      testMatch: /.*setup\.ts/,
    },
    {
      name: 'e2e-tests',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
