import NearbyCheckpoints from "@/components/nearby/NearbyCheckpoints";
import { NEARBY_PAGE } from "@/constants/nearby";
import { getPageMetadata } from "@/utils/getPageMetadata";

export default function NearbyPage() {
  return <NearbyCheckpoints />;
}

export function generateMetadata() {
  return getPageMetadata(NEARBY_PAGE);
}
