const { test, expect } = require("@playwright/test");

const devices = [
    { name: "Small mobile", width: 320, height: 568 },
    { name: "Mobile", width: 390, height: 844 },
    { name: "Tablet", width: 768, height: 1024 },
    { name: "Desktop", width: 1440, height: 900 }
];

for (const device of devices) {
    for (const route of ["/index.html", "/workspace.html"]) {
        test(`${device.name}: ${route} fits the viewport`, async ({ page }) => {
            await page.setViewportSize({
                width: device.width,
                height: device.height
            });

            await page.goto(route);
            await page.evaluate(() => document.fonts.ready);

            await expect(page.locator("h1").first()).toBeVisible();

            const dimensions = await page.evaluate(() => ({
                content: document.documentElement.scrollWidth,
                viewport: window.innerWidth
            }));

            expect(dimensions.content)
                .toBeLessThanOrEqual(dimensions.viewport + 1);
        });
    }
}
