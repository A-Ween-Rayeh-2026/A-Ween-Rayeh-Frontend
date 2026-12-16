"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import LightModeRounded from "@mui/icons-material/LightModeRounded";
import LanguageRounded from "@mui/icons-material/LanguageRounded";
import {
  BRAND_ICON,
  MAIN_CONTENT_ID,
  NAVIGATION,
  ROUTES,
} from "@/constants/navigation";
import {
  ARABIC,
  DARK,
  ENGLISH,
  LANGUAGES,
  LIGHT,
} from "@/constants/preferences";
import { usePreferences } from "@/hooks/usePreferences";
import {
  Brand,
  Header,
  HeaderRow,
  Navigation,
  NavLink,
  SkipLink,
} from "./Layout.styles";

function PrimaryNavigation() {
  const pathname = usePathname();
  const { messages } = usePreferences();

  return (
    <Navigation aria-label={messages.navigation}>
      {NAVIGATION.map(({ key, Icon }) => (
        <NavLink
          key={key}
          href={ROUTES[key]}
          aria-current={pathname === ROUTES[key] ? "page" : undefined}
        >
          <Icon fontSize="small" />
          {messages[key]}
        </NavLink>
      ))}
    </Navigation>
  );
}

function QuickPreferences() {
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
        <span lang={nextLocale}>
          {LANGUAGES.find(({ value }) => value === nextLocale)?.label}
        </span>
      </Button>
    </Stack>
  );
}

export default function SiteHeader() {
  const { messages } = usePreferences();

  return (
    <>
      <SkipLink href={`#${MAIN_CONTENT_ID}`}>{messages.skip}</SkipLink>
      <Header position="sticky" elevation={0}>
        <Container maxWidth="lg">
          <HeaderRow direction="row">
            <Brand href={ROUTES.home}>
              <Image
                src={BRAND_ICON}
                alt=""
                width={42}
                height={42}
                unoptimized
              />
              <Typography variant="h5" component="span">
                {messages.title}
              </Typography>
            </Brand>
            <PrimaryNavigation />
            <QuickPreferences />
          </HeaderRow>
        </Container>
      </Header>
    </>
  );
}
