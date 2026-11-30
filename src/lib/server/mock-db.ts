import { seedTrips } from "@/lib/server/data/seed-trips";
import { seedItineraries } from "@/lib/server/data/seed-itineraries";
import { generateItinerary } from "@/lib/server/generate-itinerary";

import type { Trip } from "@/features/trips/types/trip";
import type { TripItinerary } from "@/features/trip-details/types/itinerary";

const PROCESSING_DURATION = 5000;

type MockDbState = {
  trips: Trip[];
  itineraries: TripItinerary[];
  newTripIds: Set<string>;
};

declare global {
  var __planningMockDb: MockDbState | undefined;
}

const db =
  globalThis.__planningMockDb ??
  (globalThis.__planningMockDb = {
    trips: [...seedTrips],
    itineraries: [...seedItineraries],
    newTripIds: new Set<string>(),
  });

function completeReadyTrips() {
  const now = Date.now();

  db.trips = db.trips.map((trip) => {
    if (
      db.newTripIds.has(trip.id) &&
      trip.status === "processing" &&
      now - new Date(trip.createdAt).getTime() >=
        PROCESSING_DURATION
    ) {
      db.newTripIds.delete(trip.id);

      return {
        ...trip,
        status: "completed",
      };
    }

    return trip;
  });
}

export function getAllTrips(): Trip[] {
  completeReadyTrips();

  return [...db.trips];
}

export function getTripById(id: string): Trip | undefined {
  completeReadyTrips();

  return db.trips.find((trip) => trip.id === id);
}

export function getTripDetails(id: string):
  | {
      trip: Trip;
      itinerary: TripItinerary;
    }
  | undefined {
  completeReadyTrips();

  const trip = db.trips.find((item) => item.id === id);
  const itinerary = db.itineraries.find(
    (item) => item.tripId === id
  );

  if (!trip || !itinerary) {
    return undefined;
  }

  return { trip, itinerary };
}

export function createTrip(trip: Trip): Trip {
  const itinerary = generateItinerary(trip);

  db.trips = [trip, ...db.trips];

  db.itineraries = [
    itinerary,
    ...db.itineraries.filter(
      (item) => item.tripId !== trip.id
    ),
  ];

  db.newTripIds.add(trip.id);

  return trip;
}

export function removeTrip(id: string): boolean {
  const initialLength = db.trips.length;

  db.trips = db.trips.filter((trip) => trip.id !== id);

  db.itineraries = db.itineraries.filter(
    (itinerary) => itinerary.tripId !== id
  );

  db.newTripIds.delete(id);

  return db.trips.length < initialLength;
}