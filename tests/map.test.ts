import assert from "node:assert/strict";
import { test } from "node:test";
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
