import { KNOWN_CONDITIONS, MAX_API_TEXT_LENGTH } from "@/constants/api";
import type {
  Checkpoint,
  CheckpointCity,
  CheckpointStatus,
} from "@/types/checkpoint";

export function isCitySlug(slug: string) {
  return (
    typeof slug === "string" &&
    slug.length > 0 &&
    Array.from(slug).length <= MAX_API_TEXT_LENGTH &&
    slug === slug.trim() &&
    slug !== "." &&
    slug !== ".." &&
    !slug.includes("/") &&
    !slug.includes("\0")
  );
}

export function isCity(city: CheckpointCity) {
  return isCitySlug(city?.slug) && hasNames(city);
}

function hasNames(place: CheckpointCity) {
  return [place.name_ar, place.name_en].every(
    (name) => typeof name === "string" && name.trim().length > 0,
  );
}

export function validStatus(status: CheckpointStatus) {
  if (!status) return false;
  const time = status.observed_at;
  const dated = typeof time === "string" && Number.isFinite(Date.parse(time));
  if (status.condition === "unknown") {
    return status.is_verified === null && (time === null || dated);
  }
  return (
    KNOWN_CONDITIONS.includes(status.condition) &&
    dated &&
    typeof status.is_verified === "boolean"
  );
}

export function isCheckpoint(item: Checkpoint) {
  return (
    item?.type === "checkpoint" &&
    typeof item.slug === "string" &&
    Boolean(item.slug.trim()) &&
    hasNames(item) &&
    Array.isArray(item.cities) &&
    item.cities.every(isCity) &&
    validStatus(item.entering) &&
    validStatus(item.leaving)
  );
}
