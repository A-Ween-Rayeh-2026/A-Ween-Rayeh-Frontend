import { useEffect, useRef, useState } from "react";
import { NEARBY_RADIUS_METERS, NEARBY_STATE } from "@/constants/nearby";
import { getNearbyCheckpoints } from "@/services/nearbyCheckpoints";
import type { NearbyState } from "@/types/nearby";
import { requestPosition } from "@/utils/requestPosition";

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
    requestPosition(onPosition, (phase) => {
      if (!signal.aborted) setState({ phase });
    });
  }

  return { state, search, cancel };
}
