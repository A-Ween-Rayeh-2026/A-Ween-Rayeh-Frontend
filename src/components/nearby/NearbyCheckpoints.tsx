"use client";

import { useNearbyCheckpoints } from "@/hooks/useNearbyCheckpoints";
import NearbyView from "./NearbyView";

export default function NearbyCheckpoints() {
  const nearby = useNearbyCheckpoints();
  return <NearbyView {...nearby} />;
}
