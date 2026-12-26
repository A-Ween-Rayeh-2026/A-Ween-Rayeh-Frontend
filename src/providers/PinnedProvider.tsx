"use client";

import { useState, type ReactNode } from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { PIN_NOTICE_MS } from "@/constants/pinned";
import { PinContext } from "@/hooks/usePinnedCheckpoints";
import { usePinStorage, savePin } from "@/hooks/usePinStorage";
import { usePreferences } from "@/hooks/usePreferences";

type Notice = { slug: string; previousIndex: number; failed: boolean };

export default function PinnedProvider({ children }: { children: ReactNode }) {
  const storage = usePinStorage();
  const { messages } = usePreferences();
  const [notice, setNotice] = useState<Notice | null>(null);

  function toggle(slug: string) {
    const previousIndex = storage.pins.indexOf(slug);
    const failed = !savePin(slug, previousIndex < 0);
    setNotice({ slug, previousIndex, failed });
  }

  function undo() {
    if (!notice) return;
    const { slug, previousIndex } = notice;
    const saved = savePin(slug, previousIndex >= 0, previousIndex);
    setNotice(saved ? null : { ...notice, failed: true });
  }

  return (
    <PinContext.Provider value={{ ...storage, toggle }}>
      {children}
      {notice && (
        <Snackbar
          key={notice.slug + notice.previousIndex}
          open
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          autoHideDuration={PIN_NOTICE_MS}
          onClose={() => setNotice(null)}
          message={
            notice.failed
              ? messages.pinWriteError
              : notice.previousIndex < 0
                ? messages.pinAdded
                : messages.pinRemoved
          }
          action={
            !notice.failed && (
              <Button color="inherit" onClick={undo}>
                {messages.undo}
              </Button>
            )
          }
        />
      )}
    </PinContext.Provider>
  );
}
