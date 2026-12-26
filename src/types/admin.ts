import type { ADMIN_SESSION_STATE } from "@/constants/admin";

export type AdminSession = { admin: { email: string }; expires_at: string };
export type AdminStatus =
  | { state: typeof ADMIN_SESSION_STATE.authenticated; email: string }
  | { state: typeof ADMIN_SESSION_STATE.guest }
  | { state: typeof ADMIN_SESSION_STATE.unavailable };
