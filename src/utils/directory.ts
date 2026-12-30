import {
  DIACRITICS_AND_TATWEEL,
  ALEF_MAQSURA,
  TA_MARBUTA,
  ARABIC_INDIC_DIGIT,
  ARABIC_INDIC_DIGITS,
  NAME_SEPARATORS,
} from "@/constants/search";
import { ARABIC } from "@/constants/preferences";
import type { Locale } from "@/types/preferences";
import type { PlaceName } from "@/types/directory";

export function placeName(place: PlaceName, locale: Locale) {
  return locale === ARABIC ? place.name_ar : place.name_en;
}

export function normalizeSearch(text: string) {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(DIACRITICS_AND_TATWEEL, "")
    .replace(ALEF_MAQSURA, "ي")
    .replace(TA_MARBUTA, "ه")
    .replace(ARABIC_INDIC_DIGIT, (digit) =>
      String(ARABIC_INDIC_DIGITS.indexOf(digit)),
    )
    .replace(NAME_SEPARATORS, "");
}

export function searchPlaces<T extends PlaceName>(
  items: T[],
  term: string,
  locale: Locale,
) {
  const byName = new Intl.Collator(locale, { numeric: true });
  return items
    .filter(
      (item) =>
        !term ||
        [item.name_ar, item.name_en, item.slug].some((text) =>
          normalizeSearch(text).includes(term),
        ),
    )
    .sort((a, b) => byName.compare(placeName(a, locale), placeName(b, locale)));
}
