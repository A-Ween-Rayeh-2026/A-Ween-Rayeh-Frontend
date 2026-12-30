import { isAxiosError } from "axios";
import { MAX_PAGE_SIZE } from "@/constants/api";
import type { DirectoryData, DirectoryQuery } from "@/types/directoryApi";
import { isCheckpoint, isCity, isCitySlug } from "@/utils/directoryValidation";
import { readPages } from "@/utils/readPages";
import { getCities, getCityBySlug } from "./citiesApi";
import { getCheckpoints } from "./checkpointsApi";

export async function getDirectoryCity(slug: string) {
  if (!isCitySlug(slug)) return null;
  try {
    const city = await getCityBySlug(slug);
    if (!isCity(city) || city.slug !== slug) throw new Error("Invalid city");
    return city;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) return null;
    throw error;
  }
}

export async function getDirectory(
  { citySlug, allCheckpoints }: DirectoryQuery = {},
  signal?: AbortSignal,
): Promise<DirectoryData> {
  if (citySlug !== undefined && !isCitySlug(citySlug)) {
    throw new TypeError("Invalid city filter");
  }
  const city = citySlug ? [citySlug] : undefined;
  const limit = MAX_PAGE_SIZE;
  const [cities, checkpoints] = await Promise.all([
    city || allCheckpoints
      ? []
      : readPages((offset) => getCities({ limit, offset }, signal)),
    readPages((offset) => getCheckpoints({ city, limit, offset }, signal)),
  ]);

  if (!cities.every(isCity)) throw new Error("Invalid city list");
  const counts = new Map<string, number>();
  for (const item of checkpoints) {
    if (!isCheckpoint(item)) throw new Error("Invalid checkpoint");
    const slugs = new Set(item.cities.map((place) => place.slug));
    if (citySlug && !slugs.has(citySlug)) throw new Error("Unexpected city");
    for (const slug of slugs) counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }
  return {
    cities: cities.map((place) => ({
      ...place,
      count: counts.get(place.slug) ?? 0,
    })),
    checkpoints,
  };
}
