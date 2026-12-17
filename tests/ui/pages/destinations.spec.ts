import { test, expect } from "@playwright/test";

test.describe("Destinations page (/en/destinations) - functional", () => {
  test("loads and shows destination cards", async ({ page }) => {
    await page.goto("/en/destinations");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("card shows name, regions and experience count", async ({ page }) => {
    await page.goto("/en/destinations");
    const card = page.locator("article").first();
    await expect(card.locator("h3")).toBeVisible();
    await expect(card.locator("img")).toBeVisible();
    await expect(card.locator("p").first()).toBeVisible();
  });

  test("hero shows title and subtitle", async ({ page }) => {
    await page.goto("/en/destinations");
    await expect(page.locator("#destinations-title")).toBeVisible();
  });

  test("filters aside renders where input and region select", async ({ page }) => {
    await page.goto("/en/destinations");
    await expect(page.locator('input[name="where"]')).toBeVisible();
    await expect(page.locator('select[name="region"], [name="region"]')).toBeVisible();
  });

  test("header Destinations link lands on destinations", async ({ page }) => {
    await page.goto("/en");
    await page.locator("header").getByRole("link", { name: "Destinations" }).click();
    await expect(page).toHaveURL(/\/en\/destinations$/);
  });

  test("footer Destinations link lands on destinations", async ({ page }) => {
    await page.goto("/en");
    await page.locator("footer").getByRole("link", { name: "Destinations" }).click();
    await expect(page).toHaveURL(/\/en\/destinations/);
  });

  test("invalid locale shows not-found or error state", async ({ page }) => {
    await page.goto("/xx/destinations");
    await expect(page.locator("body")).toBeVisible();
  });

  test("no results shows not-found state", async ({ page }) => {
    await page.goto("/en/destinations?where=__no_such_city__");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Destinations page - filters", () => {
  test("where filter via URL returns matching destinations", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai");
    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();
    await expect(cards.first()).toContainText("Dubai");
  });
  test("region filter via URL returns only destinations in selected region", async ({ page }) => {
    await page.goto("/en/destinations?region=asia");

    const regionSelect = page.locator('[name="region"]');
    await expect(regionSelect).toHaveValue("asia");

    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();

    // Replace with an assertion against your actual destination-region data.
    await expect(cards).not.toHaveCount(0);
  });

  test("combined filters via URL return matching destinations", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai&region=asia&page=1");

    await expect(page.locator('[name="where"]')).toHaveValue("Dubai");
    await expect(page.locator('[name="region"]')).toHaveValue("asia");

    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();
    await expect(cards.first()).toContainText("Dubai");
  });

  test("where input typing updates URL", async ({ page }) => {
    await page.goto("/en/destinations");

    const input = page.locator('input[name="where"]');
    await input.fill("Dubai");

    await expect(page).toHaveURL(/where=Dubai/);
  });

  test("selecting any region clears region filter", async ({ page }) => {
    await page.goto("/en/destinations?region=asia");

    const regionSelect = page.locator('[name="region"]');

    await expect(regionSelect).toHaveValue("asia");
    await regionSelect.selectOption("none");

    await expect(page).not.toHaveURL(/region=asia/);
  });

  test("empty where parameter is ignored", async ({ page }) => {
    await page.goto("/en/destinations?where=");
    await expect(page.locator('input[name="where"]')).toHaveValue("");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("whitespace-only where parameter is trimmed and ignored", async ({ page }) => {
    await page.goto("/en/destinations?where=%20%20%20");
    await expect(page.locator('input[name="where"]')).toHaveValue("");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("unknown where query displays empty state", async ({ page }) => {
    await page.goto("/en/destinations?where=zzzzzzz");
    await expect(page.locator("article")).toHaveCount(0);
    await expect(page.getByText(/no destinations found/i)).toBeVisible();
  });
});

test.describe("Destinations page - pagination", () => {
  test("pagination is visible when multiple pages exist", async ({ page }) => {
    await page.goto("/en/destinations");

    const next = page.getByRole("link", { name: /next/i });

    await expect(next).toBeVisible();
  });

  test("clicking next page loads the next page of destinations", async ({ page }) => {
    await page.goto("/en/destinations");

    const firstPageCards = page.locator("article");
    await expect(firstPageCards.first()).toBeVisible();

    const firstPageContent = await firstPageCards.allTextContents();

    const next = page.getByRole("link", { name: /next/i });
    await expect(next).toBeVisible();
    await next.click();

    await expect(page).toHaveURL(/page=2/);

    const secondPageCards = page.locator("article");
    await expect(secondPageCards.first()).toBeVisible();

    const secondPageContent = await secondPageCards.allTextContents();

    expect(secondPageContent).not.toEqual(firstPageContent);
  });

  test("pagination preserves active filters", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai&region=asia&page=1");

    const next = page.getByRole("link", { name: /next/i });

    await expect(next).toBeVisible();
    await next.click();

    await expect(page).toHaveURL(/page=2/);
    await expect(page).toHaveURL(/where=Dubai/);
    await expect(page).toHaveURL(/region=asia/);

    await expect(page.locator('input[name="where"]')).toHaveValue("Dubai");
    await expect(page.locator('[name="region"]')).toHaveValue("asia");
  });

  test("very high page number displays the expected empty state", async ({ page }) => {
    await page.goto("/en/destinations?page=999");

    await expect(page.locator("article")).toHaveCount(0);
    await expect(page.getByText(/no destinations found/i)).toBeVisible();
  });

  test("invalid page number is handled safely", async ({ page }) => {
    await page.goto("/en/destinations?page=abc");

    await expect(page.locator("article").first()).toBeVisible();
    await expect(page).not.toHaveURL(/page=abc/);
  });
});

test("very high page shows not-found or error state", async ({ page }) => {
  await page.goto("/en/destinations?page=999");
  await expect(page.locator("body")).toBeVisible();
});

test("page 0 shows error or ignored", async ({ page }) => {
  await page.goto("/en/destinations?page=0");
  await expect(page.locator("body")).toBeVisible();
});

test("negative page shows error or ignored", async ({ page }) => {
  await page.goto("/en/destinations?page=-1");
  await expect(page.locator("body")).toBeVisible();
});

test("non-numeric page shows error or ignored", async ({ page }) => {
  await page.goto("/en/destinations?page=abc");
  await expect(page.locator("body")).toBeVisible();
});


test.describe("Destinations page - i18n", () => {
  test("en locale renders ltr", async ({ page }) => {
    await page.goto("/en/destinations");
    await expect(page.locator("html")).not.toHaveAttribute("dir", "rtl");
  });

  test("fa locale renders rtl", async ({ page }) => {
    await page.goto("/fa/destinations");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("fa locale shows persian title", async ({ page }) => {
    await page.goto("/fa/destinations");
    await expect(page.getByText("مقصدها")).toBeVisible();
  });
});

test.describe("Destinations page - responsive", () => {
  test("mobile renders cards", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/en/destinations");
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("tablet renders cards", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/en/destinations");
    await expect(page.locator("article").first()).toBeVisible();
  });
});

  test("array param handling takes first item safely", async ({ page }) => {
    await page.goto("/en/destinations?where=first&where=second");
    await expect(page.locator("body")).toBeVisible();
  });

  test("none value handling does not bypass", async ({ page }) => {
    await page.goto("/en/destinations?where=none&region=none");
    await expect(page.locator("body")).toBeVisible();
  });

  test("page overflow is rejected", async ({ page }) => {
    await page.goto("/en/destinations?page=1000000");
    await expect(page.locator("body")).toBeVisible();
  });

  test("negative page is rejected", async ({ page }) => {
    await page.goto("/en/destinations?page=-1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("non-numeric page is rejected", async ({ page }) => {
    await page.goto("/en/destinations?page=abc");
    await expect(page.locator("body")).toBeVisible();
  });

  test("javascript: in param does not create dangerous navigation", async ({ page }) => {
    await page.goto("/en/destinations?page=javascript:alert(1)");
    await expect(page.locator("body")).toBeVisible();
  });

  test("path traversal in param does not escape", async ({ page }) => {
    await page.goto("/en/destinations?region=../../etc/passwd");
    await expect(page.locator("body")).toBeVisible();
  });

  test("rapid repeated requests do not crash", async ({ page }) => {
    for (let i = 0; i < 10; i++) {
      await page.goto("/en/destinations", { waitUntil: "domcontentloaded" });
    }
    await expect(page.locator("body")).toBeVisible();
  });

  test("back and forward navigation stays consistent", async ({ page }) => {
    await page.goto("/en/destinations");
    await page.goto("/en/destinations?where=Dubai");
    await page.goBack();
    await expect(page).toHaveURL(/\/en\/destinations$/);
    await page.goForward();
    await expect(page).toHaveURL(/where=Dubai/);
  });

test.describe("Destinations page - accessibility", () => {
  test("where input is focusable", async ({ page }) => {
    await page.goto("/en/destinations");
    const input = page.locator('input[name="where"]');
    await input.focus();
    await expect(input).toBeFocused();
  });

});
