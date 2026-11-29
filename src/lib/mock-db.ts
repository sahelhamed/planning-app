
import { mockTrips } from "@/features/trips/data/mock-trips";
import type { Trip } from "@/features/trips/types/trip";

const PROCESSING_DURATION = 5000;

type MockDbState = {
  trips: Trip[];
  newTripIds: Set<string>;
};

declare global {
  var __planningMockDb: MockDbState | undefined;
}

const db =
  globalThis.__planningMockDb ??
  (globalThis.__planningMockDb = {
    trips: [...mockTrips],
    newTripIds: new Set<string>(),
  });

function completeReadyTrips() {
  const now = Date.now();

  db.trips = db.trips.map((trip) => {
    if (
      db.newTripIds.has(trip.id) &&
      trip.status === "processing" &&
      now - new Date(trip.createdAt).getTime() >= PROCESSING_DURATION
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

export function createTrip(trip: Trip): Trip {
  db.trips = [trip, ...db.trips];
  db.newTripIds.add(trip.id);

  return trip;
}

export function removeTrip(id: string): boolean {
  const initialLength = db.trips.length;

  db.trips = db.trips.filter((trip) => trip.id !== id);
  db.newTripIds.delete(id);

  return db.trips.length < initialLength;
}
