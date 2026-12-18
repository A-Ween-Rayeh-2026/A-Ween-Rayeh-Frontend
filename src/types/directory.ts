import type { DirectionStatus } from "./conditions";

export type PlaceName = {
  slug: string;
  name_ar: string;
  name_en: string;
};

export type CityEntry = PlaceName & { count: number };
export type CheckpointEntry = PlaceName & {
  cities: string[];
  entering?: DirectionStatus;
  leaving?: DirectionStatus;
};

export type DirectoryProps = {
  city?: CityEntry;
  allCheckpoints?: boolean;
};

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
};

export type CheckpointListProps = {
  checkpoints: CheckpointEntry[];
  city?: CityEntry;
};

export type PlaceMarkProps = { slug: string };

export type CityTileProps = { city?: CityEntry };

export type CityErrorProps = { retry: () => void };
