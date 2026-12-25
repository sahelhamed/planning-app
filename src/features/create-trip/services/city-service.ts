
import type { City } from "@/types/city";

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

async function handleApiResponse<T>(response: Response): Promise<T> {
  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success || result.data === undefined) {
    throw new Error(result.message ?? "Something went wrong.");
  }

  return result.data;
}

export async function getCities(): Promise<City[]> {
  const response = await fetch("/api/cities", {
    cache: "no-store",
  });

  return handleApiResponse<City[]>(response);
}
