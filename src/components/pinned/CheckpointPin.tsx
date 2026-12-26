import { usePinnedCheckpoints } from "@/hooks/usePinnedCheckpoints";
import PinButton from "./PinButton";

export default function CheckpointPin({
  name,
  slug,
}: {
  name: string;
  slug: string;
}) {
  const { pins, ready, toggle } = usePinnedCheckpoints();
  return (
    <PinButton
      name={name}
      ready={ready}
      pinned={pins.includes(slug)}
      onToggle={() => toggle(slug)}
    />
  );
}
