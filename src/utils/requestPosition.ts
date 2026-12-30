import { NEARBY_STATE, POSITION_OPTIONS } from "@/constants/nearby";
function locationFailure(error: GeolocationPositionError) {
  if (error.code === error.PERMISSION_DENIED) return NEARBY_STATE.denied;
  if (error.code === error.TIMEOUT) return NEARBY_STATE.timeout;
  return NEARBY_STATE.unavailable;
}

type LocationError =
  | ReturnType<typeof locationFailure>
  | typeof NEARBY_STATE.insecure
  | typeof NEARBY_STATE.unsupported;

export function requestPosition(
  onPosition: PositionCallback,
  fail: (error: LocationError) => void,
) {
  if (!window.isSecureContext) return fail(NEARBY_STATE.insecure);
  try {
    if (!navigator.geolocation) return fail(NEARBY_STATE.unsupported);
    navigator.geolocation.getCurrentPosition(
      onPosition,
      (error) => fail(locationFailure(error)),
      POSITION_OPTIONS,
    );
  } catch {
    fail(NEARBY_STATE.unavailable);
  }
}
