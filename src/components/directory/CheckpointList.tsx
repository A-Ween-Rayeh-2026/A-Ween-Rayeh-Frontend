import Stack from "@mui/material/Stack";
import CheckpointCard from "@/components/checkpoints/CheckpointCard";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointListProps } from "@/types/directory";
import { placeName } from "@/utils/directory";

export default function CheckpointList({
  checkpoints,
  city,
}: CheckpointListProps) {
  const { locale } = usePreferences();

  return (
    <Stack spacing={1.5}>
      {checkpoints.map((item) => (
        <CheckpointCard
          key={item.slug}
          name={placeName(item, locale)}
          cities={item.cities}
          selectedCity={city?.slug}
          entering={item.entering}
          leaving={item.leaving}
          distanceMeters={item.distance_meters}
          reportSlug={item.slug}
        />
      ))}
    </Stack>
  );
}
