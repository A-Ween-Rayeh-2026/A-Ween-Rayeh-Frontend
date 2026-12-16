import PinnedCheckpoints from "@/components/pinned/PinnedCheckpoints";
import { getPageMetadata } from "../getPageMetadata";

export function generateMetadata() {
  return getPageMetadata("pinned");
}

export default function PinnedPage() {
  return <PinnedCheckpoints />;
}
