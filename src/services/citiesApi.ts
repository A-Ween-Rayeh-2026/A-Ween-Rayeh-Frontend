import { API_PATHS } from "@/constants/api";
import type { PaginatedResponse } from "@/types/api";
import type { City, CityQuery } from "@/types/city";
import { apiClient } from "./apiClient";

export async function getCities(
  { search, limit, offset }: CityQuery = {},
  signal?: AbortSignal,
) {
  const { data } = await apiClient.get<PaginatedResponse<City>>(
    API_PATHS.cities,
    {
      params: { search: search?.trim() || undefined, limit, offset },
      signal,
    },
  );
  return data;
}

export async function getCityBySlug(slug: string, signal?: AbortSignal) {
  const value = slug.trim();
  if (!value || value === "." || value === "..") {
    throw new TypeError("Invalid city slug");
  }

  const path = `${API_PATHS.cities}/${encodeURIComponent(value)}`;
  const { data } = await apiClient.get<City>(path, { signal });
  return data;
}
