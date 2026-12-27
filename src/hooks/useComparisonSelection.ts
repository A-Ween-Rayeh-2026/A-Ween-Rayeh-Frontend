import { useSearchParams } from "next/navigation";
import {
  COMPARISON_PARAMS,
  COMPARISON_VIEW,
  COMPARE_PATH,
} from "@/constants/comparison";
import type { ComparisonView } from "@/types/comparison";

export function useComparisonSelection() {
  const params = useSearchParams();
  const active = params.get(COMPARISON_PARAMS.view);
  const view =
    active === COMPARISON_VIEW.first || active === COMPARISON_VIEW.second
      ? active
      : COMPARISON_VIEW.both;

  function select(
    first?: string,
    second?: string,
    next: ComparisonView = COMPARISON_VIEW.both,
  ) {
    const query = new URLSearchParams();
    if (first) query.set(COMPARISON_PARAMS.first, first);
    if (second) query.set(COMPARISON_PARAMS.second, second);
    if (next !== COMPARISON_VIEW.both) query.set(COMPARISON_PARAMS.view, next);
    window.history.replaceState(null, "", `${COMPARE_PATH}?${query}`);
  }
  return {
    firstSlug: params.get(COMPARISON_PARAMS.first),
    secondSlug: params.get(COMPARISON_PARAMS.second),
    view,
    select,
  };
}
