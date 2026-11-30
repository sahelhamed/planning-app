
import { useQuery } from "@tanstack/react-query";
import { getTripById } from "@/features/trips/services/trip-service";

export const tripDetailsQueryKey = (tripId: string) =>
  ["trip-details", tripId] as const;

export function useTripDetails(tripId: string) {
  return useQuery({
    queryKey: tripDetailsQueryKey(tripId),
    queryFn: () => getTripById(tripId),
    enabled: Boolean(tripId),
  });
}
