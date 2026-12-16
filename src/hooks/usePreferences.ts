"use client";

import { createContext, useContext } from "react";
import type { PreferencesContextValue } from "@/types/preferences";

export const PreferencesContext = createContext<PreferencesContextValue | null>(
  null,
);

export function usePreferences() {
  const preferences = useContext(PreferencesContext);
  if (!preferences) {
    throw new Error("usePreferences requires the application providers");
  }
  return preferences;
}
