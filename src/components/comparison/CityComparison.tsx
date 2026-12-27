"use client";

import { useComparisonSelection } from "@/hooks/useComparisonSelection";
import Link from "next/link";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ActionButtons } from "@/components/directory/CityPageStyles";
import DirectoryError from "@/components/directory/DirectoryError";
import { Panel } from "@/components/layout/LayoutStyles";
import PageBanner from "@/components/layout/PageBanner";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import { useComparisonList } from "@/hooks/useComparisonList";
import { usePreferences } from "@/hooks/usePreferences";
import { getComparisonCities } from "@/services/comparisonApi";
import { searchPlaces } from "@/utils/directory";
import CityPicker from "./CityPicker";
import ComparisonResults from "./ComparisonResults";
import { CityFields } from "./ComparisonStyles";

export default function CityComparison() {
  const { messages, locale } = usePreferences();
  const t = messages.comparison;
  const { state, refresh } = useComparisonList(getComparisonCities);
  const { firstSlug, secondSlug, view, select } = useComparisonSelection();
  const cities =
    state.status === DIRECTORY_STATUS.ready
      ? searchPlaces(state.items, "", locale)
      : [];
  const first = cities.find((city) => city.slug === firstSlug);
  const second = cities.find(
    (city) => city.slug === secondSlug && city.slug !== first?.slug,
  );
  return (
    <Stack spacing={2.5}>
      <PageBanner title={t.title} description={t.intro} />
      <ActionButtons direction="row" useFlexGap>
        <Button
          component={Link}
          href={ROUTES.home}
          startIcon={<HomeOutlined />}
        >
          {messages.backHome}
        </Button>
        {state.status === DIRECTORY_STATUS.ready && (
          <Button startIcon={<RefreshRounded />} onClick={refresh}>
            {messages.refreshDirectory}
          </Button>
        )}
      </ActionButtons>
      {state.status === DIRECTORY_STATUS.loading && (
        <Typography role="status">{t.loading}</Typography>
      )}
      {state.status === DIRECTORY_STATUS.error && (
        <DirectoryError list retry={refresh} />
      )}
      {state.status === DIRECTORY_STATUS.ready && (
        <Panel variant="outlined">
          {cities.length < 2 ? (
            <Typography role="status">{t.fewCities}</Typography>
          ) : (
            <CityFields>
              <CityPicker
                cities={cities}
                value={first?.slug ?? ""}
                exclude={second?.slug ?? ""}
                label={t.first}
                onSelect={(slug) => select(slug, second?.slug)}
              />
              <CompareArrowsRounded color="primary" />
              <CityPicker
                cities={cities}
                value={second?.slug ?? ""}
                exclude={first?.slug ?? ""}
                label={t.second}
                onSelect={(slug) => select(first?.slug, slug)}
              />
            </CityFields>
          )}
        </Panel>
      )}
      {first && second && (
        <ComparisonResults
          key={JSON.stringify([first.slug, second.slug])}
          pair={[first, second]}
          view={view}
          onChange={(next) => select(first.slug, second.slug, next)}
        />
      )}
    </Stack>
  );
}
