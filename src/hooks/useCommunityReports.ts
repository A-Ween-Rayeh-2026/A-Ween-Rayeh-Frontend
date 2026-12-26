import { useEffect, useRef, useState } from "react";
import { PLACE_KIND, REPORT_FAILURE } from "@/constants/reports";
import { sampleReports } from "@/data/reportExamples";
import { submitMockReport, validateReport } from "@/services/mockReports";
import type {
  CommunityReport,
  ReportDraft,
  ReportFailure,
  ReportPlace,
} from "@/types/report";
import { readPhoto } from "@/utils/reportPhoto";
import { requestPosition } from "@/utils/requestPosition";

const blank: ReportDraft = {
  direction: null,
  condition: null,
  description: "",
};

export function useCommunityReports(place: ReportPlace | null) {
  const [reports, setReports] = useState(sampleReports);
  const [draft, setDraft] = useState(blank);
  const [error, setError] = useState<ReportFailure>();
  const [checking, setChecking] = useState(false);
  const [reading, setReading] = useState(false);
  const [added, setAdded] = useState(false);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);

  function change(patch: Partial<ReportDraft>) {
    setDraft((prev) => ({ ...prev, ...patch }));
    setError(undefined);
    setAdded(false);
  }
  function reset(item?: CommunityReport) {
    request.current?.abort();
    setChecking(false);
    setAdded(false);
    setError(undefined);
    setDraft(
      item
        ? {
            ...blank,
            condition: item.condition,
            direction: item.direction,
            correctionOf: item.id,
          }
        : blank,
    );
  }
  async function selectPhoto(file?: File) {
    change({ photo: undefined });
    if (!file) return;
    setReading(true);
    try {
      const photo = await readPhoto(file);
      if (photo) change({ photo });
      else setError(REPORT_FAILURE.invalidPhoto);
    } catch {
      setError(REPORT_FAILURE.invalidPhoto);
    } finally {
      setReading(false);
    }
  }
  function cancel() {
    request.current?.abort();
    setChecking(false);
  }
  function submit() {
    if (!place || checking || reading) return;
    const input = { place, draft, reports };
    const issue = validateReport(input);
    if (issue) {
      setError(issue);
      return;
    }
    setError(undefined);
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    function finish(position?: GeolocationPosition) {
      if (controller.signal.aborted) return;
      setChecking(false);
      const result = submitMockReport(input, position?.coords);
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setReports([result.item, ...reports]);
      setDraft(blank);
      setAdded(true);
    }
    if (place.type === PLACE_KIND.road) {
      finish();
      return;
    }
    setChecking(true);
    requestPosition(finish, (reason) => {
      if (controller.signal.aborted) return;
      setChecking(false);
      setError(reason);
    });
  }
  return {
    items: reports.filter((item) => item.placeId === place?.slug),
    draft,
    change,
    reset,
    selectPhoto,
    submit,
    cancel,
    added,
    error,
    checking,
    reading,
    busy: checking || reading,
  };
}
