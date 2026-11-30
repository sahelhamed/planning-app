import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTrip } from "../../trips/services/trip-service";
import { tripsQueryKey } from "../../trips/hooks/use-trips";

export function useCreateTrip() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTrip,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: tripsQueryKey,
      });
    },
  });
}