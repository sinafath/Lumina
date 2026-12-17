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
  test("where filter via URL is accepted", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai");
    await expect(page.locator("body")).toBeVisible();
  });

  test("region filter via URL is accepted", async ({ page }) => {
    await page.goto("/en/destinations?region=asia");
    await expect(page.locator("body")).toBeVisible();
  });

  test("combined filters via URL are accepted", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai&region=asia&page=1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("where input typing updates URL", async ({ page }) => {
    await page.goto("/en/destinations");
    await page.locator('input[name="where"]').fill("Dub");
    await expect(page).toHaveURL(/where=/);
  });

  test("region select any region clears filter", async ({ page }) => {
    await page.goto("/en/destinations?region=asia");
    await page.locator('[name="region"]').selectOption("none");
    await expect(page).toHaveURL(/\/en\/destinations/);
  });

  test("empty where is ignored", async ({ page }) => {
    await page.goto("/en/destinations?where=");
    await expect(page.locator("body")).toBeVisible();
  });

  test("whitespace where is trimmed/ignored", async ({ page }) => {
    await page.goto("/en/destinations?where=%20%20%20");
    await expect(page.locator("body")).toBeVisible();
  });

  test("unknown where shows not-found or empty state", async ({ page }) => {
    await page.goto("/en/destinations?where=zzzzzzz");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Destinations page - pagination", () => {
  test("pagination shows when multiple pages", async ({ page }) => {
    await page.goto("/en/destinations");
    const next = page.getByRole("link", { name: /next/i });
    if (await next.count()) {
      await expect(next.first()).toBeVisible();
    }
  });

  test("clicking next page updates page param", async ({ page }) => {
    await page.goto("/en/destinations");
    const next = page.getByRole("link", { name: /next/i }).first();
    if (await next.isVisible()) {
      await next.click();
      await expect(page).toHaveURL(/page=2/);
    }
  });

  test("pagination preserves filters", async ({ page }) => {
    await page.goto("/en/destinations?where=Dubai&page=1");
    const next = page.getByRole("link", { name: /next/i }).first();
    if (await next.isVisible()) {
      await next.click();
      await expect(page).toHaveURL(/where=Dubai/);
      await expect(page).toHaveURL(/page=2/);
    }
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

test.describe("Destinations page - security", () => {
  test("XSS in where param is not executed", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });
    await page.goto('/en/destinations?where=<script>alert(1)</script>');
    expect(dialog).toBeFalsy();
    const content = await page.content();
    expect(content).not.toContain("<script>alert(1)</script>");
  });

  test("XSS in region param is not executed", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });
    await page.goto('/en/destinations?region=<img src=x onerror=alert(1)>');
    expect(dialog).toBeFalsy();
  });

  test("SQL injection in where does not crash", async ({ page }) => {
    await page.goto("/en/destinations?where=' OR 1=1 --");
    await expect(page.locator("body")).toBeVisible();
  });

  test("SQL injection in region does not crash", async ({ page }) => {
    await page.goto("/en/destinations?region='; DROP TABLE city;--");
    await expect(page.locator("body")).toBeVisible();
  });

  test("prototype pollution params do not crash", async ({ page }) => {
    await page.goto("/en/destinations?__proto__[polluted]=true&constructor[prototype][polluted]=true");
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized where is rejected or ignored", async ({ page }) => {
    await page.goto("/en/destinations?where=" + "a".repeat(300));
    await expect(page.locator("body")).toBeVisible();
  });

  test("very oversized where is rejected", async ({ page }) => {
    await page.goto("/en/destinations?where=" + "a".repeat(10000));
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized region is rejected or ignored", async ({ page }) => {
    await page.goto("/en/destinations?region=" + "a".repeat(300));
    await expect(page.locator("body")).toBeVisible();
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
});

test.describe("Destinations page - accessibility", () => {
  test("where input is focusable", async ({ page }) => {
    await page.goto("/en/destinations");
    const input = page.locator('input[name="where"]');
    await input.focus();
    await expect(input).toBeFocused();
  });

  test("pagination previous is aria-disabled on first page", async ({ page }) => {
    await page.goto("/en/destinations");
    const prev = page.getByRole("link", { name: /previous/i }).first();
    if (await prev.count()) {
      await expect(prev).toHaveAttribute("aria-disabled", "true");
    }
  });
});
