export const API_PREFIX = "/api/v1";

export function getBackendApiUrl() {
  const origin = process.env.API_ORIGIN?.trim();

  if (!origin) {
    throw new Error(
      "Set API_ORIGIN in .env.local or the deployment environment.",
    );
  }

  const url = new URL(origin);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("API_ORIGIN must be an HTTP(S) origin without a path.");
  }

  return url.origin + API_PREFIX;
}
