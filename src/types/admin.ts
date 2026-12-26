export type AdminSession = { admin: { email: string }; expires_at: string };
export type AdminStatus =
  | { state: "authenticated"; email: string }
  | { state: "guest" }
  | { state: "unavailable" };
