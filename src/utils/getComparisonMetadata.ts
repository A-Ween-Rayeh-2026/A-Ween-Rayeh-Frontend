import type { Metadata } from "next";
import { getPreferences } from "@/app/getPreferences";
import { messages } from "@/i18n";

export async function getComparisonMetadata(): Promise<Metadata> {
  const { locale } = await getPreferences();
  const t = messages[locale];
  return {
    title: `${t.comparison.title} | ${t.title}`,
    description: t.comparison.intro,
  };
}
