import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import Tooltip from "@mui/material/Tooltip";
import { usePreferences } from "@/hooks/usePreferences";
import { PinIconButton } from "./PinButtonStyles";

type Props = {
  name: string;
  pinned: boolean;
  ready: boolean;
  onToggle: () => void;
};

export default function PinButton({ name, pinned, ready, onToggle }: Props) {
  const { messages } = usePreferences();
  const label = pinned ? messages.unpinCheckpoint : messages.pinCheckpoint;

  return (
    <Tooltip title={label}>
      <PinIconButton
        aria-label={`${label} · ${name}`}
        aria-pressed={pinned}
        aria-disabled={!ready}
        onClick={ready ? onToggle : undefined}
        color="primary"
      >
        {pinned ? <BookmarkRounded /> : <BookmarkBorderRounded />}
      </PinIconButton>
    </Tooltip>
  );
}
