import type { DIRECTORY_STATUS } from "@/constants/directory";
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

export type ComparisonListState<T> =
  | { status: typeof DIRECTORY_STATUS.loading }
  | { status: typeof DIRECTORY_STATUS.error }
  | { status: typeof DIRECTORY_STATUS.ready; items: T[] };
