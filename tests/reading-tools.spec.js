const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("/workspace.html");
});

test("focus mode hides the reading sidebar", async ({ page }) => {
    await page.locator("#focusToggle").click();
    await expect(page.locator(".reading-sidebar")).toBeHidden();
    await expect(page.locator("#focusToggle"))
        .toHaveAttribute("aria-pressed", "true");
});

test("Escape exits focus mode", async ({ page }) => {
    await page.locator("#focusToggle").click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".reading-sidebar")).toBeVisible();
});

test("font size can be adjusted", async ({ page }) => {
    await page.locator("#fontSizeSelect").selectOption("23");
    await expect(page.locator(".chapter-content"))
        .toHaveCSS("font-size", "23px");
});

test("line spacing can be adjusted", async ({ page }) => {
    await page.locator("#lineSpacingSelect").selectOption("2.3");
    await expect.poll(async () => {
        return page.locator(".chapter-content").evaluate(element =>
            parseFloat(getComputedStyle(element).lineHeight)
        );
    }).toBeCloseTo(39.1, 2);
});

test("reading width can be adjusted", async ({ page }) => {
    await page.locator("#readingWidthSelect").selectOption("520");
    await expect(page.locator(".reading-article"))
        .toHaveCSS("max-width", "520px");
});

test("reading preferences survive reload", async ({ page }) => {
    await page.locator("#fontSizeSelect").selectOption("20");
    await page.locator("#lineSpacingSelect").selectOption("2.3");
    await page.locator("#readingWidthSelect").selectOption("660");
    await page.reload();

    await expect(page.locator("#fontSizeSelect")).toHaveValue("20");
    await expect(page.locator("#lineSpacingSelect")).toHaveValue("2.3");
    await expect(page.locator("#readingWidthSelect")).toHaveValue("660");
});

test("reset restores default preferences", async ({ page }) => {
    await page.locator("#fontSizeSelect").selectOption("23");
    await page.locator("#lineSpacingSelect").selectOption("2.3");
    await page.locator("#readingWidthSelect").selectOption("520");
    await page.locator("#focusToggle").click();

    await page.locator("#resetPreferences").click();

    await expect(page.locator("#fontSizeSelect")).toHaveValue("17");
    await expect(page.locator("#lineSpacingSelect")).toHaveValue("1.95");
    await expect(page.locator("#readingWidthSelect")).toHaveValue("800");
    await expect(page.locator(".reading-sidebar")).toBeVisible();
});

test("reading tools remain usable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    await expect(page.locator("#focusToggle")).toBeVisible();
    await expect(page.locator("#fontSizeSelect")).toBeVisible();

    await page.locator("#fontSizeSelect").selectOption("20");

    await expect(page.locator(".chapter-content"))
        .toHaveCSS("font-size", "20px");
});
