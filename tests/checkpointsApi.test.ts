import assert from "node:assert/strict";
import { test } from "node:test";
import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/services/apiClient";
import { getCheckpointBySlug, getCheckpoints } from "@/services/checkpointsApi";
import type { Checkpoint } from "@/types/checkpoint";

const checkpoint: Checkpoint = {
  type: "checkpoint",
  slug: "sample",
  name_ar: "حاجز تجريبي",
  name_en: "Sample checkpoint",
  latitude: 0,
  longitude: 0,
  distance_meters: null,
  cities: [
    { slug: "first", name_en: "First", name_ar: "الأولى" },
    { slug: "second", name_en: "Second", name_ar: "الثانية" },
  ],
  entering: {
    condition: "traffic",
    is_verified: false,
    observed_at: "2026-01-01T10:00:00Z",
  },
  leaving: {
    condition: "unknown",
    is_verified: null,
    observed_at: "2025-12-30T10:00:00Z",
  },
};

const empty = { items: [], total: 0, limit: 50, offset: 0 };

test("omits blank filters and keeps successful empty responses", async (t) => {
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      const request = new URL(apiClient.getUri({ url, ...config }));
      assert.equal(request.pathname, "/api/v1/checkpoints");
      assert.equal(request.search, "");
      return { data: empty };
    },
  );
  assert.deepEqual(await getCheckpoints(), empty);
  assert.deepEqual(
    await getCheckpoints({ city: [], search: "   ", slug: [" "] }),
    empty,
  );
});

test("combines repeated filters with Arabic search and pagination", async (t) => {
  const page = { items: [checkpoint], total: 3, limit: 1, offset: 1 };
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      assert.equal(config.signal, signal);
      const { searchParams } = new URL(apiClient.getUri({ url, ...config }));
      assert.deepEqual(searchParams.getAll("city"), ["first", "second"]);
      assert.deepEqual(searchParams.getAll("slug"), ["sample", "other"]);
      assert.equal(searchParams.get("search"), "حاجز");
      assert.equal(searchParams.get("limit"), "1");
      assert.equal(searchParams.get("offset"), "1");
      return { data: page };
    },
  );
  const result = await getCheckpoints(
    {
      city: ["first", " second ", "first"],
      slug: ["sample", "other"],
      search: " حاجز ",
      limit: 1,
      offset: 1,
    },
    signal,
  );
  assert.deepEqual(result, page);
});

test("keeps zero coordinates, zero offset and the maximum allowed radius", async (t) => {
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      const { searchParams } = new URL(apiClient.getUri({ url, ...config }));
      assert.equal(searchParams.get("lat"), "0");
      assert.equal(searchParams.get("lng"), "0");
      assert.equal(searchParams.get("radius_m"), "50000");
      assert.equal(searchParams.get("offset"), "0");
      assert.equal(searchParams.get("limit"), "500");
      return { data: empty };
    },
  );
  await getCheckpoints({
    lat: 0,
    lng: 0,
    radius_m: 50000,
    offset: 0,
    limit: 500,
  });
});

test("rejects incomplete locations or invalid ranges before sending a request", async (t) => {
  const request = t.mock.method(apiClient, "get", async () => ({
    data: empty,
  }));
  for (const query of [
    { lat: 0 },
    { lng: 0 },
    { radius_m: 100 },
    { lat: NaN, lng: 0 },
  ]) {
    await assert.rejects(getCheckpoints(query), TypeError);
  }
  for (const query of [
    { lat: 0, lng: 0, radius_m: 50001 },
    { lat: 0, lng: 0, radius_m: 1.5 },
    { lat: 0, lng: 0, radius_m: 0 },
    { lat: 91, lng: 0 },
    { lat: 0, lng: -181 },
    { limit: 501 },
    { limit: 0 },
    { offset: -1 },
    { offset: 100001 },
    { offset: 0.5 },
    { limit: 1.5 },
  ]) {
    await assert.rejects(getCheckpoints(query), RangeError);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("detail request keeps both directions, verification and the old observation time", async (t) => {
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      assert.equal(url, "/checkpoints/sample");
      assert.equal(config.signal, signal);
      return { data: checkpoint };
    },
  );
  assert.deepEqual(await getCheckpointBySlug(" sample ", signal), checkpoint);
});

test("rejects empty or relative slugs and encodes one URL segment", async (t) => {
  const request = t.mock.method(apiClient, "get", async (url: string) => {
    assert.equal(url, "/checkpoints/a%2Fb%3Fc");
    return { data: checkpoint };
  });
  for (const slug of ["  ", ".", ".."]) {
    await assert.rejects(getCheckpointBySlug(slug), TypeError);
  }
  assert.equal(request.mock.callCount(), 0);
  await getCheckpointBySlug("a/b?c");
});

test("propagates a failed request instead of returning an empty list", async (t) => {
  const failure = new Error("Service unavailable");
  t.mock.method(apiClient, "get", async () => {
    throw failure;
  });
  await assert.rejects(getCheckpoints(), failure);
  await assert.rejects(getCheckpointBySlug("sample"), failure);
});

test("accepts trimmed Unicode search at the text and offset limits", async (t) => {
  const text = "ن".repeat(99) + "📍";
  const request = t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      const { searchParams } = new URL(apiClient.getUri({ url, ...config }));
      assert.equal(searchParams.get("search"), text);
      assert.equal(searchParams.get("offset"), "100000");
      assert.equal(searchParams.has("radius_m"), false);
      return { data: empty };
    },
  );
  await getCheckpoints({
    search: `  ${text}  `,
    offset: 100000,
    lat: -90,
    lng: 180,
  });
  assert.equal(request.mock.callCount(), 1);
});

test("rejects long text and NUL characters in filters and checkpoint paths", async (t) => {
  const request = t.mock.method(apiClient, "get", async () => ({
    data: empty,
  }));
  for (const value of ["س".repeat(101), "a\0b"]) {
    await assert.rejects(getCheckpoints({ search: value }), TypeError);
    await assert.rejects(getCheckpoints({ city: [value] }), TypeError);
    await assert.rejects(getCheckpoints({ slug: [value] }), TypeError);
    await assert.rejects(getCheckpointBySlug(value), TypeError);
  }
  assert.equal(request.mock.callCount(), 0);
});
