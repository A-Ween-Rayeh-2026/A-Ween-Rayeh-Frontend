import { createTheme } from "@mui/material/styles";
import { arSA } from "@mui/material/locale";
import type { PaletteMode } from "@mui/material";
import { ARABIC, DARK, DIRECTIONS, LIGHT } from "@/constants/preferences";
import type { Locale } from "@/types/preferences";
import { components } from "./overrides";

const palettes = {
  [LIGHT]: {
    warning: { main: "#f6c762" },
    primary: { main: "#086452", contrastText: "#ffffff" },
    secondary: { main: "#0b5147", contrastText: "#ffffff" },
    background: { default: "#f3f7f5", paper: "#ffffff" },
    text: { primary: "#122f2a", secondary: "#4a625e" },
    divider: "#d7e3df",
  },
  [DARK]: {
    warning: { main: "#f4cd82" },
    primary: { main: "#82dfc2", contrastText: "#0a3028" },
    secondary: { main: "#152f40", contrastText: "#f1f8f7" },
    background: { default: "#0b191e", paper: "#14282d" },
    text: { primary: "#f1f8f7", secondary: "#b0c9c6" },
    divider: "#385154",
  },
};

export function makeTheme(locale: Locale, mode: PaletteMode) {
  return createTheme(
    {
      direction: DIRECTIONS[locale],
      palette: { mode, ...palettes[mode] },
      typography: {
        fontFamily: '"Noto Sans Arabic Variable", Arial, sans-serif',
        h3: {
          fontSize: "clamp(1.625rem, 5vw + 0.6rem, 2.5rem)",
          fontWeight: 800,
          lineHeight: 1.45,
        },
        h5: { fontSize: "1.38rem", fontWeight: 800, lineHeight: 1.5 },
        h6: { fontSize: "1.18rem", fontWeight: 750, lineHeight: 1.6 },
        subtitle1: { fontWeight: 650, lineHeight: 1.65 },
        subtitle2: { fontSize: "0.9375rem", fontWeight: 600, lineHeight: 1.6 },
        body2: { lineHeight: 1.8 },
        button: { fontWeight: 600, textTransform: "none" },
      },
      shape: { borderRadius: 12 },
      components,
    },
    locale === ARABIC ? arSA : {},
  );
}
