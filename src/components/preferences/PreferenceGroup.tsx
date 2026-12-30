import type { MouseEvent, PropsWithChildren } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import type { PreferenceGroupProps } from "@/types/preferences";

export default function PreferenceGroup<Value extends string>({
  label,
  value,
  onSelect,
  disabled,
  children,
}: PropsWithChildren<PreferenceGroupProps<Value>>) {
  function handleChange(_: MouseEvent<HTMLElement>, next: Value | null) {
    if (next !== null) onSelect(next);
  }

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1" component="h3">
        {label}
      </Typography>
      <ToggleButtonGroup
        exclusive
        fullWidth
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={handleChange}
      >
        {children}
      </ToggleButtonGroup>
    </Stack>
  );
}
