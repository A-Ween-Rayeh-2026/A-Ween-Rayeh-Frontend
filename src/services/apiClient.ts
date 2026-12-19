import axios from "axios";
import { API_TIMEOUT_MS } from "@/constants/api";
import { handleApiError } from "@/utils/handleApiError";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

if (!baseURL) {
  throw new Error(
    "Set NEXT_PUBLIC_API_BASE_URL in .env.local or the deployment environment.",
  );
}

export const apiClient = axios.create({
  baseURL,
  timeout: API_TIMEOUT_MS,
  paramsSerializer: { indexes: null },
});

apiClient.interceptors.response.use(undefined, handleApiError);
