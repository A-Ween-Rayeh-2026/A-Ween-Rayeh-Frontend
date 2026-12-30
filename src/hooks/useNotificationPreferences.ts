import { useState, useSyncExternalStore } from "react";
import {
  NOTIFICATION_CHANGE_EVENT,
  NOTIFICATION_STORAGE_KEY,
  STORAGE_EVENT,
} from "@/constants/notificationPreferences";
import type { NotificationPreferences } from "@/types/notificationPreferences";
import { parseNotificationPreferences } from "@/utils/notificationPreferences";

function subscribe(notify: () => void) {
  function onStorage({ key }: StorageEvent) {
    if (key === NOTIFICATION_STORAGE_KEY || key === null) notify();
  }
  window.addEventListener(STORAGE_EVENT, onStorage);
  window.addEventListener(NOTIFICATION_CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener(STORAGE_EVENT, onStorage);
    window.removeEventListener(NOTIFICATION_CHANGE_EVENT, notify);
  };
}

function readPreferences() {
  try {
    return localStorage.getItem(NOTIFICATION_STORAGE_KEY) ?? "";
  } catch {
    return null;
  }
}

export function useNotificationPreferences() {
  const raw = useSyncExternalStore(subscribe, readPreferences, () => undefined);
  const [failed, setFailed] = useState(false);

  function change(patch: Partial<NotificationPreferences>) {
    try {
      const current = localStorage.getItem(NOTIFICATION_STORAGE_KEY) ?? "";
      const next = { ...parseNotificationPreferences(current), ...patch };
      localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(NOTIFICATION_CHANGE_EVENT));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return {
    value: parseNotificationPreferences(raw ?? ""),
    disabled: raw === null || raw === undefined,
    blocked: raw === null,
    failed,
    change,
  };
}
