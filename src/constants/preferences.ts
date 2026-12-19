export const ARABIC = "ar";
export const ENGLISH = "en";
export const LIGHT = "light";
export const DARK = "dark";

export const DIRECTIONS = {
  [ARABIC]: "rtl",
  [ENGLISH]: "ltr",
} as const;

export const LANGUAGES = [
  { value: ARABIC, label: "العربية" },
  { value: ENGLISH, label: "English" },
] as const;

export const PREFERENCE_COOKIES = {
  locale: "awr-locale",
  mode: "awr-mode",
} as const;

export const COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
