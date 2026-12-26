import LocationCityOutlined from "@mui/icons-material/LocationCityOutlined";
import { CITY_MARKS } from "@/constants/cityMarks";
import type { PlaceMarkProps } from "@/types/directory";
import { CityArtwork } from "./DirectoryStyles";

export default function CityMark({ slug }: PlaceMarkProps) {
  const Icon = Object.hasOwn(CITY_MARKS, slug)
    ? CITY_MARKS[slug]
    : LocationCityOutlined;

  return (
    <CityArtwork aria-hidden="true">
      <Icon fontSize="inherit" />
    </CityArtwork>
  );
}
