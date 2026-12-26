import {
  DAY_MS,
  REFERENCE_SUNDAY,
  WEEKDAY_FORMAT,
} from "@/constants/checkpointInsights";
import type { CheckpointInsights } from "@/types/checkpointInsights";
import type { Locale } from "@/types/preferences";

export function formatPeakHours(
  peaks: CheckpointInsights["peaks"],
  locale: Locale,
) {
  const formatter = new Intl.DateTimeFormat(locale, WEEKDAY_FORMAT);
  return peaks.map(({ weekday, hour, percent }) => {
    const day = formatter.format(REFERENCE_SUNDAY + weekday * DAY_MS);
    return { label: `${day} ${String(hour).padStart(2, "0")}:00`, percent };
  });
}
