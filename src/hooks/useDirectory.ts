import { useEffect, useState } from "react";
import { getDirectory } from "@/services/directoryApi";
import type { DirectoryQuery } from "@/types/directoryApi";
import type { DirectoryState } from "@/types/directory";

export function useDirectory({ citySlug, allCheckpoints }: DirectoryQuery) {
  const [state, setState] = useState<DirectoryState>({ status: "loading" });
  const [request, setRequest] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getDirectory({ citySlug, allCheckpoints }, signal).then(
      (data) => {
        if (!signal.aborted) setState({ status: "ready", data });
      },
      () => {
        if (!signal.aborted) setState({ status: "error" });
      },
    );

    return () => controller.abort();
  }, [citySlug, allCheckpoints, request]);

  function refresh() {
    setState({ status: "loading" });
    setRequest((current) => current + 1);
  }

  return { state, refresh };
}
