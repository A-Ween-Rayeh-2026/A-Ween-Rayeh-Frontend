"use client";
import Alert from "@mui/material/Alert";
import LoadingCity from "@/components/directory/LoadingCity";
import { usePinnedCheckpoints } from "@/hooks/usePinnedCheckpoints";
import PinnedList from "./PinnedList";
import Link from "next/link";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { allCheckpointsHref } from "@/constants/directory";
import { usePreferences } from "@/hooks/usePreferences";
import { Panel } from "@/components/layout/LayoutStyles";
import PageBanner from "@/components/layout/PageBanner";
import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import EmptyState from "@/components/layout/EmptyState";

export default function PinnedCheckpoints() {
  const { messages } = usePreferences();
  const { ready, blocked, pins } = usePinnedCheckpoints();

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <PageBanner
        title={messages.pinnedTitle}
        description={messages.pinnedIntro}
      />
      {!ready ? (
        <LoadingCity />
      ) : blocked ? (
        <Alert severity="warning">{messages.pinReadError}</Alert>
      ) : pins.length ? (
        <PinnedList />
      ) : (
        <Panel variant="outlined">
          <EmptyState
            Icon={BookmarkBorderRounded}
            title={messages.noPins}
            description={messages.noPinsHint}
          >
            <Button
              component={Link}
              href={allCheckpointsHref}
              variant="contained"
              disableElevation
            >
              {messages.browseCheckpoints}
            </Button>
          </EmptyState>
        </Panel>
      )}
    </Stack>
  );
}
