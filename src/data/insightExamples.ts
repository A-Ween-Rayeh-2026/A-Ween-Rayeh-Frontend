import type { CheckpointInsights } from "@/types/checkpointInsights";

export const insightExamples: Partial<Record<number, CheckpointInsights>> = {
  1: {
    waitMinutes: 12,
    hours: { opens: "06:00", closes: "22:00" },
    history: [
      {
        at: "2026-01-01T07:17:00Z",
        direction: "leaving",
        condition: "traffic",
      },
      { at: "2026-01-01T07:15:00Z", direction: "entering", condition: "open" },
      {
        at: "2026-01-01T06:40:00Z",
        direction: "entering",
        condition: "heavy_traffic",
      },
    ],
    peaks: [
      { weekday: 4, hour: 7, percent: 45 },
      { weekday: 4, hour: 8, percent: 80 },
      { weekday: 4, hour: 9, percent: 30 },
    ],
    reports: [
      {
        at: "2026-01-01T07:17:00Z",
        text: {
          ar: "الحركة بطيئة باتجاه الخروج.",
          en: "Slow traffic on the way out.",
        },
        verified: false,
      },
    ],
  },
  2: {
    hours: { opens: "07:00", closes: "18:00" },
    history: [
      { at: "2026-01-01T08:01:00Z", direction: "leaving", condition: "closed" },
      {
        at: "2026-01-01T08:00:00Z",
        direction: "entering",
        condition: "heavy_traffic",
      },
    ],
    peaks: [],
    reports: [
      {
        at: "2026-01-01T08:01:00Z",
        text: { ar: "إغلاق مسرب الخروج.", en: "The exit lane is closed." },
        verified: true,
      },
    ],
    alternative: {
      name: { ar: "طريق تجريبي ب", en: "Sample road B" },
      condition: "open",
      hours: "06:00 – 19:00",
    },
  },
};
