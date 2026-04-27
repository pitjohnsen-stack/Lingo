import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:5173",
    headless: true,
  },
  webServer: [
    {
      command: "pnpm --filter worker dev",
      port: 8787,
      reuseExistingServer: true,
      timeout: 30_000,
    },
    {
      command: "pnpm --filter snippet build && pnpm dlx http-server packages/snippet/demo -p 5173 -c-1",
      port: 5173,
      reuseExistingServer: true,
      cwd: "..",
      timeout: 30_000,
    },
  ],
});
