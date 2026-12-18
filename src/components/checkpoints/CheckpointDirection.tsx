import Typography from "@mui/material/Typography";
import { DirectoryRow } from "@/components/directory/Directory.styles";
import { NO_STATUS } from "@/constants/checkpointStatus";
import { CONDITIONS } from "@/constants/conditions";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectionProps } from "@/types/checkpointCard";
import { Badge, Direction } from "./CheckpointCard.styles";
import ObservationTime from "./ObservationTime";

export default function CheckpointDirection({
  direction: { key, Icon: Arrow },
  status = NO_STATUS,
}: DirectionProps) {
  const { messages } = usePreferences();
  const { condition, is_verified, observed_at } = status;
  const Icon = CONDITIONS.find(({ code }) => code === condition)?.Icon;
  const unknown = condition === NO_STATUS.condition;

  return (
    <Direction data-direction={key} spacing={0.75} useFlexGap>
      <DirectoryRow direction="row" useFlexGap spacing={0.6}>
        <Arrow fontSize="small" color="primary" />
        <Typography variant="subtitle2" component="span">
          {messages[key]}
        </Typography>
      </DirectoryRow>
      <Badge code={condition}>
        {Icon && <Icon />}
        {messages.conditions[condition].label}
      </Badge>
      {!unknown && is_verified !== null && (
        <Typography variant="body2" color="text.secondary">
          {is_verified ? messages.verified : messages.unverified}
        </Typography>
      )}
      {observed_at ? (
        <ObservationTime observedAt={observed_at} outdated={unknown} />
      ) : (
        <Typography variant="caption" color="text.secondary">
          {messages.noObservation}
        </Typography>
      )}
    </Direction>
  );
}
