import type { COMPARISON_VIEW } from "@/constants/comparison";
import type { CheckpointStatus } from "./checkpoint";
import type { PlaceName } from "./directory";

export type CityPair = readonly [PlaceName, PlaceName];
export type ComparisonView =
  (typeof COMPARISON_VIEW)[keyof typeof COMPARISON_VIEW];
export type Road = PlaceName & {
  type: "road";
  cities: PlaceName[];
  directions: (CheckpointStatus & { towards: PlaceName })[];
};
