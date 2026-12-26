import type { Metadata } from "next";
import { getPreferences } from "@/app/getPreferences";
import { messages } from "@/i18n";
import { loadCity } from "./loadCity";
import { placeName } from "./directory";

export async function getCityMetadata({
  params,
}: PageProps<"/cities/[slug]">): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, getPreferences()]);
  const city = await loadCity(slug);
  const t = messages[locale];
  if (city === undefined) return { title: t.cityError };
  if (!city) return { title: t.cityNotFound };

  const name = placeName(city, locale);
  const title = `${t.cityTitle(name)} | ${t.title}`;
  const description = t.cityDescription(name);

  return { title, description, openGraph: { title, description } };
}
