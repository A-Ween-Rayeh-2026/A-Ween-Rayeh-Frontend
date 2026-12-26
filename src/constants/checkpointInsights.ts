export const OBSERVATION_FORMAT = {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Hebron",
} as const;

export const WEEKDAY_FORMAT = { weekday: "long", timeZone: "UTC" } as const;
export const REFERENCE_SUNDAY = Date.UTC(2026, 0, 4);
export const DAY_MS = 24 * 60 * 60 * 1000;
