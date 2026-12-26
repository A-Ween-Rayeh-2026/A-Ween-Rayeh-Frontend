import { KNOWN_CONDITIONS } from "@/constants/api";
import {
  DUPLICATE_WINDOW_MS,
  MAX_DESCRIPTION_LENGTH,
  MAX_REPORTS_PER_WINDOW,
  REPORT_WINDOW_MS,
  REPORT_FAILURE,
  PLACE_KIND,
} from "@/constants/reports";
import type {
  CommunityReport,
  ReportPlace,
  ReportDraft,
  ReportFailure,
} from "@/types/report";
import { directionsFor } from "@/utils/reportLabels";
import { proximityError, type ReportPosition } from "@/utils/reportDistance";

type Result = { item: CommunityReport } | { error: ReportFailure };
type Submission = {
  place: ReportPlace;
  draft: ReportDraft;
  reports: CommunityReport[];
};
function normalize(text: string) {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}
export function validateReport(
  { place, draft, reports }: Submission,
  now = Date.now(),
) {
  const { direction, condition, description, correctionOf } = draft;
  if (
    !direction ||
    !directionsFor(place).includes(direction) ||
    !condition ||
    !KNOWN_CONDITIONS.includes(condition) ||
    !description.trim() ||
    description.length > MAX_DESCRIPTION_LENGTH
  )
    return REPORT_FAILURE.required;
  if (
    correctionOf &&
    !reports.some(
      (item) => item.id === correctionOf && item.placeId === place.slug,
    )
  )
    return REPORT_FAILURE.required;
  const recent = reports.filter(
    (item) => !item.sample && now - item.timestamp < REPORT_WINDOW_MS,
  );
  if (
    recent.some(
      (item) =>
        item.placeId === place.slug &&
        item.direction === direction &&
        item.condition === condition &&
        now - item.timestamp < DUPLICATE_WINDOW_MS &&
        normalize(item.description) === normalize(description),
    )
  )
    return REPORT_FAILURE.duplicate;
  if (recent.length >= MAX_REPORTS_PER_WINDOW) return REPORT_FAILURE.rate;
}
export function submitMockReport(
  input: Submission,
  coords?: ReportPosition,
): Result {
  const now = Date.now();
  const { place, draft, reports } = input;
  const { direction, condition } = draft;
  const error = validateReport(input, now);
  if (error || !direction || !condition)
    return { error: error ?? REPORT_FAILURE.required };
  if (place.type === PLACE_KIND.checkpoint) {
    const issue = proximityError(place, coords);
    if (issue) return { error: issue };
  }
  return {
    item: {
      id: String(reports.length + 1),
      placeId: place.slug,
      direction,
      condition,
      description: draft.description.trim(),
      photo: draft.photo,
      correctionOf: draft.correctionOf,
      timestamp: now,
      verified: false,
    },
  };
}
