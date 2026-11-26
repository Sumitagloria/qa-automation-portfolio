
import dotenv from 'dotenv';

import { defineConfig, devices } from '@playwright/test';

dotenv.config();
const baseURL = process.env.BASE_URL;

if (!baseURL) {
    throw new Error('BASE_URL is missing in .env file');
}
export default defineConfig({

  // Test file location
  testDir: './tests',

  // Test execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Timeout settings
  timeout: 30_000,

  expect: {
    timeout: 5_000,
  },

  // Reporting
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  // Common browser settings
  use: {

    // Application URL
    baseURL,

    // Browser settings
    headless: true,
    viewport: { width: 1280, height: 720 },

    // Action timeouts
    actionTimeout: 10_000,
    navigationTimeout: 30_000,

    // Debugging and failure evidence
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  // Cross-browser testing
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

});
