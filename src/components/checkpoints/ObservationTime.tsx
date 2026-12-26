import Typography from "@mui/material/Typography";
import { useSyncExternalStore } from "react";
import { usePreferences } from "@/hooks/usePreferences";
import type { ObservationTimeProps } from "@/types/checkpointCard";

const subscribe = () => () => {};

export default function ObservationTime({
  observedAt,
  outdated,
}: ObservationTimeProps) {
  const { locale, messages } = usePreferences();
  const date = new Date(observedAt);
  const isValid = Number.isFinite(date.getTime());
  const localTime = useSyncExternalStore(
    subscribe,
    () =>
      isValid
        ? date.toLocaleString(locale, {
            dateStyle: "medium",
            timeStyle: "short",
          })
        : null,
    () => (isValid ? date.toISOString() : null),
  );

  return (
    <Typography variant="caption" color="text.secondary">
      {localTime ? (
        <>
          {outdated ? messages.oldObservation : messages.lastObservation}{" "}
          <time dateTime={observedAt}>{localTime}</time>
        </>
      ) : (
        messages.noObservation
      )}
    </Typography>
  );
}
