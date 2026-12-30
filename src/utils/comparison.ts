import { COMPARISON_VIEW } from "@/constants/comparison";
import type { Checkpoint } from "@/types/checkpoint";
import type { CityPair, ComparisonView } from "@/types/comparison";
import type { Condition } from "@/types/conditions";
import type { PlaceName } from "@/types/directory";

export function inCity(item: { cities: PlaceName[] }, slug: string) {
  return item.cities.some((city) => city.slug === slug);
}

export function comparisonCity(pair: CityPair, view: ComparisonView) {
  if (view === COMPARISON_VIEW.both) return undefined;
  return view === COMPARISON_VIEW.first ? pair[0] : pair[1];
}

export function countDirections(checkpoints: Checkpoint[], slug: string) {
  const totals = new Map<Condition, number>();
  for (const item of checkpoints) {
    if (!inCity(item, slug)) continue;
    for (const { condition } of [item.entering, item.leaving]) {
      totals.set(condition, (totals.get(condition) ?? 0) + 1);
    }
  }
  return totals;
}
