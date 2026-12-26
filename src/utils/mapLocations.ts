import type { Checkpoint } from "@/types/checkpoint";
import { normalizeSearch } from "@/utils/directory";

export function located(item: Checkpoint) {
  return (
    Number.isFinite(item.latitude) &&
    Math.abs(item.latitude) <= 85.05112878 &&
    Number.isFinite(item.longitude) &&
    Math.abs(item.longitude) <= 180
  );
}

export function mapLocations(items: Checkpoint[], term: string) {
  return items.filter(
    (item) =>
      !term ||
      [item, ...item.cities].some((place) =>
        [place.slug, place.name_ar, place.name_en].some((name) =>
          normalizeSearch(name).includes(term),
        ),
      ),
  );
}
