import { defineConfig, devices } from '@playwright/test'

const DEV_PORT = 3000
const PREVIEW_PORT = 4173

// The production preview server is only needed for the PWA project (or a
// full unfiltered run). Targeted dev-server runs such as
// `playwright test e2e/arc-dial.spec.ts` or `--project=chromium` must not
// require a built dist or a free port 4173.
const cliArgs: string[] =
  (
    globalThis as {
      process?: { argv?: string[] }
    }
  ).process?.argv?.slice(2) ?? []
const projectFilters = cliArgs.flatMap((arg, index) =>
  arg.startsWith('--project=')
    ? [arg.slice('--project='.length)]
    : arg === '--project'
      ? [cliArgs[index + 1] ?? '']
      : [],
)
const hasTargetFilter = cliArgs.some(
  (arg, index) =>
    !arg.startsWith('-') &&
    arg !== 'test' &&
    cliArgs[index - 1] !== '--project',
)
const needsPreview =
  (projectFilters.length === 0 && !hasTargetFilter) ||
  projectFilters.includes('pwa') ||
  cliArgs.some((arg) => arg.includes('pwa.spec'))
const webServer = [
  {
    command: 'npm run dev',
    url: `http://127.0.0.1:${DEV_PORT}/?intro=0`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  ...(needsPreview
    ? [
        {
          command: `npm run preview -- --host 127.0.0.1 --port ${PREVIEW_PORT} --strictPort`,
          url: `http://127.0.0.1:${PREVIEW_PORT}/?intro=0`,
          reuseExistingServer: false,
          timeout: 120_000,
        },
      ]
    : []),
]

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 25_000,
  expect: { timeout: 4_000 },
  reporter: 'list',
  outputDir: './artifacts/playwright',
  use: {
    baseURL: `http://127.0.0.1:${DEV_PORT}`,
    viewport: { width: 390, height: 844 },
    locale: 'ar',
    serviceWorkers: 'block',
    trace: 'off',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: ['**/pwa.spec.ts', '**/mobile.spec.ts'],
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      testIgnore: ['**/pwa.spec.ts', '**/mobile.spec.ts'],
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testIgnore: ['**/pwa.spec.ts', '**/mobile.spec.ts'],
      use: { browserName: 'webkit' },
    },
    {
      name: 'pwa',
      testMatch: '**/pwa.spec.ts',
      use: {
        browserName: 'chromium',
        baseURL: `http://127.0.0.1:${PREVIEW_PORT}`,
        serviceWorkers: 'allow',
      },
    },
    {
      name: 'mobile',
      testMatch: '**/mobile.spec.ts',
      use: {
        ...devices['Pixel 7'],
        browserName: 'chromium',
        locale: 'ar',
        serviceWorkers: 'block',
      },
    },
  ],
  webServer,
})
