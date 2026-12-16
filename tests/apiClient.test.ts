import assert from "node:assert/strict";
import { test } from "node:test";
import { API_PATHS } from "@/constants/api";
import { apiClient } from "@/services/apiClient";
import { getHealth } from "@/services/healthApi";

test("keeps the API version when building the health URL", () => {
  const url = apiClient.getUri({ url: API_PATHS.health });

  assert.equal(new URL(url).pathname, "/api/v1/health");
});

test("sends repeated filter keys and preserves Arabic search text", () => {
  const params = {
    city: ["nablus", "ramallah"],
    slug: ["one", "two"],
    search: "مدينة",
    offset: 0,
  };

  const url = new URL(apiClient.getUri({ url: "/checkpoints", params }));

  assert.deepEqual(url.searchParams.getAll("city"), params.city);
  assert.deepEqual(url.searchParams.getAll("slug"), params.slug);
  assert.equal(url.searchParams.get("search"), params.search);
  assert.equal(url.searchParams.get("offset"), "0");
});

test("returns only the health payload from the shared client", async (context) => {
  context.mock.method(apiClient, "get", async (path: string) => {
    assert.equal(path, "/health");
    return { data: { status: "ok" } };
  });

  assert.deepEqual(await getHealth(), { status: "ok" });
});
