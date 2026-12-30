import { CHECKPOINT_DIRECTIONS } from "@/constants/checkpointStatus";
import { PLACE_KIND, ROAD_DIRECTIONS } from "@/constants/reports";
import type { ReportDirection, ReportPlace } from "@/types/report";
import type { Messages } from "@/types/preferences";
export function directionsFor(place: ReportPlace): readonly ReportDirection[] {
  return place.type === PLACE_KIND.road
    ? ROAD_DIRECTIONS
    : CHECKPOINT_DIRECTIONS.map((item) => item.key);
}
export function directionLabel(messages: Messages, direction: ReportDirection) {
  return direction === CHECKPOINT_DIRECTIONS[0].key ||
    direction === CHECKPOINT_DIRECTIONS[1].key
    ? messages[direction]
    : messages.report[direction];
}
