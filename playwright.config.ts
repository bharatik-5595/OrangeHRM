import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  // Maximum time for each test
  timeout: 60000,

  // Assertion timeout
  expect: {
    timeout: 10000,
  },

  // Run tests sequentially
  fullyParallel: false,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests once
  retries: 1,

  // Use one worker for Jenkins
  workers: 1,

  // Generate HTML report
  reporter: 'html',

  // Common settings
  use: {

    headless: true,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 15000,

  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',

      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

});