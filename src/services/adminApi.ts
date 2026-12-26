import { isAxiosError } from "axios";
import { SESSIONS, CURRENT_SESSION } from "@/constants/admin";
import { apiClient } from "./apiClient";

export async function signIn(email: string, password: string) {
  await apiClient.post(SESSIONS, { email: email.trim(), password });
}
export async function signOut() {
  await apiClient.delete(CURRENT_SESSION);
}

export function loginError(error: unknown) {
  if (!isAxiosError(error)) return "unavailable";
  const response = error.response;
  switch (response?.status) {
    case 401:
      return "incorrect";
    case 403:
      return response.data?.error?.code === "account_disabled"
        ? "disabled"
        : "forbidden";
    case 422:
      return "invalid";
    case 429:
      return "limited";
    default:
      return "unavailable";
  }
}
