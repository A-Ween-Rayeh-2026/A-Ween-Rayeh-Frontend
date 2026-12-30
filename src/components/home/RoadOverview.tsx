"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import DirectoryView from "@/components/directory/DirectoryView";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import NextLink from "next/link";
import CampaignOutlined from "@mui/icons-material/CampaignOutlined";
import { reportsHref } from "@/constants/navigation";
import { REPORTS_ENABLED } from "@/constants/reports";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import {
  DIRECTORY_STATUS,
  OPENSTREETMAP_COPYRIGHT_URL,
} from "@/constants/directory";
import { usePreferences } from "@/hooks/usePreferences";
import { useDirectorySearch } from "@/hooks/useDirectorySearch";
import { placeName } from "@/utils/directory";
import type { DirectoryProps } from "@/types/directory";
import DirectoryError from "@/components/directory/DirectoryError";
import HomePins from "@/components/pinned/HomePins";
import LoadingCity from "@/components/directory/LoadingCity";
import DirectoryActions from "@/components/directory/DirectoryActions";
import DirectoryResults from "@/components/directory/DirectoryResults";
import SearchBanner from "@/components/directory/SearchBanner";
import { DirectoryNote } from "@/components/directory/DirectoryStyles";
import StatusGuide from "./StatusGuide";

const CheckpointMap = dynamic(
  () => import("@/components/directory/CheckpointMap"),
  { ssr: false, loading: LoadingCity },
);

export default function RoadOverview({ city, allCheckpoints }: DirectoryProps) {
  const [map, setMap] = useState(false);
  const { messages, locale } = usePreferences();
  const {
    query,
    setQuery,
    term,
    listOnly,
    markers,
    matchedCities,
    matchedCheckpoints,
    status,
    refresh,
    total,
    checkpoints,
  } = useDirectorySearch({ city, allCheckpoints });
  const title = city
    ? placeName(city, locale)
    : listOnly
      ? messages.allCheckpoints
      : messages.overview;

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
            {!listOnly && !term && status === DIRECTORY_STATUS.ready && (
              <HomePins items={checkpoints} />
            )}
            {listOnly && <DirectoryActions city={city} />}
            <DirectoryView map={map} onChange={setMap} />
            {status === DIRECTORY_STATUS.loading && <LoadingCity />}
            {status === DIRECTORY_STATUS.error && (
              <DirectoryError list retry={refresh} />
            )}
            {status === DIRECTORY_STATUS.ready && map && markers.length > 0 && (
              <CheckpointMap items={markers} />
            )}
            {status === DIRECTORY_STATUS.ready && (!map || !markers.length) && (
              <DirectoryResults
                city={city}
                cities={matchedCities}
                checkpoints={matchedCheckpoints}
                total={total}
                term={term}
                onClear={() => setQuery("")}
              />
            )}
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={2}>
            {REPORTS_ENABLED && (
              <Button
                component={NextLink}
                prefetch={false}
                href={reportsHref()}
                variant="outlined"
                startIcon={<CampaignOutlined />}
              >
                {messages.reports}
              </Button>
            )}
            <StatusGuide />
            <DirectoryNote direction="row" spacing={1} useFlexGap>
              <InfoOutlined fontSize="small" />
              <Typography variant="body2">{messages.directoryNote}</Typography>
            </DirectoryNote>
            <Link
              href={OPENSTREETMAP_COPYRIGHT_URL}
              variant="caption"
              color="text.secondary"
            >
              {messages.mapAttribution}
            </Link>
            {status === DIRECTORY_STATUS.ready && (
              <Button startIcon={<RefreshRounded />} onClick={refresh}>
                {messages.refreshDirectory}
              </Button>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
