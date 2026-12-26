import NorthEastRounded from "@mui/icons-material/NorthEastRounded";
import SouthWestRounded from "@mui/icons-material/SouthWestRounded";
import type { DirectionStatus } from "@/types/conditions";

export const CHECKPOINT_DIRECTIONS = [
  { key: "entering", Icon: SouthWestRounded },
  { key: "leaving", Icon: NorthEastRounded },
] as const;

export const NO_STATUS: DirectionStatus = {
  condition: "unknown",
  is_verified: null,
  observed_at: null,
};
