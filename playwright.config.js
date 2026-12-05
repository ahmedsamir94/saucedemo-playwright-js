// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

// Optional local settings (see .env.example). Nothing is required to run the suite.
if (existsSync('.env')) process.loadEnvFile('.env');

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',

  // Every test gets its own browser context and the shop keeps all its state there,
  // so tests in the same file can run side by side.
  fullyParallel: true,
  forbidOnly: isCI,
  // The pipeline retries a failed test, but a test that only passes on a retry still
  // fails the build. Locally nothing is retried, so an unstable test is seen at once.
  retries: isCI ? 2 : 0,
  failOnFlakyTests: isCI,
  workers: isCI ? 2 : undefined,

  timeout: 45_000,
  expect: { timeout: 5_000 },

  reporter: isCI
    ? [['blob'], ['github'], ['list']]
    : [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'reports/results.json' }]],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, grepInvert: /@mobile/ },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grepInvert: /@mobile/ },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, grepInvert: /@mobile/ },
    // The phone runs the smoke suite and the phone-only case.
    { name: 'phone', use: { ...devices['iPhone 15'] }, grep: [/@smoke/, /@mobile/] },
  ],
});
