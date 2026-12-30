import { useEffect, useState } from "react";
import type { ComparisonListState } from "@/types/comparison";
import { DIRECTORY_STATUS } from "@/constants/directory";

export function useComparisonList<T>(
  load: (signal: AbortSignal) => Promise<T[]>,
) {
  const [state, setState] = useState<ComparisonListState<T>>({
    status: DIRECTORY_STATUS.loading,
  });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    load(signal).then(
      (items) => {
        if (!signal.aborted)
          setState({ status: DIRECTORY_STATUS.ready, items });
      },
      () => {
        if (!signal.aborted) setState({ status: DIRECTORY_STATUS.error });
      },
    );
    return () => controller.abort();
  }, [load, attempt]);
  function refresh() {
    setState({ status: DIRECTORY_STATUS.loading });
    setAttempt((value) => value + 1);
  }
  return { state, refresh };
}
