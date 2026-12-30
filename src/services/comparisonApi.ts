import { API_PATHS, MAX_PAGE_SIZE } from "@/constants/api";
import type { PaginatedResponse } from "@/types/api";
import type { Road } from "@/types/comparison";
import { checkpointParams } from "@/utils/checkpointQuery";
import { inCity } from "@/utils/comparison";
import {
  isCity,
  isCitySlug,
  isCheckpoint,
  validStatus,
} from "@/utils/directoryValidation";
import { readPages } from "@/utils/readPages";
import { apiClient } from "./apiClient";
import { getCheckpoints } from "./checkpointsApi";
import { getCities } from "./citiesApi";

const limit = MAX_PAGE_SIZE;

function cityFilter(first: string, second: string) {
  if (!isCitySlug(first) || !isCitySlug(second) || first === second) {
    throw new TypeError("Two distinct cities are required");
  }
  return [first, second];
}

export async function getComparisonCities(signal?: AbortSignal) {
  const cities = await readPages((offset) =>
    getCities({ limit, offset }, signal),
  );
  if (!cities.every(isCity)) throw new Error("Invalid city list");
  return cities;
}

export async function getComparisonCheckpoints(
  first: string,
  second: string,
  signal?: AbortSignal,
) {
  const city = cityFilter(first, second);
  const items = await readPages((offset) =>
    getCheckpoints({ city, limit, offset }, signal),
  );
  for (const item of items) {
    if (!isCheckpoint(item) || !city.some((slug) => inCity(item, slug)))
      throw new Error("Invalid checkpoint for selected cities");
  }
  return items;
}

function isValidComparisonRoad(road: Road) {
  return (
    road?.type === "road" &&
    isCity(road) &&
    Array.isArray(road.cities) &&
    road.cities.length === 2 &&
    road.cities.every(isCity) &&
    Array.isArray(road.directions) &&
    road.directions.length === 2 &&
    road.directions.every(
      (direction) =>
        validStatus(direction) &&
        isCity(direction.towards) &&
        inCity(road, direction.towards.slug),
    ) &&
    road.directions[0].towards.slug !== road.directions[1].towards.slug
  );
}

export async function getComparisonRoads(
  first: string,
  second: string,
  signal?: AbortSignal,
) {
  const city = cityFilter(first, second);
  const roads = await readPages(async (offset) => {
    const { data } = await apiClient.get<PaginatedResponse<Road>>(
      API_PATHS.roads,
      {
        params: checkpointParams({ city, limit, offset }),
        signal,
      },
    );
    return data;
  });
  for (const road of roads) {
    if (
      !isValidComparisonRoad(road) ||
      !city.some((slug) => inCity(road, slug))
    )
      throw new Error("Invalid road for selected cities");
  }
  return roads;
}
