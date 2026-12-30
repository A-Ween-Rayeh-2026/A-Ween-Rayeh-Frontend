import axios from "axios";
import { API_TIMEOUT_MS } from "@/constants/api";
import { API_PREFIX, getBackendApiUrl } from "@/utils/apiBaseUrl";
import { handleApiError } from "@/utils/handleApiError";

export const apiClient = axios.create({
  baseURL: typeof window === "undefined" ? getBackendApiUrl() : API_PREFIX,
  timeout: API_TIMEOUT_MS,
  paramsSerializer: { indexes: null },
});

apiClient.interceptors.response.use(undefined, handleApiError);
