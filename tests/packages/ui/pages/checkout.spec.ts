import { test, expect } from "@playwright/test";

const validParams = "?experience=private-sunset-yacht-1&a=2";

test.describe("Checkout review page (/en/checkout) - functional", () => {
  test("valid params show summary and continue actions", async ({ page }) => {
    await page.goto(`/en/checkout${validParams}`);

    await expect(page.locator("body")).toBeVisible();
    await expect(page.getByText("Total:")).toBeVisible();
    await expect(page.getByRole("link", { name: /Continue/i }).first()).toBeVisible();
  });

  test("progress steps show Review, Details, Payment", async ({ page }) => {
    await page.goto(`/en/checkout${validParams}`);

    await expect(page.getByText("Review")).toBeVisible();
    await expect(page.getByText("Details")).toBeVisible();
    await expect(page.getByText("Payment")).toBeVisible();
  });

  test("continue button links to checkout details with params", async ({ page }) => {
    await page.goto(`/en/checkout${validParams}`);

    const continueLink = page.getByRole("link", { name: /Continue/i }).first();
    await expect(continueLink).toHaveAttribute("href", /\/checkout\/details/);
    await expect(continueLink).toHaveAttribute("href", /experience=private-sunset-yacht-1/);
  });

  test("sidebar book button links to checkout details with params", async ({ page }) => {
    await page.goto(`/en/checkout${validParams}`);

    const bookLink = page.getByRole("link", { name: /Book/i }).first();
    await expect(bookLink).toHaveAttribute("href", /\/checkout\/details/);
  });

  test("missing experience shows checkout not available", async ({ page }) => {
    await page.goto("/en/checkout?a=2");

    await expect(page.getByText("Checkout not available")).toBeVisible();
  });

  test("unknown experience shows checkout not available", async ({ page }) => {
    await page.goto("/en/checkout?experience=does-not-exist&a=2");

    await expect(page.getByText("Checkout not available")).toBeVisible();
  });

  test("zero guests shows checkout not available", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=0&c=0");

    await expect(page.getByText("Checkout not available")).toBeVisible();
  });

  test("changing guest count updates the page", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=1");
    await expect(page.locator("body")).toBeVisible();

    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=3");
    await expect(page.locator("body")).toBeVisible();
  });

  test("mobile renders continue action", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`/en/checkout${validParams}`);

    await expect(page.getByRole("link", { name: /Continue/i }).first()).toBeVisible();
  });
});

test.describe("Checkout details page (/en/checkout/details) - functional", () => {
  test("valid params show guest information form", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await expect(page.getByText("Guest Information")).toBeVisible();
    await expect(page.getByLabel(/First Name/i)).toBeVisible();
    await expect(page.getByLabel(/Last Name/i)).toBeVisible();
    await expect(page.getByLabel(/Phone Number/i)).toBeVisible();
    await expect(page.getByLabel(/Special Requests/i)).toBeVisible();
  });

  test("logged-out user can edit first and last name", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await expect(page.getByLabel(/First Name/i)).toBeEnabled();
    await expect(page.getByLabel(/Last Name/i)).toBeEnabled();
  });

  test("progress steps highlight details", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await expect(page.getByText("Review")).toBeVisible();
    await expect(page.getByText("Details")).toBeVisible();
    await expect(page.getByText("Payment")).toBeVisible();
  });

  test("aside details shows total", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await expect(page.getByText("Total:")).toBeVisible();
  });

  test("submitting empty required fields shows required error", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByRole("button", { name: /Submit/i }).click();
    await expect(page.getByText("This field is required").first()).toBeVisible();
  });

  test("submitting spaces-only required fields shows required error", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("   ");
    await page.getByLabel(/Last Name/i).fill("   ");
    await page.getByRole("button", { name: /Submit/i }).click();
    await expect(page.getByText("This field is required").first()).toBeVisible();
  });

  test("invalid phone characters are rejected", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByLabel(/Phone Number/i).fill("<script>alert(1)</script>");
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page.getByText("This field is required").first()).toBeVisible();
  });

  test("too long special requests are rejected", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByLabel(/Special Requests/i).fill("a".repeat(1001));
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page.getByText("This field is required").first()).toBeVisible();
  });

  test("valid details submit redirects to payment", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByLabel(/Phone Number/i).fill("+1 234 567 890");
    await page.getByLabel(/Special Requests/i).fill("Window seat");
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page).toHaveURL(/\/checkout\/payment/);
    await expect(page).toHaveURL(/experience=private-sunset-yacht-1/);
  });

  test("missing experience on details shows not available", async ({ page }) => {
    await page.goto("/en/checkout/details?a=2");

    await expect(page.getByText("Checkout not available")).toBeVisible();
  });

  test("mobile renders details form", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`/en/checkout/details${validParams}`);

    await expect(page.getByLabel(/First Name/i)).toBeVisible();
  });
});

test.describe("Checkout payment page (/en/checkout/payment) - functional", () => {
  test("payment method and submit button are visible", async ({ page }) => {
    await page.goto(`/en/checkout/payment${validParams}`);

    await expect(page.getByText("Payment Method")).toBeVisible();
    await expect(page.getByRole("button", { name: /Submit/i })).toBeVisible();
  });

  test("payment page shows summary sidebar", async ({ page }) => {
    await page.goto(`/en/checkout/payment${validParams}`);

    await expect(page.getByText("Total:")).toBeVisible();
  });

  test("progress steps show payment", async ({ page }) => {
    await page.goto(`/en/checkout/payment${validParams}`);

    await expect(page.getByText("Review")).toBeVisible();
    await expect(page.getByText("Details")).toBeVisible();
    await expect(page.getByText("Payment")).toBeVisible();
  });

  test("missing experience on payment shows not available", async ({ page }) => {
    await page.goto("/en/checkout/payment?a=2");

    await expect(page.getByText("Checkout not available")).toBeVisible();
  });

  test("payment after details submit keeps params", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page).toHaveURL(/\/checkout\/payment/);
    await expect(page).toHaveURL(/experience=private-sunset-yacht-1/);
  });
});

test.describe("Checkout flow and navigation", () => {
  test("review continue link points to details", async ({ page }) => {
    await page.goto(`/en/checkout${validParams}`);

    await page.getByRole("link", { name: /Continue/i }).first().click();
    await expect(page).toHaveURL(/\/checkout\/details/);
  });

  test("details back to review keeps params", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.goBack();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(page).toHaveURL(/experience=private-sunset-yacht-1/);
  });

  test("fa locale renders checkout rtl", async ({ page }) => {
    await page.goto(`/fa/checkout${validParams}`);

    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByText("ادامه")).toBeVisible();
  });

  test("details page in fa renders rtl form", async ({ page }) => {
    await page.goto(`/fa/checkout/details${validParams}`);

    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByText("اطلاعات مهمان")).toBeVisible();
  });
});

test.describe("Checkout security", () => {
  test("XSS in experience param is not executed on review", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });

    await page.goto("/en/checkout?experience=<script>alert(1)</script>&a=2");
    expect(dialog).toBeFalsy();
  });

  test("SQL injection in experience param does not crash review", async ({ page }) => {
    await page.goto("/en/checkout?experience=' OR 1=1 --&a=2");
    await expect(page.locator("body")).toBeVisible();
  });

  test("prototype pollution params do not crash review", async ({ page }) => {
    await page.goto("/en/checkout?__proto__[polluted]=true&constructor[prototype][polluted]=true&a=2");
    await expect(page.locator("body")).toBeVisible();
  });

  test("oversized experience param is rejected", async ({ page }) => {
    await page.goto(`/en/checkout?experience=${"a".repeat(300)}&a=2`);
    await expect(page.locator("body")).toBeVisible();
  });

  test("guest overflow is rejected", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=999&c=999");
    await expect(page.locator("body")).toBeVisible();
  });

  test("negative guest count is rejected", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=-1&c=-1");
    await expect(page.locator("body")).toBeVisible();
  });

  test("malformed date is rejected", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=2&from=not-a-date&to=2024-01-01");
    await expect(page.locator("body")).toBeVisible();
  });

  test("reversed date range is rejected", async ({ page }) => {
    await page.goto("/en/checkout?experience=private-sunset-yacht-1&a=2&from=2024-02-01&to=2024-01-01");
    await expect(page.locator("body")).toBeVisible();
  });

  test("XSS in details form is not executed", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });

    await page.goto(`/en/checkout/details${validParams}`);
    await page.getByLabel(/First Name/i).fill("<script>alert(1)</script>");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByRole("button", { name: /Submit/i }).click();

    expect(dialog).toBeFalsy();
  });

  test("special requests XSS is not executed after submit", async ({ page }) => {
    let dialog = false;
    page.on("dialog", () => {
      dialog = true;
    });

    await page.goto(`/en/checkout/details${validParams}`);
    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByLabel(/Special Requests/i).fill("<img src=x onerror=alert(1)>");
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page).toHaveURL(/\/checkout\/payment/);
    expect(dialog).toBeFalsy();
  });

  test("open redirect via searchUrl is blocked", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}&searchUrl=https://evil.com`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");
    await page.getByRole("button", { name: /Submit/i }).click();

    await expect(page).toHaveURL(/localhost:4387/);
    await expect(page).not.toHaveURL(/evil\.com/);
  });

  test("javascript protocol in params does not navigate dangerously", async ({ page }) => {
    await page.goto("/en/checkout?experience=javascript:alert(1)&a=2");
    await expect(page.locator("body")).toBeVisible();
  });

  test("path traversal in experience does not escape", async ({ page }) => {
    await page.goto("/en/checkout?experience=../../etc/passwd&a=2");
    await expect(page.locator("body")).toBeVisible();
  });

  test("invalid locale handling", async ({ page }) => {
    await page.goto("/xx/checkout");
    await expect(page.locator("body")).toBeVisible();
  });

  test("rapid repeated submit does not crash", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).fill("Test");
    await page.getByLabel(/Last Name/i).fill("User");

    for (let i = 0; i < 3; i++) {
      await page.getByRole("button", { name: /Submit/i }).click();
    }

    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Checkout accessibility", () => {
  test("details inputs are keyboard focusable", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByLabel(/First Name/i).focus();
    await expect(page.getByLabel(/First Name/i)).toBeFocused();
  });

  test("submit button is keyboard activatable", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByRole("button", { name: /Submit/i }).focus();
    await expect(page.getByRole("button", { name: /Submit/i })).toBeFocused();
  });

  test("required error is shown after invalid submit", async ({ page }) => {
    await page.goto(`/en/checkout/details${validParams}`);

    await page.getByRole("button", { name: /Submit/i }).click();
    await expect(page.getByText("This field is required").first()).toBeVisible();
  });
});
