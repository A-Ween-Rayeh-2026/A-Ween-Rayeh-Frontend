import { CONDITIONS } from "./conditions";
import { METERS_PER_KM } from "./nearby";

export const REPORTS_ENABLED =
  process.env.NODE_ENV === "development" ||
  process.env.NEXT_PUBLIC_REPORTS_DEMO === "true";
export const REPORT_TIME_ZONE = "Asia/Hebron";
export const REPORTS_PAGE = "reports";
export const REPORT_RADIUS_METERS = 1_500;
export const MAX_REPORT_ACCURACY_METERS = 100;
export const REPORT_RADIUS_KM = REPORT_RADIUS_METERS / METERS_PER_KM;
export const MAX_DESCRIPTION_LENGTH = 300;
export const PHOTO_FORMATS = ["image/jpeg", "image/png", "image/webp"];
export const MAX_PHOTO_MB = 2;
export const MAX_PHOTO_BYTES = MAX_PHOTO_MB * 1024 * 1024;
export const REPORT_STATUSES = CONDITIONS.filter(
  (option) => option.code !== "unknown",
);
export const ROAD_DIRECTIONS = ["towardHill", "towardValley"] as const;
export const PLACE_KIND = { road: "road", checkpoint: "checkpoint" } as const;
export const REPORT_FAILURE = {
  required: "required",
  duplicate: "duplicate",
  rate: "rate",
  invalidPhoto: "invalidPhoto",
  tooFar: "tooFar",
  lowAccuracy: "lowAccuracy",
  unavailable: "unavailable",
} as const;

export const DUPLICATE_WINDOW_MS = 60_000;
export const REPORT_WINDOW_MS = 10 * DUPLICATE_WINDOW_MS;
export const MAX_REPORTS_PER_WINDOW = 5;
export const EARTH_RADIUS_METERS = 6_371_000;
export const DEGREES_PER_RADIAN = 180 / Math.PI;
export const DEMO_CHECKPOINT = "demo:olive";
export const DEMO_ROAD = "demo:valley";
