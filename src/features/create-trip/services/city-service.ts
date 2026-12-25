import { handleApiResponse } from "@/lib/api/api-response";
import type { City } from "@/types/city";

export async function getCities(): Promise<City[]> {
  const response = await fetch("/api/cities", {
    cache: "no-store",
  });

  return handleApiResponse<City[]>(response);
}