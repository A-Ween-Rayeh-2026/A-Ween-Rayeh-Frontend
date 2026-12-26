import Link from "next/link";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import Button from "@mui/material/Button";
import {
  DirectoryRow,
  ResultCount,
} from "@/components/directory/DirectoryStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { ROUTES } from "@/constants/navigation";
import { usePreferences } from "@/hooks/usePreferences";

type Props = { count: number; refresh?: () => void };

export default function PinnedHeading({ count, refresh }: Props) {
  const { messages } = usePreferences();

  return (
    <DirectoryRow
      direction="row"
      spacing={1}
      useFlexGap
      sx={{ justifyContent: "space-between", flexWrap: "wrap" }}
    >
      <DirectoryRow direction="row" spacing={1} useFlexGap>
        <PanelTitle
          Icon={BookmarkRounded}
          title={refresh ? messages.checkpoints : messages.pinnedTitle}
        />
        <ResultCount>{count}</ResultCount>
      </DirectoryRow>
      {refresh ? (
        <Button onClick={refresh} startIcon={<RefreshRounded />}>
          {messages.refreshDirectory}
        </Button>
      ) : (
        <Button component={Link} href={ROUTES.pinned}>
          {messages.viewPins}
        </Button>
      )}
    </DirectoryRow>
  );
}
