import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { usePreferences } from "@/hooks/usePreferences";
import { insightExamples } from "@/data/insightExamples";
import type { CheckpointExample } from "@/types/checkpointCard";
import CheckpointCard from "./CheckpointCard";
import InsightPanel from "./InsightPanel";

export default function PreviewDetails({
  item,
  onClose,
}: {
  item: CheckpointExample;
  onClose: () => void;
}) {
  const { messages: t } = usePreferences();
  return (
    <Dialog
      open
      fullWidth
      maxWidth="sm"
      onClose={onClose}
      aria-labelledby="preview-details"
      slotProps={{ paper: { sx: { m: 1.5, width: "100%" } } }}
    >
      <DialogTitle id="preview-details">
        {t.checkpointDetails} · {t.mockLabel}
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Alert severity="info">{t.sampleHint}</Alert>
          <CheckpointCard
            name={t.sampleName(item.id)}
            entering={item.entering}
            leaving={item.leaving}
          />
          <InsightPanel data={insightExamples[item.id]} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t.closeDetails}</Button>
      </DialogActions>
    </Dialog>
  );
}
