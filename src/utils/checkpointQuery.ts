import {
  MAX_API_TEXT_LENGTH,
  MAX_CHECKPOINT_RADIUS_M,
  MAX_LATITUDE,
  MAX_LONGITUDE,
  MAX_PAGE_OFFSET,
  MAX_PAGE_SIZE,
} from "@/constants/api";
import type { CheckpointQuery } from "@/types/checkpoint";

function cleanText(input: string) {
  const value = input.trim();
  if (value.includes("\0") || Array.from(value).length > MAX_API_TEXT_LENGTH) {
    throw new TypeError("Invalid filter text");
  }
  return value;
}

export function checkpointSlug(input: string) {
  const value = cleanText(input);
  if (!value || value === "." || value === "..") {
    throw new TypeError("Invalid checkpoint slug");
  }
  return value;
}

function filters(values?: string[]) {
  const unique = new Set(values?.map(cleanText).filter(Boolean));
  return unique.size ? [...unique] : undefined;
}

function checkRange(
  value: number | undefined,
  min: number,
  max: number,
  name: string,
) {
  if (
    value !== undefined &&
    (!Number.isInteger(value) || value < min || value > max)
  ) {
    throw new RangeError(`Invalid ${name}`);
  }
}

function checkPosition({ lat, lng, radius_m }: CheckpointQuery) {
  if (lat === undefined && lng === undefined && radius_m === undefined) return;

  if (
    lat === undefined ||
    lng === undefined ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng)
  ) {
    throw new TypeError(
      "Both latitude and longitude are required for a location search",
    );
  }
  if (Math.abs(lat) > MAX_LATITUDE || Math.abs(lng) > MAX_LONGITUDE) {
    throw new RangeError("Invalid coordinates");
  }
  checkRange(radius_m, 1, MAX_CHECKPOINT_RADIUS_M, "search radius");
}

export function checkpointParams(query: CheckpointQuery) {
  const { city, slug, search, lat, lng, radius_m, limit, offset } = query;
  checkPosition(query);
  checkRange(limit, 1, MAX_PAGE_SIZE, "page size");
  checkRange(offset, 0, MAX_PAGE_OFFSET, "offset");

  return {
    city: filters(city),
    slug: filters(slug),
    search: cleanText(search ?? "") || undefined,
    lat,
    lng,
    radius_m,
    limit,
    offset,
  };
}
