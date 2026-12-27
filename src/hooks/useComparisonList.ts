import { useEffect, useState } from "react";
import { DIRECTORY_STATUS } from "@/constants/directory";

type State<T> =
  | { status: typeof DIRECTORY_STATUS.loading }
  | { status: typeof DIRECTORY_STATUS.error }
  | { status: typeof DIRECTORY_STATUS.ready; items: T[] };

export function useComparisonList<T>(
  load: (signal: AbortSignal) => Promise<T[]>,
) {
  const [state, setState] = useState<State<T>>({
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
