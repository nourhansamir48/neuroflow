const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("/workspace.html");
});

async function checkin(page, difficulty, distraction) {
    await page.locator("#difficulty").selectOption(difficulty);
    await page.locator("#distraction").selectOption(distraction);
    await page.getByRole("button", { name: "Save check-in" }).click();
}

test("reaction activity is available", async ({ page }) => {
    await expect(page.locator("#reactionStart")).toBeVisible();
});

test("reaction activity detects early clicks", async ({ page }) => {
    await page.clock.install();
    await page.locator("#reactionStart").click();
    await page.locator("#reactionTarget").click();
    await expect(page.locator("#reactionStatus")).toContainText("Too early");
});

test("reaction activity records a response", async ({ page }) => {
    await page.locator("#reactionStart").click();

    await expect(page.locator("#reactionTarget")).toHaveText("Click now!", {
        timeout: 6000
    });

    await page.locator("#reactionTarget").click();

    await expect(page.locator("#reactionStatus")).toContainText("ms");
    await expect(page.locator("#insightAttempts")).toHaveText("1");
});

test("difficult reading generates a suggestion", async ({ page }) => {
    await checkin(page, "5", "2");

    await expect(page.locator("#recommendationText"))
        .toContainText("larger text");

    await expect(page.locator("#applyRecommendation")).toBeEnabled();
});

test("applying suggestion changes reading preferences", async ({ page }) => {
    await checkin(page, "5", "2");
    await page.locator("#applyRecommendation").click();

    await expect(page.locator("#fontSizeSelect")).toHaveValue("20");
    await expect(page.locator("#lineSpacingSelect")).toHaveValue("2.3");
});

test("suggestion can be dismissed", async ({ page }) => {
    await checkin(page, "5", "2");
    await page.locator("#dismissRecommendation").click();

    await expect(page.locator("#fontSizeSelect")).toHaveValue("17");
    await expect(page.locator("#applyRecommendation")).toBeDisabled();
});

test("dashboard reflects check-in activity", async ({ page }) => {
    await checkin(page, "3", "2");

    await expect(page.locator("#insightCheckins")).toHaveText("1");
    await expect(page.locator(".chart-bar")).toHaveCount(1);
});

test("dashboard reflects reading progress", async ({ page }) => {
    await page.locator("#completeButton").click();

    await expect(page.locator("#insightProgress")).toHaveText("20%");
});

test("personal data can be exported", async ({ page }) => {
    await checkin(page, "4", "2");

    const downloadPromise = page.waitForEvent("download");
    await page.locator("#exportData").click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("neuroflow-data.json");

    const fs = require("node:fs/promises");
    const data = JSON.parse(
        await fs.readFile(await download.path(), "utf8")
    );

    expect(data.application).toBe("Neuroflow");
    expect(data.records["neuroflow-checkins-v1"]).toHaveLength(1);
});

test("clearing data resets activity and preferences", async ({ page }) => {
    await checkin(page, "4", "3");
    await page.locator("#completeButton").click();
    await page.locator("#fontSizeSelect").selectOption("23");

    await page.evaluate(() => {
        localStorage.setItem("unrelated-app", "keep");
    });

    page.once("dialog", dialog => dialog.accept());

    await page.locator("#clearData").click();

    await expect(page.locator("#progressPercentage")).toHaveText("0%");
    await expect(page.locator("#insightCheckins")).toHaveText("0");
    await expect(page.locator("#fontSizeSelect")).toHaveValue("17");

    const unrelated = await page.evaluate(() =>
        localStorage.getItem("unrelated-app")
    );

    expect(unrelated).toBe("keep");
});
