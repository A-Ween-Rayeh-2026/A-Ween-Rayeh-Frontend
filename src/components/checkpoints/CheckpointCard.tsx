import Button from "@mui/material/Button";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DirectoryRow } from "@/components/directory/DirectoryStyles";
import { CHECKPOINT_DIRECTIONS } from "@/constants/checkpointStatus";
import CheckpointPin from "@/components/pinned/CheckpointPin";
import { cityHref } from "@/constants/directory";
import { usePreferences } from "@/hooks/usePreferences";
import type { CheckpointCardProps } from "@/types/checkpointCard";
import { placeName } from "@/utils/directory";
import NextLink from "next/link";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import { reportsHref } from "@/constants/navigation";
import { REPORTS_ENABLED } from "@/constants/reports";
import CheckpointDistance from "@/components/nearby/CheckpointDistance";
import { Card, CityLink, CityLinks } from "./CheckpointCardStyles";
import CheckpointDirection from "./CheckpointDirection";

export default function CheckpointCard({
  slug,
  name,
  distanceMeters,
  reportSlug,
  cities,
  selectedCity,
  onDetails,
  ...statuses
}: CheckpointCardProps) {
  const { locale, messages } = usePreferences();

  return (
    <Card variant="outlined">
      <Grid
        container
        component="article"
        aria-label={name}
        spacing={{ xs: 1.5, sm: 2 }}
      >
        <Grid size={{ xs: 12, sm: 4 }}>
          <Stack component="header" spacing={0.75}>
            <DirectoryRow direction="row" spacing={0.75} useFlexGap>
              {slug ? (
                <CheckpointPin slug={slug} name={name} />
              ) : (
                <PlaceOutlined color="primary" fontSize="small" />
              )}
              <Typography
                variant="h6"
                component="h3"
                sx={{ overflowWrap: "anywhere" }}
              >
                {name}
              </Typography>
            </DirectoryRow>
            {distanceMeters != null && (
              <CheckpointDistance meters={distanceMeters} />
            )}
            {REPORTS_ENABLED && reportSlug && (
              <Button
                component={NextLink}
                prefetch={false}
                href={reportsHref(reportSlug)}
                size="small"
                startIcon={<CampaignOutlined />}
              >
                {messages.reports}
              </Button>
            )}
            {!!cities?.length && (
              <CityLinks direction="row" useFlexGap>
                {cities.map((city) =>
                  city.slug === selectedCity ? (
                    <Typography
                      key={city.slug}
                      color="text.secondary"
                      component="span"
                      variant="body2"
                    >
                      {placeName(city, locale)}
                    </Typography>
                  ) : (
                    <CityLink
                      prefetch={false}
                      key={city.slug}
                      href={cityHref(city.slug)}
                    >
                      {placeName(city, locale)}
                    </CityLink>
                  ),
                )}
              </CityLinks>
            )}
            {onDetails && (
              <Button
                size="small"
                sx={{ alignSelf: "flex-start" }}
                onClick={onDetails}
                aria-label={messages.details + " " + name}
              >
                {messages.details}
              </Button>
            )}
          </Stack>
        </Grid>
        {CHECKPOINT_DIRECTIONS.map((direction) => (
          <Grid key={direction.key} size={{ xs: 6, sm: 4 }}>
            <CheckpointDirection
              direction={direction}
              status={statuses[direction.key]}
            />
          </Grid>
        ))}
      </Grid>
    </Card>
  );
}
