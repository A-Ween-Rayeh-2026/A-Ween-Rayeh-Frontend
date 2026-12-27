import CityComparison from "@/components/comparison/CityComparison";

export { getComparisonMetadata as generateMetadata } from "@/utils/getComparisonMetadata";

export default function ComparisonPage() {
  return <CityComparison />;
}
