import { useMemo, useSyncExternalStore } from "react";
import {
  PIN_CHANGE_EVENT,
  PIN_STORAGE_KEY,
  STORAGE_EVENT,
} from "@/constants/pinned";
import { parsePins, updatePins } from "@/utils/pinnedCheckpoints";

function subscribe(notify: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === PIN_STORAGE_KEY || event.key === null) notify();
  }
  window.addEventListener(STORAGE_EVENT, onStorage);
  window.addEventListener(PIN_CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener(STORAGE_EVENT, onStorage);
    window.removeEventListener(PIN_CHANGE_EVENT, notify);
  };
}

function readPins() {
  try {
    return localStorage.getItem(PIN_STORAGE_KEY) ?? "";
  } catch {
    return null;
  }
}

export function savePin(slug: string, pinned: boolean, index = 0) {
  const raw = readPins();
  if (raw === null) return false;
  const current = parsePins(raw);
  const next = updatePins(current, slug, pinned, index);
  try {
    if (current !== next) {
      localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(next));
    }
    window.dispatchEvent(new Event(PIN_CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function usePinStorage() {
  const raw = useSyncExternalStore(subscribe, readPins, () => undefined);
  const pins = useMemo(() => parsePins(raw ?? ""), [raw]);
  return { pins, ready: raw !== undefined, blocked: raw === null };
}
