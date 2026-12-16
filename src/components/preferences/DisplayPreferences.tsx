"use client";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import Typography from "@mui/material/Typography";
import LightModeRounded from "@mui/icons-material/LightModeRounded";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import { DARK, LANGUAGES, LIGHT } from "@/constants/preferences";
import { usePreferences } from "@/hooks/usePreferences";
import { Content, Page, Panel, Scenery } from "./DisplayPreferences.styles";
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
    <Page>
      <Container component="main" maxWidth="sm">
        <Panel variant="outlined">
          <Scenery aria-hidden />
          <Content spacing={4}>
            <Stack spacing={1}>
              <Typography variant="h3" component="h1" align="center">
                {messages.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" align="center">
                {messages.description}
              </Typography>
            </Stack>

            <Grid container spacing={2.5} columns={{ xs: 1, sm: 2 }}>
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
          </Content>
        </Panel>
      </Container>
    </Page>
  );
}
