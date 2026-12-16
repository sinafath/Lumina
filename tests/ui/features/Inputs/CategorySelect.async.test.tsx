import { test, expect } from "@playwright/test";

test.describe("CategorySelect async", () => {
  test("handles empty categories", async ({ page }) => {
    await page.goto("/en/test/category-select");
    await expect(page.getByText("No categories")).toBeVisible();
  });

  test("handles missing English translations", async ({ page }) => {
    await page.goto("/en/test/category-select");
    await expect(page.getByText("Missing translation")).toBeVisible();
  });

  test("handles duplicate slugs", async ({ page }) => {
    await page.goto("/en/test/category-select");
    await expect(page.getByText("Duplicate")).toBeVisible();
  });

  test("allows selecting none", async ({ page }) => {
    await page.goto("/en/test/category-select");
    await expect(page.getByText("Selected none")).toBeVisible();
  });
});
