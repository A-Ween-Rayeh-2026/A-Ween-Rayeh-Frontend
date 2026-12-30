"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import RateReviewOutlined from "@mui/icons-material/RateReviewOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Panel } from "@/components/layout/LayoutStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import { DEMO_CHECKPOINT } from "@/constants/reports";
import { samplePlaces } from "@/data/reportExamples";
import { useCommunityReports } from "@/hooks/useCommunityReports";
import { useDirectory } from "@/hooks/useDirectory";
import { usePreferences } from "@/hooks/usePreferences";
import { placeName } from "@/utils/directory";
import ReportLocation from "./ReportLocation";
import ReportForm from "./ReportForm";
import ReportFeed from "./ReportFeed";
import { ReportRow, ReportSection } from "./ReportsStyles";

export default function CommunityReports({
  checkpoint,
}: {
  checkpoint?: string;
}) {
  const { messages, locale } = usePreferences();
  const t = messages.report;
  const { state, refresh } = useDirectory({ allCheckpoints: true });
  const loading = state.status === DIRECTORY_STATUS.loading;
  const places =
    state.status === DIRECTORY_STATUS.ready
      ? [...samplePlaces, ...state.data.checkpoints]
      : samplePlaces;
  const [slug, setSlug] = useState(checkpoint ?? DEMO_CHECKPOINT);
  const place = places.find((item) => item.slug === slug) ?? null;
  const form = useCommunityReports(place);
  const feed = useRef<HTMLDivElement>(null);
  const editor = useRef<HTMLDivElement>(null);

  function focusSection(section: HTMLDivElement | null) {
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ block: "start" });
  }
  useEffect(() => {
    if (form.added) focusSection(feed.current);
  }, [form.added]);
  return (
    <Stack spacing={2}>
      <ReportRow>
        <Button
          component={Link}
          href={ROUTES.home}
          startIcon={<HomeOutlined />}
        >
          {messages.backHome}
        </Button>
        {place && (
          <Button onClick={() => focusSection(feed.current)}>
            {t.view} ({form.items.length})
          </Button>
        )}
      </ReportRow>
      <Typography variant="h3" component="h1">
        {messages.reports}
      </Typography>
      <Alert severity="info" role="note">
        {t.notice}
      </Alert>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7 }}>
          <ReportSection ref={editor} tabIndex={-1}>
            <Panel variant="outlined">
              <Stack spacing={2.25}>
                <PanelTitle title={t.newReport} Icon={RateReviewOutlined} />
                <ReportLocation
                  places={places}
                  value={place}
                  loading={loading}
                  failed={state.status === DIRECTORY_STATUS.error}
                  retry={refresh}
                  disabled={form.busy}
                  change={(next) => {
                    form.reset();
                    setSlug(next?.slug ?? "");
                  }}
                />
                {slug && !place && (
                  <Typography role="status">
                    {loading ? t.loading : t.missing}
                  </Typography>
                )}
                {place && <ReportForm place={place} form={form} />}
              </Stack>
            </Panel>
          </ReportSection>
        </Grid>
        {place && (
          <Grid size={{ xs: 12, md: 5 }}>
            <ReportSection ref={feed} tabIndex={-1}>
              <ReportFeed
                name={placeName(place, locale)}
                items={form.items}
                disabled={form.busy}
                added={form.added}
                correct={(item) => {
                  form.reset(item);
                  focusSection(editor.current);
                }}
              />
            </ReportSection>
          </Grid>
        )}
      </Grid>
    </Stack>
  );
}
