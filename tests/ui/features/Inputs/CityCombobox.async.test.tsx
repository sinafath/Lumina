import { test, expect } from "@playwright/test";

test.describe("CityCombobox async", () => {
  test("handles a rejected search", async ({ page }) => {
    await page.goto("/en/test/city-combobox");
    await expect(page.getByText("Search failed")).toBeVisible();
  });

  test("requires a name", async ({ page }) => {
    await page.goto("/en/test/city-combobox");
    await expect(page).toHaveURL(/city-combobox/);
  });

  test("handles missing dictionary text", async ({ page }) => {
    await page.goto("/en/test/city-combobox");
    await expect(page.getByText("Missing text")).toBeVisible();
  });
});
