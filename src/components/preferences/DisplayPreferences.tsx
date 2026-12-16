"use client";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import Typography from "@mui/material/Typography";
import LightModeRounded from "@mui/icons-material/LightModeRounded";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import { DARK, LANGUAGES, LIGHT } from "@/constants/preferences";
import { usePreferences } from "@/hooks/usePreferences";
import PageBanner from "@/components/layout/PageBanner";
import PanelTitle from "@/components/layout/PanelTitle";
import { Panel } from "@/components/layout/Layout.styles";
import PreferenceGroup from "./PreferenceGroup";

const APPEARANCES = [
  { value: LIGHT, Icon: LightModeRounded },
  { value: DARK, Icon: DarkModeRounded },
] as const;

export default function DisplayPreferences() {
  const {
    locale,
    mode,
    messages,
    activeLanguageRef,
    changeLocale,
    changeMode,
    isChangingLocale,
  } = usePreferences();

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <PageBanner
        title={messages.settings}
        description={messages.settingsIntro}
      />
      <Panel variant="outlined">
        <Stack spacing={3}>
          <PanelTitle Icon={TuneRounded} title={messages.display} />
          <Grid container spacing={3} columns={{ xs: 1, sm: 2 }}>
            <Grid size={1}>
              <PreferenceGroup
                label={messages.language}
                value={locale}
                disabled={isChangingLocale}
                onSelect={changeLocale}
              >
                {LANGUAGES.map(({ value, label }) => (
                  <ToggleButton
                    key={value}
                    value={value}
                    lang={value}
                    ref={locale === value ? activeLanguageRef : undefined}
                  >
                    {label}
                  </ToggleButton>
                ))}
              </PreferenceGroup>
            </Grid>
            <Grid size={1}>
              <PreferenceGroup
                label={messages.appearance}
                value={mode}
                onSelect={changeMode}
              >
                {APPEARANCES.map(({ value, Icon }) => (
                  <ToggleButton key={value} value={value}>
                    <Icon fontSize="small" />
                    {messages[value]}
                  </ToggleButton>
                ))}
              </PreferenceGroup>
            </Grid>
          </Grid>
          <Typography variant="body2" color="text.secondary">
            {messages.autoSave}
          </Typography>
        </Stack>
      </Panel>
    </Stack>
  );
}
