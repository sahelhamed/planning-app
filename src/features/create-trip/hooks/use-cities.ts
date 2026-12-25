
import { useQuery } from "@tanstack/react-query";
import { getCities } from "../services/city-service";

export const citiesQueryKey = ["cities"] as const;

export function useCities() {
  return useQuery({
    queryKey: citiesQueryKey,
    queryFn: getCities,
  });
}
