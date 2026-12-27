import { useCallback } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CheckpointResults from "@/components/directory/CheckpointResults";
import DirectoryError from "@/components/directory/DirectoryError";
import { Panel } from "@/components/layout/LayoutStyles";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { useComparisonList } from "@/hooks/useComparisonList";
import { usePreferences } from "@/hooks/usePreferences";
import {
  getComparisonCheckpoints,
  getComparisonRoads,
} from "@/services/comparisonApi";
import type { CityPair, ComparisonView } from "@/types/comparison";
import { comparisonCity, inCity } from "@/utils/comparison";
import { searchPlaces } from "@/utils/directory";
import ComparisonTabs from "./ComparisonTabs";
import { ResultsGrid, ResultsAside } from "./ComparisonStyles";
import DirectionSummary from "./DirectionSummary";
import RoadConditions from "./RoadConditions";

type Props = {
  pair: CityPair;
  view: ComparisonView;
  onChange: (next: ComparisonView) => void;
};
export default function ComparisonResults({ pair, view, onChange }: Props) {
  const { locale, messages } = usePreferences();
  const t = messages.comparison;
  const [first, second] = pair.map((city) => city.slug);
  const checkpoints = useComparisonList(
    useCallback(
      (signal: AbortSignal) => getComparisonCheckpoints(first, second, signal),
      [first, second],
    ),
  );
  const roads = useComparisonList(
    useCallback(
      (signal: AbortSignal) => getComparisonRoads(first, second, signal),
      [first, second],
    ),
  );
  const city = comparisonCity(pair, view);
  const all =
    checkpoints.state.status === DIRECTORY_STATUS.ready
      ? checkpoints.state.items
      : [];
  const visible = searchPlaces(
    city ? all.filter((item) => inCity(item, city.slug)) : all,
    "",
    locale,
  );
  const roadList =
    roads.state.status === DIRECTORY_STATUS.ready ? roads.state.items : [];
  const visibleRoads = searchPlaces(
    city ? roadList.filter((item) => inCity(item, city.slug)) : roadList,
    "",
    locale,
  );
  return (
    <Stack spacing={2.5}>
      <ComparisonTabs value={view} pair={pair} onChange={onChange} />
      <ResultsGrid>
        <Stack spacing={2}>
          {checkpoints.state.status === DIRECTORY_STATUS.loading && (
            <Typography role="status">{messages.loadingCity}</Typography>
          )}
          {checkpoints.state.status === DIRECTORY_STATUS.error && (
            <DirectoryError list retry={checkpoints.refresh} />
          )}
          {checkpoints.state.status === DIRECTORY_STATUS.ready &&
            (visible.length ? (
              <CheckpointResults checkpoints={visible} city={city} />
            ) : (
              <Panel variant="outlined">
                <Typography role="status">{t.noCheckpoints}</Typography>
              </Panel>
            ))}
        </Stack>
        <ResultsAside spacing={2}>
          {!city && !!all.length && (
            <DirectionSummary pair={pair} checkpoints={all} />
          )}
          {roads.state.status === DIRECTORY_STATUS.loading && (
            <Typography role="status">{t.loadingRoads}</Typography>
          )}
          {roads.state.status === DIRECTORY_STATUS.error && (
            <Alert
              severity="warning"
              action={<Button onClick={roads.refresh}>{messages.retry}</Button>}
            >
              {t.roadsError}
            </Alert>
          )}
          {roads.state.status === DIRECTORY_STATUS.ready && (
            <RoadConditions roads={visibleRoads} />
          )}
        </ResultsAside>
      </ResultsGrid>
    </Stack>
  );
}
