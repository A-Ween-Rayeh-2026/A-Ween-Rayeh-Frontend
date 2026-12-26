import { API_PATHS } from "@/constants/api";
import type { HealthResponse } from "@/types/api";
import { apiClient } from "./apiClient";

export async function getHealth() {
  const { data } = await apiClient.get<HealthResponse>(API_PATHS.health);
  return data;
}
