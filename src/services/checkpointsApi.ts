import { API_PATHS } from "@/constants/api";
import type { PaginatedResponse } from "@/types/api";
import type { Checkpoint, CheckpointQuery } from "@/types/checkpoint";
import { checkpointParams, checkpointSlug } from "@/utils/checkpointQuery";
import { apiClient } from "./apiClient";

export async function getCheckpoints(
  query: CheckpointQuery = {},
  signal?: AbortSignal,
) {
  const { data } = await apiClient.get<PaginatedResponse<Checkpoint>>(
    API_PATHS.checkpoints,
    { params: checkpointParams(query), signal },
  );

  return data;
}

export async function getCheckpointBySlug(slug: string, signal?: AbortSignal) {
  const path = `${API_PATHS.checkpoints}/${encodeURIComponent(checkpointSlug(slug))}`;
  const { data } = await apiClient.get<Checkpoint>(path, { signal });
  return data;
}
