const { test, expect } = require("@playwright/test");

test("published landing page is available", async ({ page }) => {
    const response = await page.goto("./");

    expect(response.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/Neuroflow/i);
    await expect(page.locator("h1").first()).toBeVisible();
});

test("published workspace is available", async ({ page }) => {
    const response = await page.goto("./workspace.html");

    expect(response.ok()).toBeTruthy();
    await expect(page.locator("#focusToggle")).toBeVisible();
    await expect(page.locator("#fontSizeSelect")).toBeVisible();
});

test("landing page opens the published workspace", async ({ page }) => {
    await page.goto("./");

    await page.getByRole("link", {
        name: /Explore workspace/i
    }).first().click();

    await expect(page).toHaveURL(/workspace\.html/);
});

test("published workspace includes adaptive features", async ({ page }) => {
    await page.goto("./workspace.html");

    for (const selector of [
        "#checkinForm",
        "#reactionStart",
        "#recommendationText",
        "#insights",
        "#exportData",
        "#clearData"
    ]) {
        await expect(page.locator(selector)).toBeVisible();
    }
});

test("published workspace has no uncaught JavaScript errors", async ({ page }) => {
    const errors = [];

    page.on("pageerror", error => errors.push(error.message));

    await page.goto("./workspace.html");
    await expect(page.locator("#checkinForm")).toBeVisible();
    await expect(page.locator("#insightCheckins")).toBeVisible();

    expect(errors).toEqual([]);
});
