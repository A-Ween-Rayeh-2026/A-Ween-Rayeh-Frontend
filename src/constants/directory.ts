import { ROUTES } from "./navigation";

export const CHECKPOINTS_VIEW = "checkpoints";
export const allCheckpointsHref = `${ROUTES.home}?view=${CHECKPOINTS_VIEW}`;
export const cityHref = (slug: string) => `/cities/${encodeURIComponent(slug)}`;

export const COPY_NOTICE_MS = 2500;

export const CITY_SKELETON_HEIGHTS = {
  banner: 152,
  checkpoints: 104,
  guide: 104,
} as const;

export const OPENSTREETMAP_COPYRIGHT_URL =
  "https://www.openstreetmap.org/copyright";

export const DIRECTORY_STATUS = {
  loading: "loading",
  ready: "ready",
  error: "error",
} as const;
