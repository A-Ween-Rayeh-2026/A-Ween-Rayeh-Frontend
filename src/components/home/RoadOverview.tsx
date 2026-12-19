"use client";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import UpdateRounded from "@mui/icons-material/UpdateRounded";
import { usePreferences } from "@/hooks/usePreferences";
import PanelTitle from "@/components/layout/PanelTitle";
import { Panel } from "@/components/layout/LayoutStyles";
import MapOutlined from "@mui/icons-material/MapOutlined";
import EmptyState from "@/components/layout/EmptyState";
import PageBanner from "@/components/layout/PageBanner";
import StatusGuide from "./StatusGuide";

export default function RoadOverview() {
  const { messages } = usePreferences();

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <PageBanner title={messages.overview} description={messages.reminder} />
      <Grid container spacing={{ xs: 2, md: 3 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Panel variant="outlined" sx={{ height: "100%" }}>
            <Stack sx={{ minHeight: "100%" }}>
              <PanelTitle Icon={UpdateRounded} title={messages.updates} />
              <EmptyState
                Icon={MapOutlined}
                title={messages.noUpdates}
                description={messages.noUpdatesHint}
              />
            </Stack>
          </Panel>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <StatusGuide />
        </Grid>
      </Grid>
    </Stack>
  );
}
