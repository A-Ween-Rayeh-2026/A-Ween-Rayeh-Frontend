import {
  CITY_MARKS,
  DEFAULT_CITY_MARK,
  HILLS_PATH,
  GROUND_PATH,
} from "@/constants/cityMarks";
import type { PlaceMarkProps } from "@/types/directory";
import { CityArtwork } from "./Directory.styles";

export default function CityMark({ slug }: PlaceMarkProps) {
  const landmark = CITY_MARKS.get(slug) ?? DEFAULT_CITY_MARK;
  return (
    <CityArtwork viewBox="0 0 64 56" aria-hidden="true">
      <circle cx="32" cy="28" r="26" opacity=".07" />
      <circle cx="24" cy="16" r="7" fill="var(--sun)" />
      <path d={HILLS_PATH} opacity=".12" />
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d={GROUND_PATH} opacity=".55" />
        <path d={landmark} strokeWidth="1.9" strokeLinejoin="round" />
      </g>
    </CityArtwork>
  );
}
