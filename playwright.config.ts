import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  use: { baseURL: 'http://127.0.0.1:4187', channel: process.env.PLAYWRIGHT_CHANNEL || undefined },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4187 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:4187',
    reuseExistingServer: !process.env.CI,
  },
})
