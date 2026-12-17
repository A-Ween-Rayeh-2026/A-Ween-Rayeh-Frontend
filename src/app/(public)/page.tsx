import { CHECKPOINTS_VIEW } from "@/constants/directory";
import RoadOverview from "@/components/home/RoadOverview";
import { findCity } from "@/data/directory";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { city, view } = await searchParams;
  const selected = typeof city === "string" ? findCity(city) : undefined;
  const allCheckpoints = view === CHECKPOINTS_VIEW;

  return (
    <RoadOverview
      key={selected?.slug ?? (allCheckpoints ? "all" : "home")}
      city={selected}
      allCheckpoints={allCheckpoints}
    />
  );
}
