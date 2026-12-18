import Stack from "@mui/material/Stack";
import SignpostRounded from "@mui/icons-material/SignpostRounded";
import PanelTitle from "@/components/layout/PanelTitle";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointListProps } from "@/types/directory";
import CheckpointList from "./CheckpointList";
import { DirectoryRow, ResultCount } from "./Directory.styles";

export default function CheckpointResults(props: CheckpointListProps) {
  const { messages } = usePreferences();
  return (
    <Stack spacing={1.75}>
      <DirectoryRow direction="row" useFlexGap spacing={1}>
        <PanelTitle Icon={SignpostRounded} title={messages.checkpoints} />
        <ResultCount>{props.checkpoints.length}</ResultCount>
      </DirectoryRow>
      <CheckpointList {...props} />
    </Stack>
  );
}
