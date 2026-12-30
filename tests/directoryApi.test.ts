import assert from "node:assert/strict";
import { test } from "node:test";
import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/services/apiClient";
import { getDirectory, getDirectoryCity } from "@/services/directoryApi";
import type { Checkpoint } from "@/types/checkpoint";

const first = { slug: "first", name_ar: "الأولى", name_en: "First" };
const second = { slug: "second", name_ar: "الثانية", name_en: "Second" };
const shared: Checkpoint = {
  type: "checkpoint",
  slug: "example",
  name_ar: "حاجز تجريبي",
  name_en: "Sample checkpoint",
  latitude: 0,
  longitude: 0,
  distance_meters: null,
  cities: [first, second],
  entering: {
    condition: "traffic",
    is_verified: false,
    observed_at: "2026-01-01T08:00:00Z",
  },
  leaving: {
    condition: "unknown",
    is_verified: null,
    observed_at: "2025-12-31T08:00:00Z",
  },
};

function page<T>(items: T[], total = items.length, offset = 0) {
  return { data: { items, total, offset, limit: Math.max(items.length, 1) } };
}

test("counts a shared checkpoint once per city and once overall", async (t) => {
  t.mock.method(apiClient, "get", async (url: string) =>
    url === "/cities" ? page([first, second]) : page([shared]),
  );
  const data = await getDirectory();
  assert.deepEqual(data.cities, [
    { ...first, count: 1 },
    { ...second, count: 1 },
  ]);
  assert.deepEqual(data.checkpoints, [shared]);
});

test("sends the city filter and abort signal and preserves each direction", async (t) => {
  const { signal } = new AbortController();
  const get = t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      assert.equal(url, "/checkpoints");
      assert.deepEqual(config.params.city, [first.slug]);
      assert.equal(config.signal, signal);
      return page([shared]);
    },
  );
  const data = await getDirectory({ citySlug: first.slug }, signal);
  assert.equal(get.mock.callCount(), 1);
  assert.deepEqual(data, { cities: [], checkpoints: [shared] });
});

test("follows the returned page size and removes duplicate slugs", async (t) => {
  const offsets: number[] = [];
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      assert.equal(url, "/checkpoints");
      const offset = config.params.offset;
      offsets.push(offset);
      return offset === 0
        ? page([shared], 3)
        : page([shared, { ...shared, slug: "another" }], 3, offset);
    },
  );
  const data = await getDirectory({ allCheckpoints: true });
  assert.deepEqual(offsets, [0, 1]);
  assert.deepEqual(
    data.checkpoints.map((item) => item.slug),
    ["example", "another"],
  );
});

test("treats a successful empty city as an empty list", async (t) => {
  t.mock.method(apiClient, "get", async () => page([]));
  assert.deepEqual(await getDirectory({ citySlug: second.slug }), {
    cities: [],
    checkpoints: [],
  });
});

test("propagates a network failure instead of showing an empty list", async (t) => {
  t.mock.method(apiClient, "get", async () => {
    throw new Error("offline");
  });
  await assert.rejects(getDirectory(), /offline/);
  await assert.rejects(getDirectoryCity("first"), /offline/);
});

test("stops when a page cannot advance", async (t) => {
  t.mock.method(apiClient, "get", async () => page([], 5));
  await assert.rejects(
    getDirectory({ allCheckpoints: true }),
    /Invalid directory page/,
  );
});

test("rejects a known condition without an observation time", async (t) => {
  t.mock.method(apiClient, "get", async () =>
    page([{ ...shared, entering: { ...shared.entering, observed_at: null } }]),
  );
  await assert.rejects(
    getDirectory({ allCheckpoints: true }),
    /Invalid checkpoint/,
  );
});

test("distinguishes a missing city from an unavailable API", async (t) => {
  const get = t.mock.method(apiClient, "get", async (url: string) => {
    throw Object.assign(new Error("request failed"), {
      isAxiosError: true,
      response: { status: url === "/cities/missing" ? 404 : 503 },
    });
  });
  assert.equal(await getDirectoryCity(".."), null);
  assert.equal(await getDirectoryCity("missing"), null);
  await assert.rejects(getDirectoryCity("first"), /request failed/);
  assert.equal(get.mock.callCount(), 2);
});

test("rejects a blank or unsafe filter before requesting the entire list", async (t) => {
  const get = t.mock.method(apiClient, "get", async () => page([]));
  for (const citySlug of ["", "  ", "..", "first/second"]) {
    await assert.rejects(getDirectory({ citySlug }), TypeError);
  }
  assert.equal(get.mock.callCount(), 0);
});

test("rejects a checkpoint returned for an unrelated city", async (t) => {
  t.mock.method(apiClient, "get", async () => page([shared]));
  await assert.rejects(getDirectory({ citySlug: "third" }), /Unexpected city/);
});

test("loads a city by slug and validates the returned identity", async (t) => {
  t.mock.method(apiClient, "get", async () => ({ data: first }));
  assert.deepEqual(await getDirectoryCity(first.slug), first);
  await assert.rejects(getDirectoryCity(second.slug), /Invalid city/);
});
