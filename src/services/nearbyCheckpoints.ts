import { MAX_PAGE_SIZE } from "@/constants/api";
import {
  INVALID_NEARBY_RESULT,
  NEARBY_RADIUS_METERS,
} from "@/constants/nearby";
import type { Checkpoint } from "@/types/checkpoint";
import { isCheckpoint } from "@/utils/directoryValidation";
import { readPages } from "@/utils/readPages";
import { getCheckpoints } from "./checkpointsApi";

type Position = Pick<GeolocationCoordinates, "latitude" | "longitude">;

function withDistance(item: Checkpoint) {
  const meters = item?.distance_meters;
  if (
    !isCheckpoint(item) ||
    meters == null ||
    !Number.isSafeInteger(meters) ||
    meters < 0 ||
    meters > NEARBY_RADIUS_METERS
  ) {
    throw new Error(INVALID_NEARBY_RESULT);
  }
  return { ...item, distance_meters: meters };
}

export async function getNearbyCheckpoints(
  { latitude, longitude }: Position,
  signal?: AbortSignal,
) {
  const results = await readPages(async (offset) => {
    const page = await getCheckpoints(
      {
        lat: latitude,
        lng: longitude,
        radius_m: NEARBY_RADIUS_METERS,
        limit: MAX_PAGE_SIZE,
        offset,
      },
      signal,
    );
    return { ...page, items: page.items.map(withDistance) };
  });
  return results.sort((a, b) => a.distance_meters - b.distance_meters);
}
