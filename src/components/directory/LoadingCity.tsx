"use client";

import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CITY_SKELETON_HEIGHTS } from "@/constants/directory";
import { usePreferences } from "@/hooks/usePreferences";

export default function LoadingCity() {
  const { messages } = usePreferences();

  return (
    <Stack spacing={2} role="status">
      <Typography variant="subtitle1">{messages.loadingCity}</Typography>
      {Object.entries(CITY_SKELETON_HEIGHTS).map(([section, height]) => (
        <Skeleton key={section} variant="rounded" height={height} />
      ))}
    </Stack>
  );
}
