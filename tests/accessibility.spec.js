const { test, expect } = require("@playwright/test");
const { AxeBuilder } = require("@axe-core/playwright");

for (const route of ["/index.html", "/workspace.html"]) {
    test(`Accessibility audit: ${route}`, async ({ page }, testInfo) => {
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);

        const results = await new AxeBuilder({ page })
            .withTags([
                "wcag2a",
                "wcag2aa",
                "wcag21a",
                "wcag21aa"
            ])
            .analyze();

        await testInfo.attach("accessibility-report", {
            body: JSON.stringify(results.violations, null, 2),
            contentType: "application/json"
        });

        expect(results.violations).toEqual([]);
    });
}
