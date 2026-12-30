import { MAX_API_TEXT_LENGTH } from "@/constants/api";
import type { Checkpoint } from "@/types/checkpoint";

export function parsePins(raw: string): string[] {
  if (!raw) return [];
  try {
    const items: unknown = JSON.parse(raw);
    if (!Array.isArray(items)) return [];
    return [
      ...new Set(
        items.filter(
          (value): value is string =>
            typeof value === "string" &&
            !!value &&
            value === value.trim() &&
            value !== "." &&
            value !== ".." &&
            !value.includes("\0") &&
            Array.from(value).length <= MAX_API_TEXT_LENGTH,
        ),
      ),
    ];
  } catch {
    return [];
  }
}

export function updatePins(
  pins: string[],
  slug: string,
  pinned: boolean,
  index = 0,
) {
  if (pins.includes(slug) === pinned) return pins;
  if (!pinned) return pins.filter((item) => item !== slug);
  const next = [...pins];
  next.splice(index, 0, slug);
  return next;
}

export function selectPins(pins: string[], items: Checkpoint[]) {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  const checkpoints: Checkpoint[] = [];
  const missing: string[] = [];
  for (const slug of pins) {
    const item = bySlug.get(slug);
    if (item) checkpoints.push(item);
    else missing.push(slug);
  }
  return { checkpoints, missing };
}
