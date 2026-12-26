import assert from "node:assert/strict";
import { test } from "node:test";
import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/services/apiClient";
import { getCities, getCityBySlug } from "@/services/citiesApi";
import type { City } from "@/types/city";

const city: City = {
  slug: "nablus",
  name_ar: "نابلس",
  name_en: "Nablus",
  latitude: 32.22,
  longitude: 35.26,
};

test("requests the first page without a filter for blank search text", async (t) => {
  const page = { items: [], total: 0, limit: 50, offset: 0 };
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      const request = new URL(apiClient.getUri({ url, ...config }));
      assert.equal(request.pathname, "/api/v1/cities");
      assert.equal(request.search, "");
      return { data: page };
    },
  );

  assert.deepEqual(await getCities(), page);
  assert.deepEqual(await getCities({ search: "   " }), page);
});

for (const search of ["نابل", "Nab"]) {
  test(`sends the search term "${search}" and keeps pagination metadata`, async (t) => {
    const page = { items: [city], total: 2, limit: 1, offset: 0 };
    t.mock.method(
      apiClient,
      "get",
      async (url: string, config: AxiosRequestConfig) => {
        const request = new URL(apiClient.getUri({ url, ...config }));
        assert.equal(request.pathname, "/api/v1/cities");
        assert.equal(request.searchParams.get("search"), search);
        assert.equal(request.searchParams.get("limit"), "1");
        assert.equal(request.searchParams.get("offset"), "0");
        return { data: page };
      },
    );

    const result = await getCities({
      search: `  ${search} `,
      limit: 1,
      offset: 0,
    });
    assert.deepEqual(result, page);
  });
}

test("passes the cancellation signal when fetching a city by slug", async (t) => {
  const { signal } = new AbortController();
  t.mock.method(
    apiClient,
    "get",
    async (url: string, config: AxiosRequestConfig) => {
      assert.equal(url, "/cities/nablus");
      assert.equal(config.signal, signal);
      return { data: city };
    },
  );

  assert.deepEqual(await getCityBySlug(city.slug, signal), city);
});

test("rejects invalid slugs before sending a request", async (t) => {
  const request = t.mock.method(apiClient, "get", async () => ({ data: city }));
  for (const slug of ["  ", ".", ".."]) {
    await assert.rejects(getCityBySlug(slug), TypeError);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("keeps a failed search distinct from a successful empty result", async (t) => {
  const error = new Error("Service unavailable");
  t.mock.method(apiClient, "get", async () => {
    throw error;
  });

  await assert.rejects(getCities({ search: "Nablus" }), error);
});
