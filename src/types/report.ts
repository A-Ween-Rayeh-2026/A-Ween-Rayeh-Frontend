import type { KNOWN_CONDITIONS } from "@/constants/api";
import type { CHECKPOINT_DIRECTIONS } from "@/constants/checkpointStatus";
import type {
  ROAD_DIRECTIONS,
  PLACE_KIND,
  REPORT_FAILURE,
} from "@/constants/reports";
import type { NEARBY_STATE } from "@/constants/nearby";
import type { PlaceName } from "./directory";
import type { Locale } from "./preferences";

export type ReportPlace = PlaceName &
  (
    | {
        type: typeof PLACE_KIND.checkpoint;
        latitude: number;
        longitude: number;
      }
    | { type: typeof PLACE_KIND.road }
  );
export type ReportDirection =
  | (typeof CHECKPOINT_DIRECTIONS)[number]["key"]
  | (typeof ROAD_DIRECTIONS)[number];
export type ReportStatus = (typeof KNOWN_CONDITIONS)[number];
type ReportFields = {
  description: string;
  photo?: string;
  correctionOf?: string;
};
export type ReportDraft = ReportFields & {
  direction: ReportDirection | null;
  condition: ReportStatus | null;
};
export type CommunityReport = ReportFields & {
  id: string;
  placeId: string;
  timestamp: number;
  direction: ReportDirection;
  condition: ReportStatus;
  sample?: Record<Locale, string>;
  verified: false;
};
export type ReportFailure =
  | (typeof REPORT_FAILURE)[keyof typeof REPORT_FAILURE]
  | typeof NEARBY_STATE.denied
  | typeof NEARBY_STATE.timeout
  | typeof NEARBY_STATE.unsupported
  | typeof NEARBY_STATE.insecure;
