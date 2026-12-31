const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./tests",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    reporter: [["list"], ["html", { open: "never" }]],
    use: {
        baseURL: "http://127.0.0.1:8080",
        browserName: "chromium",
        screenshot: "only-on-failure",
        trace: "retain-on-failure"
    },
    webServer: {
        command: "node node_modules/http-server/bin/http-server . -p 8080 -c-1",
        url: "http://127.0.0.1:8080",
        reuseExistingServer: !process.env.CI,
        timeout: 30000
    }
});
