import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { getPreferences } from "@/app/getPreferences";
import LoadingCity from "@/components/directory/LoadingCity";
import { findCity } from "@/data/directory";
import { messages } from "@/i18n";
import { placeName } from "@/utils/directory";

const RoadOverview = dynamic(() => import("@/components/home/RoadOverview"), {
  loading: LoadingCity,
});

export async function generateMetadata({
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

export default async function CityPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = findCity(slug);
  if (!city) notFound();

  return <RoadOverview key={city.slug} city={city} />;
}
