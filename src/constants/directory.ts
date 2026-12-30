import { ROUTES } from "./navigation";

export const CHECKPOINTS_VIEW = "checkpoints";
export const allCheckpointsHref = `${ROUTES.home}?view=${CHECKPOINTS_VIEW}`;
export const cityHref = (slug: string) =>
  `${ROUTES.home}?city=${encodeURIComponent(slug)}`;
