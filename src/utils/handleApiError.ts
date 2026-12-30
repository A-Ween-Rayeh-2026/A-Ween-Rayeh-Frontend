import { AxiosError, isAxiosError, isCancel } from "axios";
import { HTTP_ERROR_MESSAGES } from "@/constants/apiErrors";

export function handleApiError(error: unknown): never {
  if (!isAxiosError(error) || isCancel(error)) throw error;

  if (error.response) {
    const { status } = error.response;
    error.message =
      HTTP_ERROR_MESSAGES[status] ?? `HTTP request failed (${status})`;
  } else if (
    error.code === AxiosError.ECONNABORTED ||
    error.code === AxiosError.ETIMEDOUT
  ) {
    error.message = "Request timed out";
  } else if (error.code === AxiosError.ERR_NETWORK || error.request) {
    error.message = "Network request failed";
  }

  throw error;
}
