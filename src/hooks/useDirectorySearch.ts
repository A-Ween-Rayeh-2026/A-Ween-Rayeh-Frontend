import { mapLocations } from "@/utils/mapLocations";
import { useMemo, useState } from "react";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { normalizeSearch, searchPlaces } from "@/utils/directory";
import type { DirectoryProps } from "@/types/directory";
import { useDirectory } from "./useDirectory";
import { usePreferences } from "./usePreferences";

export function useDirectorySearch({ city, allCheckpoints }: DirectoryProps) {
  const { locale } = usePreferences();
  const [query, setQuery] = useState("");
  const { state, refresh } = useDirectory({
    citySlug: city?.slug,
    allCheckpoints,
  });
  const data = state.status === DIRECTORY_STATUS.ready ? state.data : undefined;
  const term = normalizeSearch(query);
  const listOnly = Boolean(city || allCheckpoints);
  const matchedCities = data ? searchPlaces(data.cities, term, locale) : [];
  const matchedCheckpoints =
    data && (listOnly || term || !data.cities.length)
      ? searchPlaces(data.checkpoints, term, locale)
      : [];

  const markers = useMemo(
    () => mapLocations(data?.checkpoints ?? [], term),
    [data, term],
  );

  return {
    markers,
    query,
    setQuery,
    term,
    listOnly,
    matchedCities,
    matchedCheckpoints,
    status: state.status,
    refresh,
    total: data?.checkpoints.length ?? 0,
    checkpoints: data?.checkpoints ?? [],
  };
}
