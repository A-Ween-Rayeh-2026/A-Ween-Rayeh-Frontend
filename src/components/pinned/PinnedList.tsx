import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import CheckpointList from "@/components/directory/CheckpointList";
import DirectoryError from "@/components/directory/DirectoryError";
import LoadingCity from "@/components/directory/LoadingCity";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { useDirectory } from "@/hooks/useDirectory";
import { usePinnedCheckpoints } from "@/hooks/usePinnedCheckpoints";
import { usePreferences } from "@/hooks/usePreferences";
import { selectPins } from "@/utils/pinnedCheckpoints";
import PinnedHeading from "./PinnedHeading";

export default function PinnedList() {
  const { pins, toggle } = usePinnedCheckpoints();
  const { messages } = usePreferences();
  const { state, refresh } = useDirectory({ allCheckpoints: true });

  if (state.status === DIRECTORY_STATUS.loading) return <LoadingCity />;
  if (state.status === DIRECTORY_STATUS.error)
    return <DirectoryError list retry={refresh} />;
  const { checkpoints, missing } = selectPins(pins, state.data.checkpoints);

  return (
    <Stack spacing={1.75}>
      <PinnedHeading count={checkpoints.length} refresh={refresh} />
      {!!checkpoints.length && <CheckpointList checkpoints={checkpoints} />}
      {missing.map((slug) => (
        <Alert
          key={slug}
          severity="info"
          sx={{ overflowWrap: "anywhere" }}
          action={
            <Button color="inherit" onClick={() => toggle(slug)}>
              {messages.unpinCheckpoint}
            </Button>
          }
        >
          {messages.missingPin} {slug}
        </Alert>
      ))}
    </Stack>
  );
}
