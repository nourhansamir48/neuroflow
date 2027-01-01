const { defineConfig } = require("@playwright/test");
const base = require("./playwright.config.js");

module.exports = defineConfig({
    ...base,
    projects: [
        {
            name: "chromium",
            use: { browserName: "chromium" }
        },
        {
            name: "firefox",
            use: { browserName: "firefox" }
        },
        {
            name: "webkit",
            use: { browserName: "webkit" }
        }
    ]
});
