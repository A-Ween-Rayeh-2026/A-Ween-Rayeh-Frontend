import Stack from "@mui/material/Stack";
import CheckpointList from "@/components/directory/CheckpointList";
import { HOME_PIN_LIMIT } from "@/constants/pinned";
import { usePinnedCheckpoints } from "@/hooks/usePinnedCheckpoints";
import type { Checkpoint } from "@/types/checkpoint";
import { selectPins } from "@/utils/pinnedCheckpoints";
import PinnedHeading from "./PinnedHeading";

export default function HomePins({ items }: { items: Checkpoint[] }) {
  const { pins } = usePinnedCheckpoints();
  if (!pins.length) return null;
  const { checkpoints } = selectPins(pins, items);
  if (!checkpoints.length) return null;

  return (
    <Stack spacing={1.75}>
      <PinnedHeading count={checkpoints.length} />
      <CheckpointList checkpoints={checkpoints.slice(0, HOME_PIN_LIMIT)} />
    </Stack>
  );
}
