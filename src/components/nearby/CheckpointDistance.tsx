import NearMeRounded from "@mui/icons-material/NearMeRounded";
import Typography from "@mui/material/Typography";
import { usePreferences } from "@/hooks/usePreferences";
import { formatDistance } from "@/utils/formatDistance";
import { DistanceBadge } from "./NearbyStyles";

export default function CheckpointDistance({ meters }: { meters: number }) {
  const { locale, messages } = usePreferences();
  return (
    <DistanceBadge direction="row" spacing={0.5} useFlexGap>
      <NearMeRounded fontSize="inherit" />
      <Typography variant="subtitle2">
        {formatDistance(meters, locale, messages.distanceUnits)}
      </Typography>
    </DistanceBadge>
  );
}
