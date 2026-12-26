import { redirect } from "next/navigation";
import RoadOverview from "@/components/home/RoadOverview";
import { cityHref, CHECKPOINTS_VIEW } from "@/constants/directory";
import { ROUTES } from "@/constants/navigation";
import { isCitySlug } from "@/utils/directoryValidation";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { city, view, preview } = await searchParams;

  if (process.env.NODE_ENV === "development" && preview === CHECKPOINTS_VIEW) {
    const { default: CardPreview } =
      await import("@/components/checkpoints/CardPreview");
    return <CardPreview />;
  }

  if (typeof city === "string" && isCitySlug(city)) redirect(cityHref(city));

  const allCheckpoints = view === CHECKPOINTS_VIEW;
  return (
    <RoadOverview
      key={allCheckpoints ? CHECKPOINTS_VIEW : ROUTES.home}
      allCheckpoints={allCheckpoints}
    />
  );
}
