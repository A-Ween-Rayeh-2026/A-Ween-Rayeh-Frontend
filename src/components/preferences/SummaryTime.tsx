import { useState } from "react";
import { SUMMARY_HOURS } from "@/constants/notificationPreferences";
import { usePreferences } from "@/hooks/usePreferences";
import type { SummaryPeriod } from "@/types/notificationPreferences";
import { validSummaryTime } from "@/utils/notificationPreferences";
import { ReminderInput } from "./NotificationStyles";

type Props = {
  period: SummaryPeriod;
  value: string;
  disabled: boolean;
  onChange: (next: string) => void;
};

export default function SummaryTime({
  period,
  value,
  disabled,
  onChange,
}: Props) {
  const {
    messages: { notifications: t },
  } = usePreferences();
  const [draft, setDraft] = useState<string | null>(null);
  const error = draft !== null && !disabled;
  return (
    <ReminderInput
      size="small"
      type="time"
      value={error ? draft : value}
      disabled={disabled}
      error={error}
      helperText={error ? t[`${period}Error`] : undefined}
      slotProps={{
        htmlInput: {
          ...SUMMARY_HOURS[period],
          dir: "ltr",
          "aria-label": t[`${period}Time`],
        },
      }}
      onChange={(event) => {
        const next = event.target.value;
        if (!validSummaryTime(period, next)) {
          setDraft(next);
          return;
        }
        setDraft(null);
        onChange(next);
      }}
      onBlur={() => setDraft(null)}
    />
  );
}
