import { defineConfig } from "@playwright/test";

/**
 * E2E over the real static export (out/) served under its GitHub Pages base
 * path. Uses the system Chrome (channel: "chrome") so no browser download is
 * needed. Run `npm run check` first (it builds out/), then `npm run test:e2e`.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:4173/masato-la-provincia-de-velez/",
    channel: "chrome",
    headless: true,
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node scripts/serve-out.mjs",
    url: "http://localhost:4173/masato-la-provincia-de-velez/",
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
