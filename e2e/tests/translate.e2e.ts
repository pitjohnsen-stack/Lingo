import { test, expect } from "@playwright/test";

test("page is translated to English on load", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/welcome|bicycle|shop/i, { timeout: 15_000 });
  const h1 = page.locator("h1");
  await expect(h1).toContainText(/welcome|bicycle/i);
});

test("data-lingvo-skip content is preserved", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(5_000);
  const skip = page.locator(".skip");
  await expect(skip).toContainText("NSB-1234");
});

test("dynamically added content gets translated", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(5_000);
  await page.click("button");
  await page.waitForTimeout(5_000);
  const dynamic = page.locator("#dynamic p");
  const text = await dynamic.textContent();
  expect(text?.toLowerCase()).not.toContain("dette");
  expect(text?.toLowerCase()).toMatch(/new|content|added|after/);
});
