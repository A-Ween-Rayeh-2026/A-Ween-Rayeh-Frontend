import type { Condition } from "./conditions";
import type { Locale } from "./preferences";

type LocalText = Record<Locale, string>;
export type CheckpointInsights = {
  waitMinutes?: number;
  hours?: { opens: string; closes: string };
  history: {
    at: string;
    condition: Condition;
    direction: "entering" | "leaving";
  }[];
  peaks: { weekday: number; hour: number; percent: number }[];
  reports: { at: string; text: LocalText; verified: boolean }[];
  alternative?: { name: LocalText; condition: Condition; hours: string };
};
