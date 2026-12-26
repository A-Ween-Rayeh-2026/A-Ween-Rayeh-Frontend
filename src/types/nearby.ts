import type { NEARBY_STATE } from "@/constants/nearby";
import type { Checkpoint } from "./checkpoint";

type Phase = (typeof NEARBY_STATE)[keyof typeof NEARBY_STATE];

export type NearbyState =
  | { phase: Exclude<Phase, typeof NEARBY_STATE.ready> }
  | {
      phase: typeof NEARBY_STATE.ready;
      checkpoints: Checkpoint[];
      approximate: boolean;
    };

export type NearbyViewProps = {
  state: NearbyState;
  search: () => void;
  cancel: () => void;
};
