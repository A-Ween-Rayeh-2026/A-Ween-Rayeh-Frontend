"use client";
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

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <PageBanner
        title={messages.pinnedTitle}
        description={messages.pinnedIntro}
      />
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
    </Stack>
  );
}
