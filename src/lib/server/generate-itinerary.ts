
import type { Trip } from "@/features/trips/types/trip";
import type {
  TripItinerary,
  ItineraryDay,
} from "@/features/trip-details/types/itinerary";

const DAY_TITLES = [
  "Arrival & Local Exploration",
  "Discover the Destination",
  "Culture & Local Experiences",
  "Explore the Surroundings",
  "A Relaxed Day",
  "Local Highlights",
  "Departure & Final Moments",
];

const ACTIVITY_TEMPLATES = [
  {
    title: "Explore the City Center",
    description:
      "Discover the main streets, local atmosphere, and highlights of the destination.",
    time: "09:00",
  },
  {
    title: "Visit Local Attractions",
    description:
      "Explore interesting places and experience the local culture.",
    time: "14:00",
  },
];

function getTripDuration(startDate: string, endDate: string): number {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);

  const difference = end.getTime() - start.getTime();
  const days = Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;

  return Math.max(1, days);
}

function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);

  const result = new Date(Date.UTC(year, month - 1, day + days));

  return result.toISOString().slice(0, 10);
}

function createDay(
  trip: Trip,
  dayNumber: number,
  duration: number,
  activityCost: number,
  mealCost: number
): ItineraryDay {
  return {
    dayNumber,
    date: addDays(trip.startDate, dayNumber - 1),

    title:
      dayNumber === 1
        ? DAY_TITLES[0]
        : dayNumber === duration
          ? DAY_TITLES[6]
          : DAY_TITLES[(dayNumber - 1) % 5 + 1],

    activities: ACTIVITY_TEMPLATES.map((activity, index) => ({
      id: `${trip.id}-day-${dayNumber}-activity-${index + 1}`,
      time: activity.time,
      title: activity.title,
      location: trip.destination,
      description: activity.description,
      estimatedCost: activityCost,
    })),

    meals: [
      {
        type: "breakfast",
        name: "Local Breakfast",
        location: trip.destination,
        estimatedCost: mealCost,
      },
      {
        type: "lunch",
        name: "Local Cuisine",
        location: trip.destination,
        estimatedCost: mealCost,
      },
      {
        type: "dinner",
        name: "Dinner at a Local Restaurant",
        location: trip.destination,
        estimatedCost: mealCost,
      },
    ],
  };
}

export function generateItinerary(trip: Trip): TripItinerary {
  const duration = getTripDuration(trip.startDate, trip.endDate);

  const budget = trip.budget
    ? (trip.budget.min + trip.budget.max) / 2
    : 0;

  const accommodationBudget = budget * 0.3;
  const activitiesBudget = budget * 0.3;
  const mealsBudget = budget * 0.4;

  const accommodationNights = Math.max(duration - 1, 1);

  const estimatedCostPerNight = Math.round(
    accommodationBudget / accommodationNights
  );

  const activityCost = Math.round(
    activitiesBudget / (duration * 2)
  );

  const mealCost = Math.round(
    mealsBudget / (duration * 3)
  );

  const days = Array.from({ length: duration }, (_, index) =>
    createDay(
      trip,
      index + 1,
      duration,
      activityCost,
      mealCost
    )
  );

  const totalAccommodationCost =
    estimatedCostPerNight * accommodationNights;

  const totalActivitiesCost = activityCost * duration * 2;
  const totalMealsCost = mealCost * duration * 3;

  return {
    tripId: trip.id,

    accommodation: {
      name: `${trip.destination} Accommodation`,
      type: "Standard Hotel",
      location: trip.destination,
      estimatedCostPerNight,
    },

    days,

    totalEstimatedCost:
      totalAccommodationCost +
      totalActivitiesCost +
      totalMealsCost,

    currency: trip.budget?.currency ?? "USD",
  };
}
