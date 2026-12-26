export const NEARBY_RADIUS_METERS = 1_500;
export const METERS_PER_KM = 1_000;
export const NEARBY_PAGE = "nearby";
export const NEARBY_STATE = {
  idle: "idle",
  locating: "locating",
  loading: "loading",
  ready: "ready",
  denied: "denied",
  unavailable: "unavailable",
  timeout: "timeout",
  unsupported: "unsupported",
  insecure: "insecure",
  failed: "failed",
} as const;

export const POSITION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  maximumAge: 0,
  timeout: 12_000,
};

export const INVALID_NEARBY_RESULT = "Invalid nearby checkpoint";
