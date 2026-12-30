import { createTheme } from "@mui/material/styles";
import { arSA } from "@mui/material/locale";
import type { PaletteMode } from "@mui/material";
import { ARABIC, DARK, DIRECTIONS, LIGHT } from "@/constants/preferences";
import type { Locale } from "@/types/preferences";
import { components } from "./overrides";

const palettes = {
  [LIGHT]: {
    primary: { main: "#086452", contrastText: "#ffffff" },
    background: { default: "#eff5f2", paper: "#ffffff" },
    text: { primary: "#122f2a", secondary: "#4a625e" },
    divider: "#d7e3df",
  },
  [DARK]: {
    primary: { main: "#82dfc2", contrastText: "#0a3028" },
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
          fontSize: "clamp(2rem, 6vw, 2.5rem)",
          fontWeight: 800,
          lineHeight: 1.45,
        },
        subtitle1: { fontWeight: 600 },
        button: { fontWeight: 600, textTransform: "none" },
      },
      shape: { borderRadius: 12 },
      components,
    },
    locale === ARABIC ? arSA : {},
  );
}
