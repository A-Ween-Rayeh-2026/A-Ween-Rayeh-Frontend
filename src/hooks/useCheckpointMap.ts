import { useEffect, useMemo, useRef, useState } from "react";
import { located } from "@/utils/mapLocations";
import { createCheckpointMap } from "@/utils/createCheckpointMap";
import type { Checkpoint } from "@/types/checkpoint";
import { usePreferences } from "./usePreferences";

export function useCheckpointMap(items: Checkpoint[]) {
  const { locale, messages } = usePreferences();
  const element = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("");
  const [failed, setFailed] = useState(false);
  const points = useMemo(() => items.filter(located), [items]);

  useEffect(() => {
    if (!element.current || !points.length) return;
    return createCheckpointMap(
      element.current,
      points,
      locale,
      messages,
      setSelected,
      setFailed,
    );
  }, [points, locale, messages]);

  return {
    element,
    selected,
    failed,
    count: points.length,
    close: () => setSelected(""),
  };
}
