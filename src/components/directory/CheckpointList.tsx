import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import { cityHref } from "@/constants/directory";
import { linkedCities } from "@/data/directory";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointListProps } from "@/types/directory";
import { placeName } from "@/utils/directory";
import { DirectoryRow, LocationRow } from "./Directory.styles";

export default function CheckpointList({
  checkpoints,
  city,
}: CheckpointListProps) {
  const { messages, locale } = usePreferences();
  return (
    <Stack>
      {checkpoints.map((item) => (
        <LocationRow key={item.slug} spacing={0.5}>
          <DirectoryRow direction="row" spacing={1} useFlexGap>
            <PlaceOutlined color="primary" fontSize="small" />
            <Typography variant="subtitle1" component="h3">
              {placeName(item, locale)}
            </Typography>
          </DirectoryRow>
          <Typography variant="body2" color="text.secondary">
            {messages.conditions.unknown.label}
          </Typography>
          <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap" }}>
            {linkedCities(item, city?.slug).map((entry) => (
              <Button
                key={entry.slug}
                component={Link}
                href={cityHref(entry.slug)}
                size="small"
              >
                {placeName(entry, locale)}
              </Button>
            ))}
          </Stack>
        </LocationRow>
      ))}
    </Stack>
  );
}
