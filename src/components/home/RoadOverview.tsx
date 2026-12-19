"use client";

import Link from "next/link";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import { usePreferences } from "@/hooks/usePreferences";
import { useDirectorySearch } from "@/hooks/useDirectorySearch";
import { ROUTES } from "@/constants/navigation";
import { placeName } from "@/utils/directory";
import type { DirectoryProps } from "@/types/directory";
import { Panel } from "@/components/layout/LayoutStyles";
import MapOutlined from "@mui/icons-material/MapOutlined";
import EmptyState from "@/components/layout/EmptyState";
import CityGrid from "@/components/directory/CityGrid";
import SearchBanner from "@/components/directory/SearchBanner";
import CheckpointResults from "@/components/directory/CheckpointResults";
import {
  DirectoryNote,
  SearchAnnouncement,
} from "@/components/directory/Directory.styles";
import StatusGuide from "./StatusGuide";

export default function RoadOverview({ city, allCheckpoints }: DirectoryProps) {
  const { messages, locale } = usePreferences();
  const { query, setQuery, term, matchedCities, matchedCheckpoints } =
    useDirectorySearch({ city, allCheckpoints });
  const listOnly = Boolean(city || allCheckpoints);
  const title = city
    ? placeName(city, locale)
    : listOnly
      ? messages.allCheckpoints
      : messages.overview;
  const hasResults = matchedCities.length + matchedCheckpoints.length > 0;

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <SearchBanner
        title={title}
        value={query}
        onChange={setQuery}
        placeholder={
          listOnly ? messages.searchCheckpoint : messages.searchDirectory
        }
      />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2.5} useFlexGap>
            {listOnly && (
              <Stack direction="row">
                <Button
                  component={Link}
                  href={ROUTES.home}
                  startIcon={<HomeOutlined />}
                >
                  {messages.backHome}
                </Button>
              </Stack>
            )}
            <SearchAnnouncement role="status">
              {messages.searchCount(
                matchedCities.length,
                matchedCheckpoints.length,
              )}
            </SearchAnnouncement>
            {!!matchedCities.length && (
              <CityGrid cities={matchedCities} showAll={!term} />
            )}
            {!!matchedCheckpoints.length && (
              <CheckpointResults checkpoints={matchedCheckpoints} city={city} />
            )}
            {!hasResults && (
              <Panel variant="outlined">
                <EmptyState
                  Icon={MapOutlined}
                  title={messages.noMatches}
                  description={
                    term ? messages.noMatchesHint : messages.noLocations
                  }
                >
                  {query && (
                    <Button variant="outlined" onClick={() => setQuery("")}>
                      {messages.clearSearch}
                    </Button>
                  )}
                </EmptyState>
              </Panel>
            )}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={2}>
            <StatusGuide />
            <DirectoryNote direction="row" spacing={1} useFlexGap>
              <InfoOutlined fontSize="small" />
              <Typography variant="body2">{messages.directoryNote}</Typography>
            </DirectoryNote>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
