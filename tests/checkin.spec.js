const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("/workspace.html");
});

test("check-in form is available", async ({ page }) => {
    await expect(page.locator("#checkinForm")).toBeVisible();
});

test("check-in saves personal feedback", async ({ page }) => {
    await page.locator("#difficulty").selectOption("4");
    await page.locator("#distraction").selectOption("3");

    await page.getByRole("button", { name: "Save check-in" }).click();

    await expect(page.locator("#checkinStatus"))
        .toContainText("saved");

    const entries = await page.evaluate(() =>
        JSON.parse(localStorage.getItem("neuroflow-checkins-v1"))
    );

    expect(entries).toHaveLength(1);
    expect(entries[0].difficulty).toBe(4);
    expect(entries[0].distraction).toBe(3);
});

test("check-in data survives reload", async ({ page }) => {
    await page.locator("#difficulty").selectOption("2");
    await page.locator("#distraction").selectOption("1");
    await page.getByRole("button", { name: "Save check-in" }).click();

    await expect(page.locator("#checkinStatus")).toContainText("saved");

    await page.reload();

    const entries = await page.evaluate(() =>
        JSON.parse(localStorage.getItem("neuroflow-checkins-v1"))
    );

    expect(entries).toHaveLength(1);
});

test("focus mode hides check-in form", async ({ page }) => {
    await page.locator("#focusToggle").click();
    await expect(page.locator("#checkinForm")).toBeHidden();
});
