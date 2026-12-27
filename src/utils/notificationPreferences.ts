import { SUMMARY_HOURS } from "@/constants/notificationPreferences";
import type { SummaryPeriod } from "@/types/notificationPreferences";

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
