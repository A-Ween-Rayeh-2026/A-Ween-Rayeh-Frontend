import {
  DEFAULT_NOTIFICATIONS,
  SUMMARY_HOURS,
} from "@/constants/notificationPreferences";
import type {
  NotificationPreferences,
  SummaryPeriod,
} from "@/types/notificationPreferences";

export function validSummaryTime(
  period: SummaryPeriod,
  value: unknown,
): value is string {
  const { min, max } = SUMMARY_HOURS[period];
  return (
    typeof value === "string" &&
    /^\d{2}:[0-5]\d$/.test(value) &&
    value >= min &&
    value <= max
  );
}

export function parseNotificationPreferences(
  raw: string,
): NotificationPreferences {
  if (!raw) return DEFAULT_NOTIFICATIONS;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data))
      return DEFAULT_NOTIFICATIONS;
    const saved = data as Record<string, unknown>;
    return {
      nearby: saved.nearby === true,
      important: saved.important === true,
      morning: saved.morning === true,
      evening: saved.evening === true,
      morningTime: validSummaryTime("morning", saved.morningTime)
        ? saved.morningTime
        : DEFAULT_NOTIFICATIONS.morningTime,
      eveningTime: validSummaryTime("evening", saved.eveningTime)
        ? saved.eveningTime
        : DEFAULT_NOTIFICATIONS.eveningTime,
    };
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
}
