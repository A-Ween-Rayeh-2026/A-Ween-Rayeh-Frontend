import { createContext, useContext } from "react";

type PinContextValue = {
  pins: string[];
  ready: boolean;
  blocked: boolean;
  toggle: (slug: string) => void;
};

export const PinContext = createContext<PinContextValue | null>(null);

export function usePinnedCheckpoints() {
  const value = useContext(PinContext);
  if (!value) throw new Error("Pinned checkpoints require PinnedProvider");
  return value;
}
