import { useState } from "react";

export function useCopyLink(path: string) {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  async function copyLink() {
    const url = new URL(path, window.location.origin).href;

    try {
      await navigator.clipboard.writeText(url);
      setManualLink("");
      setCopied(true);
    } catch {
      setCopied(false);
      setManualLink(url);
    }
  }

  return { copied, manualLink, copyLink, dismiss: () => setCopied(false) };
}
