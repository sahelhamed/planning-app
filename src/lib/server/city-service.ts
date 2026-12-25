import { cities } from "@/lib/server/data/cities";

export function getAllCities() {
  return cities;
}

export function getCityById(id: string) {
  return cities.find((city) => city.id === id) ?? null;
}