import assert from "node:assert/strict";
import { test } from "node:test";
import { openStreetMapHref } from "@/constants/checkpointMap";
import { formatPeakHours } from "@/utils/peakHours";
import { located, mapLocations } from "@/utils/mapLocations";
import type { Checkpoint } from "@/types/checkpoint";
import { normalizeSearch } from "@/utils/directory";
const item = {
  slug: "anabta",
  name_en: "Anabta",
  name_ar: "عناب",
  latitude: 32,
  longitude: 35,
  cities: [
    { slug: "tulkarm", name_en: "Tulkarm", name_ar: "طولكرم" },
    { slug: "nablus", name_ar: "نابلس", name_en: "Nablus" },
  ],
} as Checkpoint;
test("shows a shared marker only once for a city query", () => {
  for (const query of ["", "Tulkarm", "نابلُس", "Anabta", "عناب"])
    assert.deepEqual(mapLocations([item], normalizeSearch(query)), [item]);
  assert.deepEqual(mapLocations([item], "jericho"), []);
});
test("rejects invalid map positions without dropping valid zero coordinates", () => {
  assert.equal(located({ ...item, latitude: 0, longitude: 0 }), true);
  for (const pos of [
    { latitude: NaN },
    { latitude: 90 },
    { longitude: -181 },
    { longitude: Infinity },
  ])
    assert.equal(located({ ...item, ...pos }), false);
});

test("builds the OpenStreetMap link with latitude and longitude in the correct order", () => {
  assert.equal(
    openStreetMapHref(32.25, 35.5),
    "https://www.openstreetmap.org/?mlat=32.25&mlon=35.5#map=16/32.25/35.5",
  );
});

test("formats each peak hour in the active language without changing the weekday", () => {
  const rows = [
    { weekday: 0, hour: 0, percent: 0 },
    { weekday: 4, hour: 7, percent: 45 },
  ];
  assert.deepEqual(formatPeakHours(rows, "en"), [
    { label: "Sunday 00:00", percent: 0 },
    { label: "Thursday 07:00", percent: 45 },
  ]);
  assert.equal(formatPeakHours(rows, "ar")[1].label, "الخميس 07:00");
  assert.deepEqual(formatPeakHours([], "ar"), []);
});
