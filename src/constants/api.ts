export const API_TIMEOUT_MS = 10_000;
export const MAX_PAGE_SIZE = 500;
export const MAX_PAGE_OFFSET = 100_000;
export const MAX_API_TEXT_LENGTH = 100;
export const MAX_LATITUDE = 90;
export const MAX_LONGITUDE = 180;
export const MAX_CHECKPOINT_RADIUS_M = 50_000;

export const API_PATHS = {
  health: "/health",
  cities: "/cities",
  checkpoints: "/checkpoints",
  roads: "/roads",
} as const;

export const KNOWN_CONDITIONS = [
  "open",
  "traffic",
  "heavy_traffic",
  "closed",
] as const;
