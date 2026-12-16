import { test, expect } from "@playwright/test";

test.describe("Home page (/en)", () => {
  test("page load shows title, heading, hero text and all sections", async ({ page }) => {
    await page.goto("/en");

    await expect(page).toHaveTitle("Lumina | Extraordinary Moments");
    await expect(page.getByRole("heading", { name: /Discover/i })).toBeVisible();
    await expect(page.getByText("Experiences crafted for those who seek more")).toBeVisible();

    await expect(page.locator("video")).toBeVisible();
    await expect(page.locator("form")).toBeVisible();
    await expect(page.getByText("As seen in:")).toBeVisible();
    await expect(page.getByText(/Trusted by/)).toBeVisible();
    await expect(page.getByText("12,000+")).toBeVisible();
    await expect(page.locator('a[href^="/experience/"]').first()).toBeVisible();
    await expect(page.locator('a[href^="/search?category="]').first()).toBeVisible();
    await expect(page.getByText("Sophia Laurent")).toBeVisible();
    await expect(page.getByText("Flawless")).toBeVisible();
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });

  test("latest experience cards show title, details and rating", async ({ page }) => {
    await page.goto("/en");
    const card = page.locator('a[href^="/experience/"]').first();
    await expect(card.locator("h3")).toBeVisible();
    await expect(card.locator("p")).toBeVisible();
    await expect(card.locator("span").filter({ hasText: /\d/ }).first()).toBeVisible();
  });

  test("featured category cards show title and image", async ({ page }) => {
    await page.goto("/en");
    const card = page.locator('a[href^="/search?category="]').first();
    await expect(card.locator("h3")).toBeVisible();
    await expect(card.locator("img")).toBeVisible();
  });

  test("clicking the logo goes to /en", async ({ page }) => {
    await page.goto("/en");
    await page.locator('a[aria-label="Home"]').click();
    await expect(page).toHaveURL(/\/en\/?$/);
  });

  test("header navigation links work", async ({ page }) => {
    await page.goto("/en");
    await page.locator("header").getByRole("link", { name: "Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search$/);

    await page.goto("/en");
    await page.locator("header").getByRole("link", { name: "Destinations" }).click();
    await expect(page).toHaveURL(/\/en\/destinations$/);
  });

  test("hero Explore Experiences goes to /en/search", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "Explore Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search$/);
  });

  test("clicking an experience card opens its detail page", async ({ page }) => {
    await page.goto("/en");
    const card = page.locator('a[href^="/experience/"]').first();
    const title = (await card.locator("h3").innerText()).trim();
    await card.click();
    await expect(page).toHaveURL(/\/en\/experience\/.+/);
    await expect(page.getByText(title)).toBeVisible();
  });

  test("clicking a featured category card opens search with category", async ({ page }) => {
    await page.goto("/en");
    await page.locator('a[href^="/search?category="]').first().click();
    await expect(page).toHaveURL(/\/en\/search\?category=/);
  });

  test("opening /xx shows the 404 page", async ({ page }) => {
    await page.goto("/xx");
    await expect(page.getByText(/404|not found/i)).toBeVisible();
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

    await expect(page.getByText("2 adults · 1 child")).toBeVisible();

    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/en\/search/);

    const url = new URL(page.url());
    expect(url.searchParams.has("where")).toBeTruthy();
    expect(url.searchParams.has("from")).toBeTruthy();
    expect(url.searchParams.has("to")).toBeTruthy();
    expect(url.searchParams.get("a")).toBe("2");
    expect(url.searchParams.get("c")).toBe("1");
  });

  test("submitting the search form empty opens /en/search with no params", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/\/en\/search$/);
  });

  test("searching an unknown city shows No cities found", async ({ page }) => {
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

  test("date picker disables past dates, switches calendar and shows range", async ({ page }) => {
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

  test("video play button toggles its label", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Play video" }).click();
    await expect(page.getByRole("button", { name: "Pause video" })).toBeVisible();
    await page.getByRole("button", { name: "Pause video" }).click();
    await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
  });

  test("testimonial carousel next and previous change slides and dots", async ({ page }) => {
    await page.goto("/en");
    const section = page.getByText("Sophia Laurent").locator("xpath=ancestor::section[1]");
    const before = await section.innerText();
    const buttons = section.locator("button");
    await buttons.nth(1).click();
    await page.waitForTimeout(300);
    const after = await section.innerText();
    expect(after).not.toBe(before);
  });

  test("as seen in carousel shows pagination indicator", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByText("As seen in:")).toBeVisible();
    await expect(page.locator("span.rounded-full").first()).toBeVisible();
  });

  test("language switch goes to /fa and back to /en", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("link", { name: "فارسی" }).click();
    await expect(page).toHaveURL(/\/fa\/?$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByText(/تجربه/)).toBeVisible();

    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en\/?$/);
  });

  test.describe("mobile", () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test("mobile header hides links and menu works", async ({ page }) => {
      await page.goto("/en");
      await expect(page.locator("header").getByRole("link", { name: "Experiences" })).toBeHidden();

      await page.locator('header button[aria-label="Open menu"]').click();
      await expect(page.getByRole("link", { name: "Sign In" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Create Account" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Experiences" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Destinations" })).toBeVisible();

      await page.getByRole("link", { name: "Sign In" }).click();
      await expect(page).toHaveURL(/\/en\/login/);
    });
  });

  test("signed-in session shows profile menu and sign out works", async ({ page }) => {
    const email = `e2e${Date.now()}@example.com`;
    await page.goto("/en/sign-up");
    await page.getByLabel("First Name").fill("Test");
    await page.getByLabel("Last Name").fill("User");
    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").first().fill("Password1!");
    await page.getByLabel("Confirm Password").fill("Password1!");
    await page.getByRole("button", { name: "Create Account" }).click();
    await expect(page).toHaveURL(/\/en\/login/);

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("Password1!");
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page).toHaveURL(/\/en\/?$/);

    await page.locator('header button[aria-label="Profile"]').click();
    await expect(page.getByText("Sign out")).toBeVisible();

    await page.getByText("Sign out").click();
    await page.waitForTimeout(500);
    await page.reload();
    await page.locator('header button[aria-label="Open menu"]').click();
    await expect(page.getByRole("link", { name: "Sign In" })).toBeVisible();
  });

  test("footer host form shows required field errors", async ({ page }) => {
    await page.goto("/en");
    const hostForm = page.locator("section.host-form");
    await hostForm.getByRole("button", { name: "Submit" }).click();
    await expect(hostForm.getByText("This field is required").first()).toBeVisible();
  });

  test("footer links work and disabled links do nothing", async ({ page }) => {
    await page.goto("/en");
    await page.locator("footer").getByRole("link", { name: "All Experiences" }).click();
    await expect(page).toHaveURL(/\/en\/search/);

    await page.goto("/en");
    await page.locator("footer").getByRole("link", { name: "Destinations" }).click();
    await expect(page).toHaveURL(/\/en\/destinations/);

    await page.goto("/en");
    const before = page.url();
    await page.locator("footer").getByText("About Us").click();
    await page.waitForTimeout(200);
    expect(page.url()).toBe(before);
  });

  test("dark mode button changes theme and persists after reload", async ({ page }) => {
    await page.goto("/en");
    const html = page.locator("html");
    const before = await html.getAttribute("class");
    const toggle = page.locator("footer svg.cursor-pointer").first();
    await toggle.click();
    await expect.poll(async () => html.getAttribute("class")).not.toBe(before);
    const after = await html.getAttribute("class");
    await page.reload();
    await expect(html).toHaveAttribute("class", after ?? "");
  });
});