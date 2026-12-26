import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import LoadingCity from "@/components/directory/LoadingCity";
import { findCity } from "@/data/directory";

const RoadOverview = dynamic(() => import("@/components/home/RoadOverview"), {
  loading: LoadingCity,
});

export { getCityMetadata as generateMetadata } from "@/utils/getCityMetadata";

export default async function CityPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = findCity(slug);
  if (!city) notFound();

  return <RoadOverview key={city.slug} city={city} />;
}
