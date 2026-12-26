import { notFound } from "next/navigation";
import CommunityReports from "@/components/reports/CommunityReports";
import { REPORTS_ENABLED, REPORTS_PAGE } from "@/constants/reports";
import { getPageMetadata } from "@/utils/getPageMetadata";

export default async function ReportsPage({
  searchParams,
}: PageProps<"/reports">) {
  if (!REPORTS_ENABLED) notFound();
  const { checkpoint } = await searchParams;
  const slug = typeof checkpoint === "string" ? checkpoint : undefined;
  return <CommunityReports key={slug} checkpoint={slug} />;
}
export function generateMetadata() {
  return getPageMetadata(REPORTS_PAGE);
}
