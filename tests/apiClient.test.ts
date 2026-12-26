import assert from "node:assert/strict";
import { test } from "node:test";
import { AxiosError, AxiosHeaders, CanceledError } from "axios";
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

async function checkFailure(error: Error, message: string) {
  const request = apiClient.get("/example", {
    adapter: async () => {
      throw error;
    },
  });

  await assert.rejects(request, (caught) => {
    assert.equal(caught, error);
    assert.equal(error.message, message);
    return true;
  });
}

test("maps HTTP failures and preserves the Axios response", async () => {
  const cases = [
    [400, "Bad request"],
    [401, "Authentication required"],
    [403, "Access denied"],
    [404, "Resource not found"],
    [422, "Validation failed"],
    [429, "Too many requests"],
    [500, "Internal server error"],
    [503, "Service unavailable"],
    [418, "HTTP request failed (418)"],
  ] as const;
  for (const [status, expected] of cases) {
    const response = {
      status,
      statusText: "",
      headers: {},
      config: { headers: new AxiosHeaders() },
      data: { detail: "Original detail" },
    };
    const error = new AxiosError(
      "original",
      undefined,
      undefined,
      undefined,
      response,
    );
    await checkFailure(error, expected);
    assert.equal(error.response, response);
    assert.equal(error.response.data.detail, "Original detail");
  }
});

test("handles network failures and both Axios timeout codes", async () => {
  await checkFailure(
    new AxiosError("offline", AxiosError.ERR_NETWORK),
    "Network request failed",
  );
  await checkFailure(
    new AxiosError("offline", "ECONNREFUSED", undefined, {}),
    "Network request failed",
  );
  for (const code of [AxiosError.ECONNABORTED, AxiosError.ETIMEDOUT]) {
    await checkFailure(new AxiosError("timeout", code), "Request timed out");
  }
});

test("passes cancellation, setup errors and non-Axios errors through", async () => {
  await checkFailure(new CanceledError("cancelled"), "cancelled");
  await checkFailure(
    new AxiosError("invalid option", AxiosError.ERR_BAD_OPTION),
    "invalid option",
  );
  await checkFailure(new TypeError("invalid value"), "invalid value");
});

test("uses the backend origin directly in Node", () => {
  assert.equal(
    apiClient.getUri({ url: API_PATHS.health }),
    new URL("/api/v1/health", process.env.API_ORIGIN).href,
  );
});

test("forwards the browser API path without duplicating the version", async () => {
  const { default: config } = await import("../next.config");
  assert.deepEqual(await config.rewrites?.(), [
    {
      source: "/api/v1/:path*",
      destination: new URL("/api/v1/:path*", process.env.API_ORIGIN).href,
    },
  ]);
});
