const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("/workspace.html");
});

test("workspace displays five chapters", async ({ page }) => {
    await expect(page.locator(".chapter-button")).toHaveCount(5);
});

test("reading starts at zero percent", async ({ page }) => {
    await expect(page.locator("#progressPercentage")).toHaveText("0%");
});

test("completing a chapter updates progress", async ({ page }) => {
    await page.locator("#completeButton").click();
    await expect(page.locator("#progressPercentage")).toHaveText("20%");
    await expect(page.locator("#chapterNumber")).toHaveText("Chapter 02 / 05");
});

test("previous button returns to earlier chapter", async ({ page }) => {
    await page.locator("#completeButton").click();
    await page.locator("#previousButton").click();
    await expect(page.locator("#chapterNumber")).toHaveText("Chapter 01 / 05");
});

test("progress survives page reload", async ({ page }) => {
    await page.locator("#completeButton").click();
    await page.reload();
    await expect(page.locator("#progressPercentage")).toHaveText("20%");
    await expect(page.locator("#chapterNumber")).toHaveText("Chapter 02 / 05");
});

test("completed chapters are not counted twice", async ({ page }) => {
    await page.locator("#completeButton").click();
    await page.locator("#previousButton").click();
    await page.locator("#completeButton").click();
    await expect(page.locator("#progressPercentage")).toHaveText("20%");
});

test("reset clears reading progress", async ({ page }) => {
    await page.locator("#completeButton").click();
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#resetProgress").click();
    await expect(page.locator("#progressPercentage")).toHaveText("0%");
});

test("all chapters can be completed", async ({ page }) => {
    for (let i = 0; i < 5; i++) {
        await page.locator("#completeButton").click();
    }
    await expect(page.locator("#progressPercentage")).toHaveText("100%");
    await expect(page.locator("#completionMessage")).toContainText("Reading journey completed");
});
