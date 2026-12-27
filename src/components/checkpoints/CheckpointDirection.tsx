import Typography from "@mui/material/Typography";
import { DirectoryRow } from "@/components/directory/DirectoryStyles";
import { NO_STATUS } from "@/constants/checkpointStatus";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectionProps } from "@/types/checkpointCard";
import { Direction } from "./CheckpointCardStyles";
import DirectionDetails from "./DirectionDetails";

export default function CheckpointDirection({
  direction: { key, Icon: Arrow },
  status = NO_STATUS,
}: DirectionProps) {
  const { messages } = usePreferences();
  return (
    <Direction data-direction={key} spacing={0.75} useFlexGap>
      <DirectoryRow direction="row" useFlexGap spacing={0.6}>
        <Arrow fontSize="small" color="primary" />
        <Typography variant="subtitle2" component="span">
          {messages[key]}
        </Typography>
      </DirectoryRow>
      <DirectionDetails status={status} />
    </Direction>
  );
}
