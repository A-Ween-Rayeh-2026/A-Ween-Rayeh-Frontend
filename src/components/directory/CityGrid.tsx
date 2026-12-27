import Link from "next/link";
import AppsRounded from "@mui/icons-material/AppsRounded";
import LocationCityRounded from "@mui/icons-material/LocationCityRounded";
import NearMeRounded from "@mui/icons-material/NearMeRounded";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PanelTitle from "@/components/layout/PanelTitle";
import { NearbyRow } from "@/components/nearby/NearbyStyles";
import { allCheckpointsHref, cityHref } from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";
import { placeName } from "@/utils/directory";
import type { CityGridProps, CityTileProps } from "@/types/directory";
import { DirectoryRow, ResultCount, Tile } from "./DirectoryStyles";
import CompareLink from "@/components/comparison/CompareLink";
import CityMark from "./CityMark";

function CityTile({ city, count }: CityTileProps) {
  const { messages, locale } = usePreferences();

  return (
    <Grid size={{ xs: 6, sm: 4 }}>
      <Tile
        prefetch={false}
        href={city ? cityHref(city.slug) : allCheckpointsHref}
        data-all={city ? undefined : ""}
      >
        <Stack>
          <Typography variant={city ? "h6" : "subtitle1"} component="strong">
            {city ? placeName(city, locale) : messages.allCheckpoints}
          </Typography>
          <Typography
            variant="body2"
            color={city ? "text.secondary" : "inherit"}
            component="small"
          >
            {messages.checkpointCount(count)}
          </Typography>
        </Stack>
        {city ? (
          <CityMark slug={city.slug} />
        ) : (
          <AppsRounded fontSize="large" />
        )}
      </Tile>
    </Grid>
  );
}

export default function CityGrid({ cities, showAll, total }: CityGridProps) {
  const { messages } = usePreferences();
  return (
    <Stack spacing={2}>
      <NearbyRow direction="row" spacing={1} useFlexGap>
        <DirectoryRow direction="row" useFlexGap spacing={1}>
          <PanelTitle Icon={LocationCityRounded} title={messages.cities} />
          <ResultCount>{cities.length}</ResultCount>
        </DirectoryRow>
        {showAll && (
          <Button
            component={Link}
            href={ROUTES.nearby}
            variant="outlined"
            startIcon={<NearMeRounded />}
          >
            {messages.nearbyInfo.link}
          </Button>
        )}
      </NearbyRow>
      <Grid container spacing={{ xs: 1.25, sm: 1.5 }}>
        {cities.map((city) => (
          <CityTile key={city.slug} city={city} count={city.count} />
        ))}
        {showAll && <CityTile count={total} />}
      </Grid>
      {showAll && <CompareLink />}
    </Stack>
  );
}
