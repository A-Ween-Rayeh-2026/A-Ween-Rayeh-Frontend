import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import LoadingCity from "@/components/directory/LoadingCity";
import DirectoryError from "@/components/directory/DirectoryError";
import { loadCity } from "@/utils/loadCity";

const RoadOverview = dynamic(() => import("@/components/home/RoadOverview"), {
  loading: LoadingCity,
});

export { getCityMetadata as generateMetadata } from "@/utils/getCityMetadata";

export default async function CityPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = await loadCity(slug);
  if (city === undefined) return <DirectoryError />;
  if (!city) notFound();

  return <RoadOverview key={city.slug} city={city} />;
}
