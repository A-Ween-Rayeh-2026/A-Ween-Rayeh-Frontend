import { cache } from "react";
import { cookies } from "next/headers";
import {
  ARABIC,
  DARK,
  ENGLISH,
  LIGHT,
  PREFERENCE_COOKIES,
} from "@/constants/preferences";
import type { Preferences } from "@/types/preferences";

export const getPreferences = cache(async (): Promise<Preferences> => {
  const store = await cookies();
  const locale = store.get(PREFERENCE_COOKIES.locale)?.value;
  const mode = store.get(PREFERENCE_COOKIES.mode)?.value;

  return {
    locale: locale === ENGLISH ? ENGLISH : ARABIC,
    mode: mode === DARK ? DARK : LIGHT,
  };
});
