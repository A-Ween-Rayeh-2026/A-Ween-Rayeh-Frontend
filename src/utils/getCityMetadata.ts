import type { Metadata } from "next";
import { getPreferences } from "@/app/getPreferences";
import { findCity } from "@/data/directory";
import { messages } from "@/i18n";
import { placeName } from "@/utils/directory";

export async function getCityMetadata({
  params,
}: PageProps<"/cities/[slug]">): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, getPreferences()]);
  const city = findCity(slug);
  const t = messages[locale];
  if (!city) return { title: t.cityNotFound };

  const name = placeName(city, locale);
  const title = `${t.cityTitle(name)} | ${t.title}`;
  const description = t.cityDescription(name);

  return { title, description, openGraph: { title, description } };
}
