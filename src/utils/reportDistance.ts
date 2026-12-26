import { MAX_LATITUDE, MAX_LONGITUDE } from "@/constants/api";
import { NEARBY_RADIUS_METERS } from "@/constants/nearby";
import {
  DEGREES_PER_RADIAN,
  EARTH_RADIUS_METERS,
  REPORT_FAILURE,
} from "@/constants/reports";
type Point = Pick<GeolocationCoordinates, "latitude" | "longitude">;
export type ReportPosition = Point & Pick<GeolocationCoordinates, "accuracy">;
function valid(point: Point) {
  return (
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    Math.abs(point.latitude) <= MAX_LATITUDE &&
    Math.abs(point.longitude) <= MAX_LONGITUDE
  );
}
function radians(value: number) {
  return value / DEGREES_PER_RADIAN;
}
export function distanceMeters(a: Point, b: Point) {
  const lat = radians(a.latitude - b.latitude);
  const lon = radians(a.longitude - b.longitude);
  const h =
    Math.sin(lat / 2) ** 2 +
    Math.cos(radians(a.latitude)) *
      Math.cos(radians(b.latitude)) *
      Math.sin(lon / 2) ** 2;
  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.sqrt(Math.min(1, h)));
}
export function proximityError(place: Point, coords?: ReportPosition) {
  if (!coords || !valid(place) || !valid(coords))
    return REPORT_FAILURE.unavailable;
  if (
    !Number.isFinite(coords.accuracy) ||
    coords.accuracy < 0 ||
    coords.accuracy > NEARBY_RADIUS_METERS
  )
    return REPORT_FAILURE.lowAccuracy;
  if (distanceMeters(place, coords) > NEARBY_RADIUS_METERS)
    return REPORT_FAILURE.tooFar;
}
