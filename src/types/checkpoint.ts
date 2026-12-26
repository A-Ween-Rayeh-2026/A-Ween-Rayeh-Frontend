import type { KNOWN_CONDITIONS } from "@/constants/api";
import type { City } from "./city";

export type CheckpointCity = Pick<City, "slug" | "name_ar" | "name_en">;

export type CheckpointStatus =
  | {
      condition: "unknown";
      is_verified: null;
      observed_at: string | null;
    }
  | {
      condition: (typeof KNOWN_CONDITIONS)[number];
      is_verified: boolean;
      observed_at: string;
    };

export type Checkpoint = {
  slug: string;
  type: "checkpoint";
  name_ar: string;
  name_en: string;
  latitude: number;
  longitude: number;
  cities: CheckpointCity[];
  distance_meters: number | null;
  entering: CheckpointStatus;
  leaving: CheckpointStatus;
};

export type CheckpointQuery = {
  city?: string[];
  slug?: string[];
  search?: string;
  offset?: number;
  limit?: number;
  lat?: number;
  lng?: number;
  radius_m?: number;
};
