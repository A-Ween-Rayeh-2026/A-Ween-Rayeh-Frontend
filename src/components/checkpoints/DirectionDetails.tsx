import Typography from "@mui/material/Typography";
import { NO_STATUS } from "@/constants/checkpointStatus";
import { CONDITIONS } from "@/constants/conditions";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectionStatus } from "@/types/conditions";
import { Badge } from "./CheckpointCardStyles";
import ObservationTime from "./ObservationTime";

export default function DirectionDetails({
  status,
}: {
  status: DirectionStatus;
}) {
  const { messages } = usePreferences();
  const { condition, is_verified, observed_at } = status;
  const Icon = CONDITIONS.find(({ code }) => code === condition)?.Icon;
  const unknown = condition === NO_STATUS.condition;

  return (
    <>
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
    </>
  );
}
