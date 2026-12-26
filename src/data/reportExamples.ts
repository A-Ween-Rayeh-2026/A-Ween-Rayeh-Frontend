import { DEMO_CHECKPOINT, DEMO_ROAD, PLACE_KIND } from "@/constants/reports";
import { messages } from "@/i18n";
import type { ReportPlace, CommunityReport } from "@/types/report";
const { ar, en } = messages;
export const samplePlaces: ReportPlace[] = [
  {
    slug: DEMO_CHECKPOINT,
    type: PLACE_KIND.checkpoint,
    name_ar: ar.report.sampleGate,
    name_en: en.report.sampleGate,
    latitude: 32.25855,
    longitude: 35.18626,
  },
  {
    slug: DEMO_ROAD,
    type: PLACE_KIND.road,
    name_ar: ar.report.sampleRoad,
    name_en: en.report.sampleRoad,
  },
];
export const sampleReports: CommunityReport[] = [
  {
    id: "2",
    placeId: DEMO_CHECKPOINT,
    condition: "traffic",
    direction: "entering",
    timestamp: Date.parse("2026-01-01T09:24:00+02:00"),
    description: "",
    sample: { ar: ar.report.sampleSlow, en: en.report.sampleSlow },
    verified: false,
  },
  {
    id: "1",
    placeId: DEMO_CHECKPOINT,
    condition: "open",
    direction: "leaving",
    timestamp: Date.parse("2026-01-01T09:10:00+02:00"),
    description: "",
    sample: { ar: ar.report.sampleOpen, en: en.report.sampleOpen },
    verified: false,
  },
];
