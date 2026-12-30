import type { Metadata } from "next";
import { messages } from "@/i18n";
import type { PublicPage } from "@/types/navigation";
import { getPreferences } from "@/app/getPreferences";

export async function getPageMetadata(
  page: Exclude<PublicPage, "home">,
): Promise<Metadata> {
  const { locale } = await getPreferences();
  const t = messages[locale];

  return {
    title: `${t[page]} | ${t.title}`,
    description: page === "pinned" ? t.pinnedIntro : t.settingsIntro,
  };
}
