import { useEffect, useState } from "react";
import { DIRECTORY_STATUS } from "@/constants/directory";
import { getDirectory } from "@/services/directoryApi";
import type { DirectoryQuery } from "@/types/directoryApi";
import type { DirectoryState } from "@/types/directory";

export function useDirectory({ citySlug, allCheckpoints }: DirectoryQuery) {
  const [state, setState] = useState<DirectoryState>({
    status: DIRECTORY_STATUS.loading,
  });
  const [request, setRequest] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getDirectory({ citySlug, allCheckpoints }, signal).then(
      (data) => {
        if (!signal.aborted) setState({ status: DIRECTORY_STATUS.ready, data });
      },
      () => {
        if (!signal.aborted) setState({ status: DIRECTORY_STATUS.error });
      },
    );

    return () => controller.abort();
  }, [citySlug, allCheckpoints, request]);

  function refresh() {
    setState({ status: DIRECTORY_STATUS.loading });
    setRequest((current) => current + 1);
  }

  return { state, refresh };
}
