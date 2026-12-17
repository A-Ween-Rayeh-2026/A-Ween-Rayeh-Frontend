import type { CityEntry, CheckpointEntry } from "@/types/directory";
import cityNames from "./cities.json";
import checkpointNames from "./checkpoints.json";

export const checkpoints: CheckpointEntry[] = checkpointNames;
export const cities: CityEntry[] = cityNames.map((city) => ({
  ...city,
  count: checkpoints.filter((item) => item.cities.includes(city.slug)).length,
}));

export function findCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function linkedCities(
  checkpoint: CheckpointEntry,
  excludeSlug?: string,
) {
  return cities.filter(
    ({ slug }) => slug !== excludeSlug && checkpoint.cities.includes(slug),
  );
}
