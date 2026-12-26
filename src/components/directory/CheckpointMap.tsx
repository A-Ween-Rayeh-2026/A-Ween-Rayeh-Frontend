"use client";

import "leaflet/dist/leaflet.css";
import { useCheckpointMap } from "@/hooks/useCheckpointMap";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Checkpoint } from "@/types/checkpoint";
import { usePreferences } from "@/hooks/usePreferences";
import CheckpointDetails from "@/components/checkpoints/CheckpointDetails";
import { Canvas } from "./CheckpointMapStyles";

export default function CheckpointMap({ items }: { items: Checkpoint[] }) {
  const { messages: t } = usePreferences();
  const { element, selected, failed, count, close } = useCheckpointMap(items);

  return (
    <Stack spacing={1.25}>
      <Typography variant="body2" role="status">
        {t.checkpointCount(count)} · {t.mapHint}
      </Typography>
      {count !== items.length && (
        <Alert severity="info">{t.missingCoordinates}</Alert>
      )}
      {count > 0 && failed && <Alert severity="warning">{t.tileError}</Alert>}
      {count > 0 && (
        <Canvas ref={element} dir="ltr" role="region" aria-label={t.mapLabel} />
      )}
      {selected && <CheckpointDetails slug={selected} onClose={close} />}
    </Stack>
  );
}
