import { DARK, LIGHT } from "@/constants/preferences";

export const conditionColors = {
  [LIGHT]: {
    open: "#087749",
    traffic: "#906300",
    heavy_traffic: "#bc4d12",
    closed: "#c03748",
    unknown: "#56697d",
  },
  [DARK]: {
    open: "#6ce7ac",
    traffic: "#ffda69",
    heavy_traffic: "#ffab6e",
    closed: "#ff92a0",
    unknown: "#bbccde",
  },
};
