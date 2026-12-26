import type { DIRECTORY_STATUS } from "@/constants/directory";
import type { CheckpointCity } from "./checkpoint";
import type { DirectoryData } from "./directoryApi";

export type PlaceName = CheckpointCity;
export type CityEntry = DirectoryData["cities"][number];
export type CheckpointEntry = DirectoryData["checkpoints"][number];

export type DirectoryProps = {
  city?: PlaceName;
  allCheckpoints?: boolean;
};

export type DirectoryState =
  | { status: typeof DIRECTORY_STATUS.loading }
  | { status: typeof DIRECTORY_STATUS.error }
  | { status: typeof DIRECTORY_STATUS.ready; data: DirectoryData };

export type SearchFieldProps = {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export type SearchBannerProps = SearchFieldProps & {
  title: string;
};

export type CityGridProps = {
  cities: CityEntry[];
  showAll: boolean;
  total: number;
};

export type CheckpointListProps = {
  checkpoints: CheckpointEntry[];
  city?: PlaceName;
};

export type PlaceMarkProps = { slug: string };

export type CityTileProps = { city?: PlaceName; count: number };

export type CityErrorProps = { retry: () => void };

export type DirectoryErrorProps = Partial<CityErrorProps> & {
  list?: boolean;
};

export type DirectoryResultsProps = DirectoryData & {
  city?: PlaceName;
  term: string;
  total: number;
  onClear: () => void;
};
