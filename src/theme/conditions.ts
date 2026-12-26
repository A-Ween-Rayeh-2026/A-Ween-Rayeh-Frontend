import { DARK, LIGHT } from "@/constants/preferences";
import type { Condition } from "@/types/conditions";

export const conditionAccents = {
  open: "#10b965",
  traffic: "#ffc400",
  heavy_traffic: "#ff7200",
  closed: "#f52238",
  unknown: "#8494a7",
} satisfies Record<Condition, string>;

export const conditionColors = {
  [LIGHT]: {
    open: "#006237",
    traffic: "#725000",
    heavy_traffic: "#9c3700",
    closed: "#ad1125",
    unknown: "#46596c",
  },
  [DARK]: {
    open: "#73f0af",
    traffic: "#ffe077",
    heavy_traffic: "#ffb47b",
    closed: "#ff9da8",
    unknown: "#c4d1e2",
  },
};
