import type { Metadata } from "next";
import { messages } from "@/i18n";
import type { PublicPage } from "@/types/navigation";
import { getPreferences } from "@/app/getPreferences";

export async function getPageMetadata(
  page: Exclude<PublicPage, "home">,
): Promise<Metadata> {
  const { locale } = await getPreferences();
  const t = messages[locale];

  const descriptions = {
    pinned: t.pinnedIntro,
    settings: t.settingsIntro,
    reports: t.report.intro,
    nearby: t.nearbyInfo.title,
  };
  return {
    title: `${t[page]} | ${t.title}`,
    description: descriptions[page],
  };
}
