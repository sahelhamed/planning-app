
import { describe, expect, it } from "vitest";
import { generateItinerary } from "./generate-itinerary";
import type { Trip } from "@/features/trips/types/trip";

const mockTrip: Trip = {
  id: "trip-test-001",
  title: "Istanbul Trip",
  origin: "Tehran",
  destination: "Istanbul",
  startDate: "2026-05-10",
  endDate: "2026-05-12",
  duration: 3,
  travelers: 2,
  transportation: "airplane",
  status: "processing",
  coverImage: "/images/istanbul.jpg",
  createdAt: "2026-05-01T10:00:00.000Z",
  budget: {
    min: 900,
    max: 1100,
    currency: "USD",
  },
};

describe("generateItinerary", () => {
  it("generates an itinerary with the correct number of days", () => {
    const result = generateItinerary(mockTrip);

    expect(result.days).toHaveLength(3);
  });

  it("generates the correct dates for each day", () => {
    const result = generateItinerary(mockTrip);

    expect(result.days.map((day) => day.date)).toEqual([
      "2026-05-10",
      "2026-05-11",
      "2026-05-12",
    ]);
  });

  it("uses the trip destination in accommodation and daily activities", () => {
    const result = generateItinerary(mockTrip);

    expect(result.accommodation.location).toBe("Istanbul");

    result.days.forEach((day) => {
      day.activities.forEach((activity) => {
        expect(activity.location).toBe("Istanbul");
      });
    });
  });

  it("generates two activities and three meals for each day", () => {
    const result = generateItinerary(mockTrip);

    result.days.forEach((day) => {
      expect(day.activities).toHaveLength(2);
      expect(day.meals).toHaveLength(3);
    });
  });

  it("calculates the estimated total cost based on the trip budget", () => {
    const result = generateItinerary(mockTrip);

    expect(result.totalEstimatedCost).toBe(996);
    expect(result.currency).toBe("USD");
  });

  it("returns zero estimated cost when no budget is provided", () => {
    const tripWithoutBudget: Trip = {
      ...mockTrip,
      budget: undefined,
    };

    const result = generateItinerary(tripWithoutBudget);

    expect(result.totalEstimatedCost).toBe(0);
    expect(result.currency).toBe("USD");
  });
});
