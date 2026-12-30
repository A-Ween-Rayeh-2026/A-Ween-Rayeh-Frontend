export const ADMIN_HOME = "/admin";
export const ADMIN_LOGIN = "/admin/login";
export const SESSION_COOKIE = "session";
export const ADMIN_ROLE = "admin";
export const SESSIONS = "/sessions";
export const CURRENT_SESSION = SESSIONS + "/current";

export const ADMIN_SESSION_STATE = {
  authenticated: "authenticated",
  guest: "guest",
  unavailable: "unavailable",
} as const;

export const ADMIN_ACTION = "access";
export const ADMIN_SUBJECT = "AdminPanel";
