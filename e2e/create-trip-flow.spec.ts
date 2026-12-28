
import { test, expect } from "@playwright/test";

async function mockCitiesApi(page: import("@playwright/test").Page) {
  await page.route("**/api/cities", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: [
          { id: "batumi", name: "Batumi", country: "Georgia", image: "/images/trips/batumi.jpg" },
          { id: "istanbul", name: "Istanbul", country: "Türkiye", image: "/images/trips/istanbul.jpg" },
          { id: "shiraz", name: "Shiraz", country: "Iran", image: "/images/trips/shiraz.jpg" },
          { id: "tbilisi", name: "Tbilisi", country: "Georgia", image: "/images/trips/tbilisi.jpg" },
        ],
      }),
    });
  });
}

test("user can create a trip successfully", async ({ page }) => {
  await mockCitiesApi(page);

  await page.route("**/api/trips", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }

    const submittedData = route.request().postDataJSON();

    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        data: {
          id: "test-trip-001",
          ...submittedData,
        },
      }),
    });
  });

  await page.goto("/en/create-trip");

  const originSelect = page.getByLabel("Departure City");
  const destinationSelect = page.getByLabel("Destination City");

  await expect(originSelect.locator("option")).toHaveCount(5);
  await expect(destinationSelect.locator("option")).toHaveCount(5);

  await originSelect.selectOption("Shiraz");
  await destinationSelect.selectOption("Istanbul");

  await page.getByLabel("Start Date").fill("2027-01-10");
  await page.getByLabel("End Date").fill("2027-01-15");

  await page.getByLabel("Number of Travelers").fill("2");
  await page.getByLabel("Transportation").selectOption("airplane");

  await page.getByLabel("Minimum Budget").fill("500");
  await page.getByLabel("Maximum Budget").fill("1500");

  await page.getByLabel("Additional NotesOptional").fill("Test trip");

  const createTripResponse = page.waitForResponse(
    (response) =>
      response.url().includes("/api/trips") &&
      response.request().method() === "POST"
  );

  await page.getByRole("button", { name: "Create My Trip" }).click();

  const response = await createTripResponse;

  expect(response.status()).toBe(201);

  const responseBody = await response.json();

  expect(responseBody.success).toBe(true);
  expect(responseBody.data.id).toBe("test-trip-001");

  const submittedData = response.request().postDataJSON();

  expect(submittedData).toMatchObject({
    origin: "Shiraz",
    destination: "Istanbul",
    startDate: "2027-01-10",
    endDate: "2027-01-15",
    travelers: 2,
    transportation: "airplane",
    budget: {
      min: 500,
      max: 1500,
      currency: "USD",
    },
    additionalNotes: "Test trip",
  });

  await expect(page).toHaveURL(/\/en\/?$/);
});

test("user cannot create a trip when end date is before start date", async ({ page }) => {
  await mockCitiesApi(page);

  let createTripRequestCount = 0;

  await page.route("**/api/trips", async (route) => {
    if (route.request().method() === "POST") {
      createTripRequestCount += 1;
    }

    await route.continue();
  });

  await page.goto("/en/create-trip");

  await page.getByLabel("Departure City").selectOption("Shiraz");
  await page.getByLabel("Destination City").selectOption("Istanbul");

  await page.getByLabel("Start Date").fill("2027-01-15");
  await page.getByLabel("End Date").fill("2027-01-10");

  await page.getByLabel("Number of Travelers").fill("2");
  await page.getByLabel("Transportation").selectOption("airplane");

  await page.getByLabel("Minimum Budget").fill("500");
  await page.getByLabel("Maximum Budget").fill("1500");

  await page.getByLabel("Additional NotesOptional").fill("Invalid date test");

  await page.getByRole("button", { name: "Create My Trip" }).click();

  await expect(page).toHaveURL(/\/en\/create-trip$/);
  expect(createTripRequestCount).toBe(0);
});
