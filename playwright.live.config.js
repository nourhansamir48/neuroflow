const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
    testDir: "./live-tests",
    timeout: 30000,
    retries: 1,
    reporter: "html",
    use: {
        baseURL: "https://nourhansamir48.github.io/neuroflow/",
        browserName: "chromium",
        screenshot: "only-on-failure",
        trace: "retain-on-failure"
    }
});
