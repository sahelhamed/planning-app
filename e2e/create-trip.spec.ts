
import { test, expect } from "@playwright/test";

test("create trip page displays the main form fields", async ({ page }) => {
  await page.goto("/en/create-trip", {
    waitUntil: "domcontentloaded",
  });

  // Page heading
  await expect(
    page.getByRole("heading", { name: "Plan a New Trip" })
  ).toBeVisible();

  // Destination and dates
  await expect(page.locator('input[name="origin"]')).toBeVisible();
  await expect(page.locator('input[name="destination"]')).toBeVisible();
  await expect(page.locator('input[name="startDate"]')).toBeVisible();
  await expect(page.locator('input[name="endDate"]')).toBeVisible();

  // Travel details
  await expect(page.locator('input[name="travelers"]')).toBeVisible();

  // Form submission
  await expect(
    page.getByRole("button", { name: "Create My Trip" })
  ).toBeVisible();
});
