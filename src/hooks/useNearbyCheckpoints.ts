import { useEffect, useRef, useState } from "react";
import {
  NEARBY_RADIUS_METERS,
  NEARBY_STATE,
  POSITION_OPTIONS,
} from "@/constants/nearby";
import { getNearbyCheckpoints } from "@/services/nearbyCheckpoints";
import type { NearbyState } from "@/types/nearby";

function locationFailure(error: GeolocationPositionError) {
  if (error.code === error.PERMISSION_DENIED) return NEARBY_STATE.denied;
  if (error.code === error.TIMEOUT) return NEARBY_STATE.timeout;
  return NEARBY_STATE.unavailable;
}

export function useNearbyCheckpoints() {
  const [state, setState] = useState<NearbyState>({ phase: NEARBY_STATE.idle });
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  function cancel() {
    request.current?.abort();
    setState({ phase: NEARBY_STATE.idle });
  }

  function search() {
    request.current?.abort();
    if (!window.isSecureContext) {
      setState({ phase: NEARBY_STATE.insecure });
      return;
    }
    if (!navigator.geolocation) {
      setState({ phase: NEARBY_STATE.unsupported });
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    const { signal } = controller;

    async function onPosition({ coords }: GeolocationPosition) {
      if (signal.aborted) return;
      setState({ phase: NEARBY_STATE.loading });
      try {
        const checkpoints = await getNearbyCheckpoints(coords, signal);
        if (!signal.aborted) {
          setState({
            phase: NEARBY_STATE.ready,
            checkpoints,
            approximate: coords.accuracy > NEARBY_RADIUS_METERS,
          });
        }
      } catch {
        if (!signal.aborted) setState({ phase: NEARBY_STATE.failed });
      }
    }

    setState({ phase: NEARBY_STATE.locating });
    try {
      navigator.geolocation.getCurrentPosition(
        onPosition,
        (error) => {
          if (!signal.aborted) setState({ phase: locationFailure(error) });
        },
        POSITION_OPTIONS,
      );
    } catch {
      setState({ phase: NEARBY_STATE.unavailable });
    }
  }

  return { state, search, cancel };
}
