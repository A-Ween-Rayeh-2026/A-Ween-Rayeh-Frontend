import type { Checkpoint, CheckpointCity } from "./checkpoint";

export type DirectoryQuery = {
  citySlug?: string;
  allCheckpoints?: boolean;
};

export type DirectoryData = {
  cities: (CheckpointCity & { count: number })[];
  checkpoints: Checkpoint[];
};
