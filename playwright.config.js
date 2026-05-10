// @ts-check
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  // Directory where test files live
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI
  retries: process.env.CI ? 1 : 0,

  // Reporter — generates an HTML report you can open in the browser
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],

  use: {
    // Base URL for all tests — the TodoMVC demo app
    baseURL: 'https://demo.playwright.dev/todomvc',

    // Collect trace on first retry (useful for debugging failures)
    trace: 'on-first-retry',

    // Take a screenshot on failure
    screenshot: 'only-on-failure',
  },

  // Run tests in Chromium, Firefox, and WebKit (Safari engine)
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
    // Mobile viewports
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
})
