import assert from "node:assert/strict";
import { test } from "node:test";
import type { AxiosRequestConfig } from "axios";
import { COMPARISON_VIEW, compareHref } from "@/constants/comparison";
import { apiClient } from "@/services/apiClient";
import {
  getComparisonCheckpoints,
  getComparisonCities,
  getComparisonRoads,
} from "@/services/comparisonApi";
import type { Checkpoint } from "@/types/checkpoint";
import type { Road } from "@/types/comparison";
import { comparisonCity, countDirections, inCity } from "@/utils/comparison";

const first = { slug: "first", name_ar: "الأولى", name_en: "First" };
const second = { slug: "second", name_ar: "الثانية", name_en: "Second" };
const other = { slug: "other", name_ar: "أخرى", name_en: "Other" };
const open = {
  condition: "open",
  observed_at: "2026-01-01T08:00:00Z",
  is_verified: true,
} as const;
const unknown = {
  condition: "unknown",
  observed_at: null,
  is_verified: null,
} as const;
const shared: Checkpoint = {
  slug: "sample",
  type: "checkpoint",
  name_ar: "مثال",
  name_en: "Sample",
  cities: [first, second],
  latitude: 0,
  longitude: 0,
  distance_meters: null,
  entering: open,
  leaving: unknown,
};
const road: Road = {
  slug: "road",
  type: "road",
  name_en: "Road",
  name_ar: "طريق",
  cities: [first, other],
  directions: [
    { ...open, towards: first },
    { ...unknown, towards: other },
  ],
};
function page<T>(items: T[], offset = 0, total = items.length) {
  return { data: { items, limit: 1, offset, total } };
}

test("loads city options across pages and passes the abort signal", async (t) => {
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (path: string, config: AxiosRequestConfig) => {
      assert.equal(path, "/cities");
      assert.equal(config.signal, signal);
      return config.params.offset === 0
        ? page([first], 0, 2)
        : page([second], 1, 2);
    },
  );
  assert.deepEqual(await getComparisonCities(signal), [first, second]);
});

test("uses repeated city keys and lists shared checkpoints only once", async (t) => {
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (path: string, config: AxiosRequestConfig) => {
      const url = new URL(
        apiClient.getUri({ url: path, params: config.params }),
      );
      assert.deepEqual(url.searchParams.getAll("city"), ["first", "second"]);
      assert.equal(config.signal, signal);
      assert.equal(path, "/checkpoints");
      return page([shared], config.params.offset, 2);
    },
  );
  assert.deepEqual(await getComparisonCheckpoints("first", "second", signal), [
    shared,
  ]);
});

test("does not query the entire directory for bad or identical cities", async (t) => {
  const get = t.mock.method(apiClient, "get", async () => page([]));
  for (const invalid of ["first", "", "../city", " bad ", "."]) {
    await assert.rejects(getComparisonCheckpoints("first", invalid), TypeError);
    await assert.rejects(getComparisonRoads(invalid, "first"), TypeError);
  }
  assert.equal(get.mock.callCount(), 0);
});

test("counts both directions and includes a shared checkpoint in each city", () => {
  const local = { ...shared, slug: "local", cities: [first], leaving: open };
  const items = [shared, local];
  assert.deepEqual(
    [...countDirections(items, "first")],
    [
      ["open", 3],
      ["unknown", 1],
    ],
  );
  assert.deepEqual(
    [...countDirections(items, "second")],
    [
      ["open", 1],
      ["unknown", 1],
    ],
  );
  assert.deepEqual(
    items.filter((item) => inCity(item, "second")),
    [shared],
  );
});

test("switches between both cities and each city without changing the pair", () => {
  const pair = [first, second] as const;
  assert.equal(comparisonCity(pair, COMPARISON_VIEW.both), undefined);
  assert.equal(comparisonCity(pair, COMPARISON_VIEW.first), first);
  assert.equal(comparisonCity(pair, COMPARISON_VIEW.second), second);
  assert.equal(compareHref(), "/compare");
  assert.equal(compareHref("a&b"), "/compare?city=a%26b");
});

test("requests roads for either city and keeps distinct destinations", async (t) => {
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (path: string, config: AxiosRequestConfig) => {
      assert.equal(path, "/roads");
      assert.deepEqual(config.params.city, ["first", "second"]);
      assert.equal(config.signal, signal);
      return page([road]);
    },
  );
  assert.deepEqual(await getComparisonRoads("first", "second", signal), [road]);
});

test("rejects unrelated checkpoints and malformed road directions", async (t) => {
  t.mock.method(apiClient, "get", async (path: string) =>
    path === "/checkpoints"
      ? page([{ ...shared, cities: [other] }])
      : page([
          { ...road, directions: [road.directions[0], road.directions[0]] },
        ]),
  );
  await assert.rejects(getComparisonCheckpoints("first", "second"));
  await assert.rejects(getComparisonRoads("first", "second"));
});

test("a road request error does not become a successful empty result", async (t) => {
  t.mock.method(apiClient, "get", async (path: string) => {
    if (path === "/roads") throw new Error("offline");
    return page([]);
  });
  assert.deepEqual(await getComparisonCheckpoints("first", "second"), []);
  await assert.rejects(getComparisonRoads("first", "second"), /offline/);
});
