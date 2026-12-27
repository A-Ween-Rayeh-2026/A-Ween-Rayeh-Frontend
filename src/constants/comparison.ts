export const COMPARE_PATH = "/compare";
export const COMPARISON_VIEW = {
  both: "both",
  first: "first",
  second: "second",
} as const;

export function compareHref(city?: string) {
  return city
    ? `${COMPARE_PATH}?city=${encodeURIComponent(city)}`
    : COMPARE_PATH;
}

export const COMPARISON_PARAMS = {
  first: "city",
  second: "with",
  view: "view",
} as const;
