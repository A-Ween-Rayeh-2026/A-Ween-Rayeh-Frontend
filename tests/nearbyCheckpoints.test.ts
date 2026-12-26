import assert from "node:assert/strict";
import { test } from "node:test";
import type { AxiosRequestConfig } from "axios";
import { MAX_PAGE_SIZE } from "@/constants/api";
import { apiClient } from "@/services/apiClient";
import { getNearbyCheckpoints } from "@/services/nearbyCheckpoints";
import type { Checkpoint } from "@/types/checkpoint";
import { formatDistance } from "@/utils/formatDistance";
import { messages } from "@/i18n";

const origin = { latitude: 0, longitude: 0 };
const unknown = {
  condition: "unknown",
  is_verified: null,
  observed_at: null,
} as const;
function checkpoint(slug: string, distance: number | null): Checkpoint {
  return {
    slug,
    type: "checkpoint",
    name_ar: "تجربة",
    name_en: "Example",
    cities: [],
    entering: unknown,
    leaving: unknown,
    latitude: 0,
    longitude: 0,
    distance_meters: distance,
  };
}

test("requests a 1.5 km radius and keeps position and signal on every page", async (t) => {
  const { signal } = new AbortController();
  const offsets: number[] = [];
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      const { offset, limit, lat, lng, radius_m } = config.params;
      offsets.push(offset);
      assert.equal(url, "/checkpoints");
      assert.equal(config.signal, signal);
      assert.deepEqual(
        [lat, lng, radius_m, limit],
        [0, 0, 1500, MAX_PAGE_SIZE],
      );
      const items =
        offset === 0
          ? [checkpoint("far", 1500), checkpoint("near", 0)]
          : [checkpoint("near", 0), checkpoint("mid", 750)];
      return { data: { items, total: 4, limit: 2, offset } };
    },
  );
  const results = await getNearbyCheckpoints(origin, signal);
  assert.deepEqual(offsets, [0, 2]);
  assert.deepEqual(
    results.map((c) => c.slug),
    ["near", "mid", "far"],
  );
});

test("keeps a successful empty search distinct from a failed request", async (t) => {
  const get = t.mock.method(apiClient, "get", async () => ({
    data: { items: [], total: 0, offset: 0, limit: 50 },
  }));
  assert.deepEqual(await getNearbyCheckpoints(origin), []);
  get.mock.mockImplementation(async () => {
    throw new Error("offline");
  });
  await assert.rejects(getNearbyCheckpoints(origin), /offline/);
});

test("rejects unusable distances and invalid checkpoint data", async (t) => {
  const samples = [null, -1, 0.3, 1501, NaN].map((d) =>
    checkpoint("example", d),
  );
  samples.push(checkpoint("", 1));
  t.mock.method(apiClient, "get", async () => ({
    data: { items: [samples.shift()], total: 1, offset: 0, limit: 1 },
  }));
  while (samples.length)
    await assert.rejects(
      getNearbyCheckpoints(origin),
      /Invalid nearby checkpoint/,
    );
});

test("never falls back to the full directory for invalid coordinates", async (t) => {
  const get = t.mock.method(apiClient, "get", async () => {
    throw new Error("unexpected request");
  });
  for (const latitude of [NaN, 91, Infinity]) {
    await assert.rejects(
      getNearbyCheckpoints({ latitude, longitude: 0 }),
      Number.isFinite(latitude) ? RangeError : TypeError,
    );
  }
  assert.equal(get.mock.callCount(), 0);
});

test("formats zero, meters and kilometers with localized units", () => {
  assert.equal(formatDistance(0, "en", messages.en.distanceUnits), "0 m");
  assert.equal(formatDistance(999, "en", messages.en.distanceUnits), "999 m");
  assert.equal(formatDistance(1000, "en", messages.en.distanceUnits), "1 km");
  assert.equal(formatDistance(1500, "en", messages.en.distanceUnits), "1.5 km");
  assert.ok(
    formatDistance(1500, "ar", messages.ar.distanceUnits).endsWith(" كم"),
  );
});
