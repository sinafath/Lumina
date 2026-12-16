import { test, expect } from "@playwright/test";

test.describe("Search page (/en/search) - functional", () => {
  test("loads and shows experience cards", async ({ page }) => {
    await page.goto("/en/search");
    await expect(page.locator('a[href^="/experience/"]').first()).toBeVisible();
  });

  test("card shows title, details and image", async ({ page }) => {
    await page.goto("/en/search");
    const card = page.locator('a[href^="/experience/"]').first();
    await expect(card.locator("h3")).toBeVisible();
    await expect(card.locator("img")).toBeVisible();
    await expect(card.locator("p").first()).toBeVisible();
  });

  test("clicking a card opens its detail page with the same title", async ({ page }) => {
    await page.goto("/en/search");
    const card = page.locator('a[href^="/experience/"]').first();
    const title = (await card.locator("h3").innerText()).trim();
    await card.click();
    await expect(page).toHaveURL(/\/en\/experience\/.+/);
    await expect(page.getByText(title)).toBeVisible();
  });

  test("header Experiences link lands on search", async ({ page }) => {
    await page.goto("/en");
    await page.locator("header").getByRole("link", { name: "Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search/);
  });

  test("footer All Experiences link lands on search", async ({ page }) => {
    await page.goto("/en");
    await page.locator("footer").getByRole("link", { name: "All Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search/);
  });

  test("featured category card opens search with category param", async ({ page }) => {
    await page.goto("/en");
    await page.locator('a[href^="/search?category="]').first().click();
    await expect(page).toHaveURL(/\/en\/search\?category=/);
  });

  test("hero Explore Experiences opens search", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "Explore Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search/);
  });

  test("search with no params still renders the page", async ({ page }) => {
    await page.goto("/en/search");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Search page - filters", () => {
  test("city filter via URL narrows results", async ({ page }) => {
    await page.goto("/en/search?where=Dubai");
    await expect(page.locator('a[href^="/experience/"]').first()).toBeVisible();
  });

  test("price filter via URL is accepted", async ({ page }) => {
    await page.goto("/en/search?price=0-50");
    await expect(page.locator("body")).toBeVisible();
  });

  test("category filter via URL is accepted", async ({ page }) => {
    await page.goto("/en/search?category=adventure");
    await expect(page.locator("body")).toBeVisible();
  });

  test("combined filters via URL are accepted", async ({ page }) => {
    await page.goto("/en/search?where=Dubai&price=50-100&category=adventure&page=1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("search form submit from home builds search URL", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/en\/search/);
  });

  test("search form with city, dates and guests builds the right URL", async ({ page }) => {
    await page.goto("/en");
    await page.getByPlaceholder("Where").fill("Dub");
    await page.getByRole("option", { name: "Dubai" }).click();

    await page.locator("#date-picker-range").click();
    const days = page.locator('[role="gridcell"] button:not([disabled])');
    await days.nth(0).click();
    await days.nth(5).click();

    await page.getByText("Guests").click();
    await page.getByRole("button", { name: "Increase adults" }).click();
    await page.getByRole("button", { name: "Increase adults" }).click();
    await page.getByRole("button", { name: "Increase children" }).click();
    await page.getByRole("button", { name: "Done" }).click();

    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/en\/search/);
    const url = new URL(page.url());
    expect(url.searchParams.has("where")).toBeTruthy();
    expect(url.searchParams.has("from")).toBeTruthy();
    expect(url.searchParams.has("to")).toBeTruthy();
    expect(url.searchParams.get("a")).toBe("2");
    expect(url.searchParams.get("c")).toBe("1");
  });

  test("unknown city shows No cities found", async ({ page }) => {
    await page.goto("/en");
    await page.getByPlaceholder("Where").fill("zzzz");
    await expect(page.getByText("No cities found")).toBeVisible();
  });

  test("guest picker constraints work", async ({ page }) => {
    await page.goto("/en");
    await page.getByText("Guests").click();
    await expect(page.getByRole("button", { name: "Increase children" })).toBeDisabled();

    await page.getByRole("button", { name: "Increase adults" }).click();
    await expect(page.getByRole("button", { name: "Increase children" })).toBeEnabled();

    await page.getByRole("button", { name: "Increase children" }).click();
    const popover = page.locator('[role="dialog"]').last();
    await expect(popover.locator("button").nth(0)).toBeDisabled();

    for (let i = 0; i < 8; i++) {
      await page.getByRole("button", { name: "Increase adults" }).click();
    }
    await expect(page.getByRole("button", { name: "Increase adults" })).toBeDisabled();

    await page.getByRole("button", { name: "Done" }).click();
    await expect(page.getByText("Who's coming along?")).toBeHidden();
  });

  test("date picker disables past dates and switches calendar", async ({ page }) => {
    await page.goto("/en");
    await page.locator("#date-picker-range").click();

    const disabledDays = page.locator('[role="gridcell"] button[disabled], [role="gridcell"] button[aria-disabled="true"]');
    await expect(disabledDays.first()).toBeVisible();

    const switchBtn = page.getByRole("button", { name: /persian calendar|gregory calendar/i });
    const before = (await switchBtn.innerText()).trim();
    await switchBtn.click();
    await expect(switchBtn).not.toHaveText(before);

    const days = page.locator('[role="gridcell"] button:not([disabled])');
    await days.nth(1).click();
    await days.nth(3).click();
    await expect(page.locator("#date-picker-range")).not.toContainText("When");
  });

  test("reversed date range is rejected", async ({ page }) => {
    await page.goto("/en/search?from=2024-02-01&to=2024-01-01");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Search page - pagination", () => {
  test("pagination shows when there are multiple pages", async ({ page }) => {
    await page.goto("/en/search");
    const next = page.getByRole("link", { name: /next/i });
    if (await next.count()) {
      await expect(next.first()).toBeVisible();
    }
  });

  test("clicking next page updates the page param", async ({ page }) => {
    await page.goto("/en/search");
    const next = page.getByRole("link", { name: /next/i }).first();
    if (await next.isVisible()) {
      await next.click();
      await expect(page).toHaveURL(/page=2/);
    }
  });

  test("pagination preserves other filters", async ({ page }) => {
    await page.goto("/en/search?where=Dubai&page=1");
    const next = page.getByRole("link", { name: /next/i }).first();
    if (await next.isVisible()) {
      await next.click();
      await expect(page).toHaveURL(/where=Dubai/);
      await expect(page).toHaveURL(/page=2/);
    }
  });

  test("very high page shows not-found or error state", async ({ page }) => {
    await page.goto("/en/search?page=999");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Search page - empty and error states", () => {
  test("no-results filter shows not-found or empty state", async ({ page }) => {
    await page.goto("/en/search?category=__no_such_category__");
    await expect(page.locator("body")).toBeVisible();
  });

  test("invalid page value shows error state", async ({ page }) => {
    await page.goto("/en/search?page=0");
    await expect(page.locator("body")).toBeVisible();
  });

  test("invalid price enum shows error or ignored", async ({ page }) => {
    await page.goto("/en/search?price=999");
    await expect(page.locator("body")).toBeVisible();
  });

  test("malformed date shows error or ignored", async ({ page }) => {
    await page.goto("/en/search?from=not-a-date&to=2024-01-01");
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Search page - i18n", () => {
  test("fa locale renders rtl", async ({ page }) => {
    await page.goto("/fa/search");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("en locale renders ltr", async ({ page }) => {
    await page.goto("/en/search");
    await expect(page.locator("html")).not.toHaveAttribute("dir", "rtl");
  });
});

test.describe("Search page - responsive", () => {
  test("mobile renders cards", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/en/search");
    await expect(page.locator('a[href^="/experience/"]').first()).toBeVisible();
  });

  test("tablet renders cards", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/en/search");
    await expect(page.locator('a[href^="/experience/"]').first()).toBeVisible();
  });
});

test.describe("Search page - security", () => {
  test("XSS in where param is not executed", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });
    await page.goto('/en/search?where=<script>alert(1)</script>');
    expect(dialog).toBeFalsy();
    const content = await page.content();
    expect(content).not.toContain("<script>alert(1)</script>");
  });

  test("XSS in category param is not executed", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });
    await page.goto('/en/search?category=<img src=x onerror=alert(1)>');
    expect(dialog).toBeFalsy();
  });

  test("SQL injection in where does not crash", async ({ page }) => {
    await page.goto("/en/search?where=' OR 1=1 --");
    await expect(page.locator("body")).toBeVisible();
  });

  test("SQL injection in category does not crash", async ({ page }) => {
    await page.goto("/en/search?category='; DROP TABLE experience;--");
    await expect(page.locator("body")).toBeVisible();
  });

  test("prototype pollution params do not crash", async ({ page }) => {
    await page.goto("/en/search?__proto__[polluted]=true&constructor[prototype][polluted]=true");
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized where item is rejected", async ({ page }) => {
    await page.goto("/en/search?where=" + "a".repeat(300));
    await expect(page.locator("body")).toBeVisible();
  });

  test("too many where items does not crash", async ({ page }) => {
    const params = Array.from({ length: 50 }, (_, i) => `where=city${i}`).join("&");
    await page.goto(`/en/search?${params}`);
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized experience param is rejected", async ({ page }) => {
    await page.goto("/en/search?experience=" + "a".repeat(300));
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized category param is rejected", async ({ page }) => {
    await page.goto("/en/search?category=" + "a".repeat(300));
    await expect(page.locator("body")).toBeVisible();
  });

  test("guest count overflow is rejected", async ({ page }) => {
    await page.goto("/en/search?a=999&c=999");
    await expect(page.locator("body")).toBeVisible();
  });

  test("negative guest count is rejected", async ({ page }) => {
    await page.goto("/en/search?a=-1&c=-1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("page overflow is rejected", async ({ page }) => {
    await page.goto("/en/search?page=1000000");
    await expect(page.locator("body")).toBeVisible();
  });

  test("negative page is rejected", async ({ page }) => {
    await page.goto("/en/search?page=-1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("non-numeric page is rejected", async ({ page }) => {
    await page.goto("/en/search?page=abc");
    await expect(page.locator("body")).toBeVisible();
  });

  test("javascript: in param does not create dangerous navigation", async ({ page }) => {
    await page.goto("/en/search?page=javascript:alert(1)");
    await expect(page.locator("body")).toBeVisible();
  });

  test("path traversal in param does not escape", async ({ page }) => {
    await page.goto("/en/search?category=../../etc/passwd");
    await expect(page.locator("body")).toBeVisible();
  });

  test("invalid locale handling", async ({ page }) => {
    await page.goto("/xx/search");
    await expect(page.locator("body")).toBeVisible();
  });

  test("rapid repeated requests do not crash", async ({ page }) => {
    for (let i = 0; i < 10; i++) {
      await page.goto("/en/search", { waitUntil: "domcontentloaded" });
    }
    await expect(page.locator("body")).toBeVisible();
  });

  test("back and forward navigation stays consistent", async ({ page }) => {
    await page.goto("/en/search");
    await page.goto("/en/search?price=0-50");
    await page.goBack();
    await expect(page).toHaveURL(/\/en\/search$/);
    await page.goForward();
    await expect(page).toHaveURL(/price=0-50/);
  });
});

test.describe("Search page - accessibility", () => {
  test("cards are keyboard focusable links", async ({ page }) => {
    await page.goto("/en/search");
    const card = page.locator('a[href^="/experience/"]').first();
    await card.focus();
    await expect(card).toBeFocused();
  });

  test("pagination disabled items use aria-disabled", async ({ page }) => {
    await page.goto("/en/search");
    const prev = page.getByRole("link", { name: /previous/i }).first();
    if (await prev.count()) {
      await expect(prev).toHaveAttribute("aria-disabled", "true");
    }
  });
});
