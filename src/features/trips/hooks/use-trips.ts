
import { useQuery } from "@tanstack/react-query";
import { getTrips } from "../services/trip-service";

export const tripsQueryKey = ["trips"] as const;

export function useTrips() {
  return useQuery({
    queryKey: tripsQueryKey,
    queryFn: getTrips,
    refetchInterval: (query) => {
      const hasProcessingTrip = query.state.data?.some(
        (trip) => trip.status === "processing"
      );

      return hasProcessingTrip ? 2000 : false;
    },
  });
}
