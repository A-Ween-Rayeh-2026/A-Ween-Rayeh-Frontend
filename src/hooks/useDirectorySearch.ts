import { useState } from "react";
import { checkpoints, cities } from "@/data/directory";
import { normalizeSearch, searchPlaces } from "@/utils/directory";
import type { DirectoryProps } from "@/types/directory";
import { usePreferences } from "./usePreferences";

export function useDirectorySearch({ city, allCheckpoints }: DirectoryProps) {
  const { locale } = usePreferences();
  const [query, setQuery] = useState("");
  const term = normalizeSearch(query);
  const listOnly = Boolean(city || allCheckpoints);
  const locations = city
    ? checkpoints.filter((item) => item.cities.includes(city.slug))
    : checkpoints;

  const matchedCities = listOnly ? [] : searchPlaces(cities, term, locale);
  const matchedCheckpoints =
    listOnly || term ? searchPlaces(locations, term, locale) : [];

  return { query, setQuery, term, listOnly, matchedCities, matchedCheckpoints };
}
