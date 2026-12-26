import type { CHECKPOINT_DIRECTIONS } from "@/constants/checkpointStatus";
import type { DirectionStatus } from "./conditions";
import type { CheckpointEntry, PlaceName } from "./directory";

export type CheckpointCardProps = Pick<
  CheckpointEntry,
  "entering" | "leaving"
> & {
  onDetails?: () => void;
  name: string;
  distanceMeters?: number | null;
  reportSlug?: string;
  cities?: PlaceName[];
  selectedCity?: string;
  slug?: string;
};

export type DirectionProps = {
  direction: (typeof CHECKPOINT_DIRECTIONS)[number];
  status?: DirectionStatus;
};

export type ObservationTimeProps = {
  observedAt: string;
  outdated: boolean;
};

export type CheckpointExample = Required<
  Pick<CheckpointEntry, "entering" | "leaving">
> & {
  id: number;
};
