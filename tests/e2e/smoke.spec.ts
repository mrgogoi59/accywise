import { expect, test } from "@playwright/test";

test("landing page renders core positioning", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Make Accountancy feel logical/i })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /^Start learning$/i })).toBeVisible();
});
