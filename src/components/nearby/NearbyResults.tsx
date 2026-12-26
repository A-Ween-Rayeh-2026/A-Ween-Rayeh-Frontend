import MyLocationRounded from "@mui/icons-material/MyLocationRounded";
import NearMeRounded from "@mui/icons-material/NearMeRounded";
import WrongLocationOutlined from "@mui/icons-material/WrongLocationOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import CheckpointList from "@/components/directory/CheckpointList";
import {
  DirectoryRow,
  ResultCount,
} from "@/components/directory/DirectoryStyles";
import EmptyState from "@/components/layout/EmptyState";
import { Panel } from "@/components/layout/LayoutStyles";
import PanelTitle from "@/components/layout/PanelTitle";
import { NEARBY_STATE } from "@/constants/nearby";
import { usePreferences } from "@/hooks/usePreferences";
import type { NearbyState } from "@/types/nearby";
import { NearbyRow } from "./NearbyStyles";

type Props = {
  result: Extract<NearbyState, { phase: typeof NEARBY_STATE.ready }>;
  search: () => void;
};

export default function NearbyResults({ result, search }: Props) {
  const { messages } = usePreferences();
  const { checkpoints, approximate } = result;
  const t = messages.nearbyInfo;
  return (
    <Stack spacing={1.75}>
      <NearbyRow direction="row" spacing={1} useFlexGap>
        <DirectoryRow direction="row" spacing={1} useFlexGap role="status">
          <PanelTitle Icon={NearMeRounded} title={t.closest} />
          <ResultCount>{checkpoints.length}</ResultCount>
        </DirectoryRow>
        <Button
          variant="outlined"
          startIcon={<MyLocationRounded />}
          onClick={search}
        >
          {t.refresh}
        </Button>
      </NearbyRow>
      {approximate && <Alert severity="warning">{t.approximate}</Alert>}
      {checkpoints.length ? (
        <>
          <CheckpointList checkpoints={checkpoints} />
          <Typography variant="body2" color="text.secondary">
            {t.distanceNote}
          </Typography>
        </>
      ) : (
        <Panel variant="outlined">
          <EmptyState
            Icon={WrongLocationOutlined}
            title={t.empty}
            description={t.emptyHint}
          />
        </Panel>
      )}
    </Stack>
  );
}
