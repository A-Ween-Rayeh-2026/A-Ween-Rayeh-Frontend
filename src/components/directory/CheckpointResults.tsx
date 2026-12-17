import SignpostRounded from "@mui/icons-material/SignpostRounded";
import PanelTitle from "@/components/layout/PanelTitle";
import { Panel } from "@/components/layout/Layout.styles";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointListProps } from "@/types/directory";
import CheckpointList from "./CheckpointList";
import { DirectoryRow, ResultCount } from "./Directory.styles";

export default function CheckpointResults(props: CheckpointListProps) {
  const { messages } = usePreferences();
  return (
    <Panel variant="outlined">
      <DirectoryRow direction="row" useFlexGap spacing={1}>
        <PanelTitle Icon={SignpostRounded} title={messages.checkpoints} />
        <ResultCount>{props.checkpoints.length}</ResultCount>
      </DirectoryRow>
      <CheckpointList {...props} />
    </Panel>
  );
}
