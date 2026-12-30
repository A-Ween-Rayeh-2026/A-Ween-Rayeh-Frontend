"use client";
import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { usePreferences } from "@/hooks/usePreferences";
import CheckpointDetailsContent from "./CheckpointDetailsContent";

type Props = { slug: string; onClose: () => void };

export default function CheckpointDetails({ slug, onClose }: Props) {
  const { messages: t } = usePreferences();
  const [attempt, setAttempt] = useState(0);
  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="md"
      aria-labelledby="checkpoint-title"
      slotProps={{ paper: { sx: { m: 1.5, width: "100%" } } }}
    >
      <DialogTitle id="checkpoint-title">{t.checkpointDetails}</DialogTitle>
      <DialogContent>
        <CheckpointDetailsContent
          key={slug + ":" + attempt}
          slug={slug}
          retry={() => setAttempt((a) => a + 1)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t.closeDetails}</Button>
      </DialogActions>
    </Dialog>
  );
}
