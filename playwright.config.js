const { defineConfig, devices } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "tests/e2e", timeout: 60000, fullyParallel: true, retries: 0, reporter: process.env.CI ? [["html", { open: "never" }], ["list"]] : "list",
  use: { baseURL: "http://localhost:4173", trace: "retain-on-failure", serviceWorkers: "block", launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {} },
  webServer: { command: "node tools/serve.js 4173", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
  projects: [{ name: "desktop", use: { ...devices["Desktop Chrome"] } }, { name: "phone", use: { ...devices["Pixel 7"] }, testMatch: /pages/ },
    { name: "real-api", testDir: "tests/real-api", use: { ...devices["Desktop Chrome"], trace: "off" } },
    ...(process.env.BROWSERS ? [{ name: "firefox", use: { ...devices["Desktop Firefox"] } }, { name: "webkit", use: { ...devices["Desktop Safari"] } }] : [])]
});
