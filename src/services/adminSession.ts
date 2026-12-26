import { isAxiosError } from "axios";
import { CURRENT_SESSION, SESSION_COOKIE } from "@/constants/admin";
import type { AdminSession, AdminStatus } from "@/types/admin";
import { apiClient } from "./apiClient";

export async function verifyAdminSession(token?: string): Promise<AdminStatus> {
  if (!token) return { state: "guest" };
  try {
    const { data } = await apiClient.get<AdminSession>(CURRENT_SESSION, {
      headers: { Cookie: SESSION_COOKIE + "=" + encodeURIComponent(token) },
      maxRedirects: 0,
    });
    const email = data?.admin?.email;
    if (
      typeof email !== "string" ||
      !email.trim() ||
      !Number.isFinite(Date.parse(data.expires_at))
    )
      return { state: "unavailable" };
    if (Date.parse(data.expires_at) <= Date.now()) return { state: "guest" };
    return { state: "authenticated", email };
  } catch (error) {
    if (isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0))
      return { state: "guest" };
    return { state: "unavailable" };
  }
}
