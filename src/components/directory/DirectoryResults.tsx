import MapOutlined from "@mui/icons-material/MapOutlined";
import Button from "@mui/material/Button";
import EmptyState from "@/components/layout/EmptyState";
import { Panel } from "@/components/layout/LayoutStyles";
import { usePreferences } from "@/hooks/usePreferences";
import type { DirectoryResultsProps } from "@/types/directory";
import CheckpointResults from "./CheckpointResults";
import CityGrid from "./CityGrid";
import { SearchAnnouncement } from "./DirectoryStyles";

export default function DirectoryResults({
  city,
  cities,
  checkpoints,
  term,
  total,
  onClear,
}: DirectoryResultsProps) {
  const { messages } = usePreferences();
  const empty = !cities.length && !checkpoints.length;
  const emptyHint = city ? messages.noLocations : messages.emptyHint;

  return (
    <>
      <SearchAnnouncement role="status">
        {messages.searchCount(cities.length, checkpoints.length)}
      </SearchAnnouncement>
      {!!cities.length && (
        <CityGrid cities={cities} showAll={!term} total={total} />
      )}
      {!!checkpoints.length && (
        <CheckpointResults checkpoints={checkpoints} city={city} />
      )}
      {empty && (
        <Panel variant="outlined">
          <EmptyState
            Icon={MapOutlined}
            title={term ? messages.noMatches : messages.emptyDirectory}
            description={term ? messages.noMatchesHint : emptyHint}
          >
            {term && (
              <Button variant="outlined" onClick={onClear}>
                {messages.clearSearch}
              </Button>
            )}
          </EmptyState>
        </Panel>
      )}
    </>
  );
}
