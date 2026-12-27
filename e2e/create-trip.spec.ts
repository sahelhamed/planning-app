
import { test, expect } from "@playwright/test";

test("create trip page displays the main form fields", async ({ page }) => {
  // Temporarily mock the cities API
  await page.route("**/api/cities", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: [
          {
            id: "batumi",
            name: "Batumi",
            country: "Georgia",
            image: "/images/trips/batumi.jpg",
          },
          {
            id: "istanbul",
            name: "Istanbul",
            country: "Türkiye",
            image: "/images/trips/istanbul.jpg",
          },
          {
            id: "shiraz",
            name: "Shiraz",
            country: "Iran",
            image: "/images/trips/shiraz.jpg",
          },
          {
            id: "tbilisi",
            name: "Tbilisi",
            country: "Georgia",
            image: "/images/trips/tbilisi.jpg",
          },
        ],
      }),
    });
  });

  await page.goto("/en/create-trip");

  // Page heading
  await expect(
    page.getByRole("heading", { name: "Plan a New Trip" })
  ).toBeVisible();

  // City selection
  const originSelect = page.getByLabel("Departure City");
  const destinationSelect = page.getByLabel("Destination City");

  await expect(originSelect).toBeVisible();
  await expect(destinationSelect).toBeVisible();

  await expect(originSelect.locator("option")).toHaveCount(5);
  await expect(destinationSelect.locator("option")).toHaveCount(5);

  await expect(originSelect).toBeEnabled();
  await expect(destinationSelect).toBeEnabled();

  // Travel dates
  await expect(page.getByLabel("Start Date")).toBeVisible();
  await expect(page.getByLabel("End Date")).toBeVisible();

  // Travel details
  await expect(page.getByLabel("Number of Travelers")).toBeVisible();
  await expect(page.getByLabel("Transportation")).toBeVisible();

  // Budget
  await expect(page.getByLabel("Minimum Budget")).toBeVisible();
  await expect(page.getByLabel("Maximum Budget")).toBeVisible();

  // Form submission
  await expect(
    page.getByRole("button", { name: "Create My Trip" })
  ).toBeVisible();
});
