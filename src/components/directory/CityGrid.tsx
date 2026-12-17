import AppsRounded from "@mui/icons-material/AppsRounded";
import LocationCityRounded from "@mui/icons-material/LocationCityRounded";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import PanelTitle from "@/components/layout/PanelTitle";
import { allCheckpointsHref, cityHref } from "@/constants/directory";
import { checkpoints } from "@/data/directory";
import { usePreferences } from "@/hooks/usePreferences";
import { placeName } from "@/utils/directory";
import type { CityGridProps, CityTileProps } from "@/types/directory";
import { DirectoryRow, ResultCount, Tile } from "./Directory.styles";
import CityMark from "./CityMark";

function CityTile({ city }: CityTileProps) {
  const { messages, locale } = usePreferences();

  return (
    <Grid size={{ xs: 6, sm: 4 }}>
      <Tile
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
            {messages.checkpointCount(city?.count ?? checkpoints.length)}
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

export default function CityGrid({ cities, showAll }: CityGridProps) {
  const { messages } = usePreferences();
  return (
    <Stack spacing={2}>
      <DirectoryRow direction="row" useFlexGap spacing={1}>
        <PanelTitle Icon={LocationCityRounded} title={messages.cities} />
        <ResultCount>{cities.length}</ResultCount>
      </DirectoryRow>
      <Grid container spacing={{ xs: 1.25, sm: 1.5 }}>
        {cities.map((city) => (
          <CityTile key={city.slug} city={city} />
        ))}
        {showAll && <CityTile />}
      </Grid>
    </Stack>
  );
}
