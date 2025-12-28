import { defineConfig, devices } from '@playwright/test';
import { ENV } from './src/config/env';

const isBrowserStack = ENV.EXECUTION === 'browserstack';

export default defineConfig({
  testDir: './tests',

  timeout: 60 * 1000,
  expect: {
    timeout: 10 * 1000
  },

  retries: ENV.CI ? 1 : 0,
  workers: ENV.CI ? 2 : undefined,

  // ⚠️ Note: Playwright reporter is optional here since Cucumber handles Allure
  reporter: [
    ['list']
  ],

  use: {
    baseURL: ENV.BASE_URL,
    headless: ENV.HEADLESS,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000
  },

  projects: isBrowserStack
    ? [
        {
          name: 'BrowserStack-Chrome',
          use: {
            browserName: 'chromium',
            viewport: { width: 1920, height: 1080 }
          }
        }
      ]
    : [
        {
          name: 'Chromium',
          use: { ...devices['Desktop Chrome'] }
        },
        {
          name: 'Firefox',
          use: { ...devices['Desktop Firefox'] }
        }
      ]
});
