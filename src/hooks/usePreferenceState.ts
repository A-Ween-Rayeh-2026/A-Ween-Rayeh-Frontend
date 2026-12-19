import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  COOKIE_MAX_AGE_SECONDS,
  PREFERENCE_COOKIES,
} from "@/constants/preferences";
import { messages } from "@/i18n";
import type { Preferences, PreferencesContextValue } from "@/types/preferences";

function rememberPreference<Key extends keyof Preferences>(
  key: Key,
  value: Preferences[Key],
) {
  document.cookie = `${PREFERENCE_COOKIES[key]}=${value}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
}

export function usePreferenceState({ locale, mode: initialMode }: Preferences) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode);
  const [isChangingLocale, startTransition] = useTransition();
  const activeLanguageRef = useRef<HTMLButtonElement>(null);
  const languageShortcutRef = useRef<HTMLButtonElement>(null);
  const changedFromShortcut = useRef(false);
  const previousLocale = useRef(locale);

  useEffect(() => {
    if (previousLocale.current === locale) return;
    previousLocale.current = locale;
    const target = changedFromShortcut.current
      ? languageShortcutRef
      : activeLanguageRef;
    target.current?.focus({ preventScroll: true });
  }, [locale]);

  return useMemo<PreferencesContextValue>(
    () => ({
      locale,
      mode,
      messages: messages[locale],
      isChangingLocale,
      activeLanguageRef,
      languageShortcutRef,
      changeLocale(next) {
        if (next === locale) return;
        changedFromShortcut.current =
          document.activeElement === languageShortcutRef.current;
        rememberPreference("locale", next);
        startTransition(() => router.refresh());
      },
      changeMode(next) {
        if (next === mode) return;
        rememberPreference("mode", next);
        setMode(next);
      },
    }),
    [locale, mode, isChangingLocale, router],
  );
}
