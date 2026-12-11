import { defineConfig } from '@playwright/test';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  testDir: '.',
  timeout: 60000,
  workers: 1,
  outputDir: '../test-results',
  webServer: process.env.VISUAL_CANDIDATE_URL ? undefined : {
    command: 'npm start -- --hostname 127.0.0.1 --port 4113',
    cwd: fileURLToPath(new URL('..', import.meta.url)),
    url: 'http://127.0.0.1:4113/',
    env: { VERCEL_ENV: 'preview' },
  },
  use: {
    browserName: 'chromium',
    launchOptions: process.env.VISUAL_BROWSER ? { executablePath: process.env.VISUAL_BROWSER } : {},
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
  },
});
