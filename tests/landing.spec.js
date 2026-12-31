const { test, expect } = require("@playwright/test");

test("homepage displays Neuroflow branding", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Neuroflow");
    await expect(page.locator(".site-header .logo")).toContainText("Neuroflow");
});

test("homepage displays main heading", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("learning.");
});

test("workspace link opens reading page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Find your flow" }).click();
    await expect(page).toHaveURL(/workspace\.html$/);
});

test("artwork renders correctly", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#flowLines ellipse")).toHaveCount(24);
});

test("mobile navigation opens correctly", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator("#menuToggle").click();
    await expect(page.locator("#navigation")).toBeVisible();
    await expect(page.locator("#menuToggle")).toHaveAttribute("aria-expanded", "true");
});

test("homepage has no JavaScript errors", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/");
    await expect(page.locator("#flowLines ellipse")).toHaveCount(24);
    expect(errors).toEqual([]);
});
