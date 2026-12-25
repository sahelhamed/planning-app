import { handleApiResponse } from "@/lib/api/api-response";
import type { Trip } from "../types/trip";
import type { CreateTripInput } from "@/features/create-trip/types/create-trip";
import type { TripItinerary } from "@/features/trip-details/types/itinerary";

export interface TripDetails {
  trip: Trip;
  itinerary: TripItinerary;
}

export async function getTrips(): Promise<Trip[]> {
  const response = await fetch("/api/trips", {
    cache: "no-store",
  });

  return handleApiResponse<Trip[]>(response);
}

export async function getTripById(
  tripId: string
): Promise<TripDetails> {
  const response = await fetch(`/api/trips/${tripId}`, {
    cache: "no-store",
  });

  return handleApiResponse<TripDetails>(response);
}

export async function createTrip(input: CreateTripInput): Promise<Trip> {
  const response = await fetch("/api/trips", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return handleApiResponse<Trip>(response);
}

export async function deleteTrip(tripId: string): Promise<void> {
  const response = await fetch(`/api/trips/${tripId}`, {
    method: "DELETE",
  });

  await handleApiResponse<null>(response);
}