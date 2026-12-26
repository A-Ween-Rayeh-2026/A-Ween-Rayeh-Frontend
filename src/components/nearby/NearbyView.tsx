import MyLocationRounded from "@mui/icons-material/MyLocationRounded";
import LocationOffOutlined from "@mui/icons-material/LocationOffOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import ListRounded from "@mui/icons-material/ListRounded";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import EmptyState from "@/components/layout/EmptyState";
import { Panel } from "@/components/layout/LayoutStyles";
import PageBanner from "@/components/layout/PageBanner";
import { allCheckpointsHref } from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import { NEARBY_STATE, NEARBY_RADIUS_METERS } from "@/constants/nearby";
import { usePreferences } from "@/hooks/usePreferences";
import type { NearbyViewProps } from "@/types/nearby";
import { formatDistance } from "@/utils/formatDistance";
import NearbyResults from "./NearbyResults";
import { NearbyRow } from "./NearbyStyles";

export default function NearbyView({ state, search, cancel }: NearbyViewProps) {
  const { messages, locale } = usePreferences();
  const t = messages.nearbyInfo;
  const { phase } = state;
  const idle = phase === NEARBY_STATE.idle;
  const pending =
    phase === NEARBY_STATE.locating || phase === NEARBY_STATE.loading;
  const radius = formatDistance(
    NEARBY_RADIUS_METERS,
    locale,
    messages.distanceUnits,
  );
  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <PageBanner
        title={messages.nearby}
        description={messages.nearbyIntro(radius)}
      />
      <NearbyRow direction="row" spacing={1} useFlexGap>
        <Button
          component={Link}
          href={ROUTES.home}
          startIcon={<HomeOutlined />}
        >
          {messages.backHome}
        </Button>
        <Button
          component={Link}
          href={allCheckpointsHref}
          startIcon={<ListRounded />}
        >
          {messages.allCheckpoints}
        </Button>
      </NearbyRow>
      {phase === NEARBY_STATE.ready ? (
        <NearbyResults result={state} search={search} />
      ) : (
        <Panel variant="outlined" aria-live="polite">
          <EmptyState
            Icon={idle || pending ? MyLocationRounded : LocationOffOutlined}
            title={idle ? t.title : pending ? t[phase] : t.error}
            description={pending ? t.wait : t[phase]}
          >
            {pending ? (
              <Button
                startIcon={<CircularProgress size={18} color="inherit" />}
                onClick={cancel}
              >
                {t.cancel}
              </Button>
            ) : (
              <Button
                variant="contained"
                disableElevation
                startIcon={<MyLocationRounded />}
                onClick={search}
              >
                {idle ? t.locate : messages.retry}
              </Button>
            )}
          </EmptyState>
        </Panel>
      )}
    </Stack>
  );
}
