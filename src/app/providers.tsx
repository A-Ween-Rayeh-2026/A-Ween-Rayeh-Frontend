"use client";

import { useMemo, type PropsWithChildren } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import { prefixer } from "stylis";
import { ARABIC, ENGLISH } from "@/constants/preferences";
import { PreferencesContext } from "@/hooks/usePreferences";
import { usePreferenceState } from "@/hooks/usePreferenceState";
import { makeTheme } from "@/theme/theme";
import type { Preferences } from "@/types/preferences";

const cacheOptions = {
  [ARABIC]: { key: "muirtl", stylisPlugins: [prefixer, rtlPlugin] },
  [ENGLISH]: { key: "mui" },
};

export default function Providers({
  children,
  ...initialPreferences
}: PropsWithChildren<Preferences>) {
  const preferences = usePreferenceState(initialPreferences);
  const { locale, mode } = preferences;
  const theme = useMemo(() => makeTheme(locale, mode), [locale, mode]);

  return (
    <AppRouterCacheProvider key={locale} options={cacheOptions[locale]}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <PreferencesContext.Provider value={preferences}>
          {children}
        </PreferencesContext.Provider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
