import { METERS_PER_KM } from "@/constants/nearby";
import type { Locale, Messages } from "@/types/preferences";

export function formatDistance(
  meters: number,
  locale: Locale,
  units: Messages["distanceUnits"],
) {
  const kilometers = meters >= METERS_PER_KM;
  const value = kilometers ? meters / METERS_PER_KM : meters;
  const amount = value.toLocaleString(locale, { maximumFractionDigits: 1 });
  return `${amount} ${kilometers ? units.kilometers : units.meters}`;
}
