import type { RefObject } from "react";
import type { PaletteMode } from "@mui/material";
import type { DIRECTIONS } from "@/constants/preferences";
import type { ar } from "@/i18n/ar";

export type Locale = keyof typeof DIRECTIONS;
export type Messages = typeof ar;

export type Preferences = {
  locale: Locale;
  mode: PaletteMode;
};

export type PreferencesContextValue = Preferences & {
  messages: Messages;
  changeLocale: (locale: Locale) => void;
  changeMode: (mode: PaletteMode) => void;
  isChangingLocale: boolean;
  languageShortcutRef: RefObject<HTMLButtonElement | null>;
  activeLanguageRef: RefObject<HTMLButtonElement | null>;
};

export type PreferenceGroupProps<Value extends string> = {
  label: string;
  value: Value;
  onSelect: (value: Value) => void;
  disabled?: boolean;
};
