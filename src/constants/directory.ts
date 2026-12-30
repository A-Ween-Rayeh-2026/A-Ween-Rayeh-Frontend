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
