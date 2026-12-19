"use client";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import LightModeRounded from "@mui/icons-material/LightModeRounded";
import LanguageRounded from "@mui/icons-material/LanguageRounded";
import {
  ARABIC,
  DARK,
  ENGLISH,
  LANGUAGES,
  LIGHT,
} from "@/constants/preferences";
import { usePreferences } from "@/hooks/usePreferences";

export default function QuickPreferences() {
  const {
    locale,
    mode,
    messages,
    changeLocale,
    changeMode,
    isChangingLocale,
    languageShortcutRef,
  } = usePreferences();
  const isDark = mode === DARK;
  const switchTheme = isDark ? messages.switchLight : messages.switchDark;
  const nextLocale = locale === ARABIC ? ENGLISH : ARABIC;

  return (
    <Stack
      direction="row"
      spacing={0.5}
      useFlexGap
      sx={{ alignItems: "center" }}
    >
      <Tooltip title={switchTheme}>
        <IconButton
          aria-label={switchTheme}
          color="inherit"
          onClick={() => changeMode(isDark ? LIGHT : DARK)}
        >
          {isDark ? <LightModeRounded /> : <DarkModeRounded />}
        </IconButton>
      </Tooltip>
      <Divider orientation="vertical" sx={{ height: 22 }} />
      <Button
        color="inherit"
        ref={languageShortcutRef}
        disabled={isChangingLocale}
        onClick={() => changeLocale(nextLocale)}
        startIcon={<LanguageRounded />}
      >
        <Box component="span" lang={nextLocale}>
          {LANGUAGES.find(({ value }) => value === nextLocale)?.label}
        </Box>
      </Button>
    </Stack>
  );
}
